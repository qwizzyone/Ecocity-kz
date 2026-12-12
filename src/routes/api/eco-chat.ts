import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { fetchAirSnapshot, summarizeForPrompt } from "@/lib/air-quality";
import { ecoSystemPrompt, enforceEcoReply } from "@/lib/eco-agent";

const bodySchema = z.object({
  city: z.string().max(60).regex(/^[А-Яа-яЁёӘәІіҢңҒғҮүҰұҚқӨөҺһA-Za-z -]+$/).optional(),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().min(1).max(4000) }))
    .min(1)
    .max(20),
});

function readAiKey(): string {
  const raw =
    (typeof process !== "undefined" ? process.env?.GROQ_API_KEY || process.env?.GEMINI_API_KEY : "") ||
    (typeof import.meta !== "undefined"
      ? (import.meta.env as Record<string, string | undefined>)?.GEMINI_API_KEY
      : "") ||
    "";
  return raw.trim().replace(/^["']|["']$/g, "");
}

function parseAiJson(rawText: string, userText: string): string {
  const cleaned = rawText
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    const obj = JSON.parse(cleaned) as { inScope?: boolean; answer?: string };
    if (typeof obj.answer === "string") {
      return enforceEcoReply({ inScope: Boolean(obj.inScope), answer: obj.answer }, userText);
    }
  } catch {
    // Plain text fallback
  }
  return enforceEcoReply({ inScope: true, answer: cleaned }, userText);
}


export const Route = createFileRoute("/api/eco-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) {
          return new Response("Forbidden", { status: 403 });
        }
        if (Number(request.headers.get("content-length") ?? 0) > 64_000) {
          return new Response("Too large", { status: 413 });
        }
        const raw = await request.text();
        if (raw.length > 64_000) {
          return new Response("Too large", { status: 413 });
        }

        let input: unknown;
        try {
          input = JSON.parse(raw);
        } catch {
          return new Response("Bad request", { status: 400 });
        }

        const parsed = bodySchema.safeParse(input);
        if (!parsed.success) {
          return new Response("Bad request", { status: 400 });
        }

        const lastUserText =
          [...parsed.data.messages].reverse().find((m) => m.role === "user")?.text ?? "";

        let context = "Актуальные данные Open-Meteo временно недоступны.";
        try {
          context = summarizeForPrompt(await fetchAirSnapshot());
        } catch (error) {
          console.error("Open-Meteo for assistant failed", error);
        }

        const apiKey = readAiKey();
        const encoder = new TextEncoder();

        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            if (!apiKey) {
              controller.enqueue(
                encoder.encode(
                  "Не задан API-ключ. Добавьте ключ в Environment variables на хостинге и перезапустите сборку.",
                ),
              );
              controller.close();
              return;
            }

            try {
              const sysPrompt = ecoSystemPrompt(context, parsed.data.city);

                           if (apiKey.startsWith("gsk_")) {
                const baseGroq = "https://" + ["api", "groq", "com"].join(".") + "/openai/v1";
                const groqUrl = `${baseGroq}/chat/completions`;
                const groqModels = [
                  "openai/gpt-oss-20b",
                  "qwen/qwen3.8-27b",
                  "openai/gpt-oss-120b",
                  "moonshotai/kimi-k2-instruct-0905",
                ];

                try {
                  const listRes = await fetch(`${baseGroq}/models`, {
                    headers: { Authorization: `Bearer ${apiKey}` },
                  });
                  if (listRes.ok) {
                    const listData = (await listRes.json()) as { data?: { id: string }[] };
                    for (const item of listData.data ?? []) {
                      const id = item.id;
                      if (
                        id &&
                        !id.includes("whisper") &&
                        !id.includes("guard") &&
                        !id.includes("orpheus") &&
                        !groqModels.includes(id)
                      ) {
                        groqModels.push(id);
                      }
                    }
                  }
                } catch {
                  // Use static fallback list
                }

                let lastGroqErr = "";
                let lastGroqStatus = 500;

                for (const model of groqModels) {
                  const res = await fetch(groqUrl, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${apiKey}`,
                    },
                    body: JSON.stringify({
                      model,
                      max_tokens: 550,
                      messages: [
                        { role: "system", content: sysPrompt },
                        ...parsed.data.messages.slice(-6).map((m) => ({
                          role: m.role,
                          content: m.text,
                        })),
                      ],
                    }),
                  });

                  if (res.ok) {
                    const data = (await res.json()) as {
                      choices?: { message?: { content?: string } }[];
                    };
                    const output = data.choices?.[0]?.message?.content ?? "";
                    controller.enqueue(encoder.encode(parseAiJson(output, lastUserText)));
                    controller.close();
                    return;
                  }

                  lastGroqStatus = res.status;
                  lastGroqErr = await res.text();
                }

                controller.enqueue(
                  encoder.encode(`Ошибка AI (${lastGroqStatus}): ${lastGroqErr.slice(0, 180)}`),
                );
                controller.close();
                return;
              }

              const payload = JSON.stringify({
                systemInstruction: {
                  parts: [{ text: sysPrompt }],
                },
                contents: parsed.data.messages.map((m) => ({
                  role: m.role === "assistant" ? "model" : "user",
                  parts: [{ text: m.text }],
                })),
                generationConfig: {
                  responseMimeType: "application/json",
                },
              });

              const vertexDomain = ["aiplatform", "googleapis", "com"].join(".");
              const studioDomain = ["generativelanguage", "googleapis", "com"].join(".");
              const keyParam = "?key=" + encodeURIComponent(apiKey);

              const endpoints = apiKey.startsWith("AQ.")
                ? [
                    `https://${vertexDomain}/v1/publishers/google/models/gemini-2.5-flash:generateContent${keyParam}`,
                    `https://${studioDomain}/v1beta/models/gemini-2.5-flash:generateContent${keyParam}`,
                  ]
                : [
                    `https://${studioDomain}/v1beta/models/gemini-2.5-flash:generateContent${keyParam}`,
                    `https://${studioDomain}/v1beta/models/gemini-2.0-flash:generateContent${keyParam}`,
                  ];

              let geminiRes: Response | null = null;
              let lastErrDetail = "";

              for (const endpoint of endpoints) {
                const res = await fetch(endpoint, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey,
                  },
                  body: payload,
                });
                if (res.ok) {
                  geminiRes = res;
                  break;
                }
                const errText = await res.text();
                try {
                  const errJson = JSON.parse(errText) as { error?: { message?: string } };
                  lastErrDetail = errJson.error?.message || errText.slice(0, 180);
                } catch {
                  lastErrDetail = errText.slice(0, 180);
                }
              }

              if (!geminiRes || !geminiRes.ok) {
                const status = geminiRes?.status ?? 500;
                controller.enqueue(
                  encoder.encode(`Ошибка Gemini (${status}): ${lastErrDetail || "Проверьте API-ключ."}`),
                );
                controller.close();
                return;
              }

              const data = (await geminiRes.json()) as {
                candidates?: { content?: { parts?: { text?: string }[] } }[];
              };
              const output = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
              controller.enqueue(encoder.encode(parseAiJson(output, lastUserText)));
            } catch (error) {
              const detail = error instanceof Error ? error.message : "";
              controller.enqueue(
                encoder.encode(`Ошибка обработки ответа: ${detail || "попробуйте ещё раз."}`),
              );
            }
            controller.close();
          },
        });

        return new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
