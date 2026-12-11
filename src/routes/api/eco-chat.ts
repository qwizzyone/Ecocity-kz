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

function readGeminiKey(): string {
  const raw =
    process.env.GEMINI_API_KEY ||
    (typeof import.meta !== "undefined"
      ? (import.meta.env as Record<string, string | undefined>)?.GEMINI_API_KEY
      : "") ||
    "";
  return raw.trim().replace(/^["']|["']$/g, "");
}

function parseGeminiJson(rawText: string, userText: string): string {
  const cleaned = rawText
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
  return cleaned || enforceEcoReply({ inScope: false, answer: "" }, userText);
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

        const apiKey = readGeminiKey();
        const encoder = new TextEncoder();

        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            if (!apiKey) {
              controller.enqueue(
                encoder.encode(
                  "Не задан ключ GEMINI_API_KEY. Добавьте ключ в Environment variables на Netlify и перезапустите сборку.",
                ),
              );
              controller.close();
              return;
            }

            try {
              const payload = JSON.stringify({
                systemInstruction: {
                  parts: [{ text: ecoSystemPrompt(context, parsed.data.city) }],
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
                    `https://${vertexDomain}/v1/publishers/google/models/gemini-2.0-flash:generateContent${keyParam}`,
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
                console.error("Gemini API error", res.status, errText);
                try {
                  const errJson = JSON.parse(errText) as { error?: { message?: string } };
                  lastErrDetail = errJson.error?.message || errText.slice(0, 180);
                } catch {
                  lastErrDetail = errText.slice(0, 180);
                }
                if (res.status === 429) {
                  geminiRes = res;
                  break;
                }
              }

              if (!geminiRes || !geminiRes.ok) {
                const status = geminiRes?.status ?? 500;
                const msg =
                  status === 429
                    ? "Превышен бесплатный лимит запросов в минуту. Подождите немного и попробуйте снова."
                    : `Ошибка Gemini (${status}): ${lastErrDetail || "Проверьте ключ GEMINI_API_KEY."}`;
                controller.enqueue(encoder.encode(msg));
                controller.close();
                return;
              }

              const data = (await geminiRes.json()) as {
                candidates?: { content?: { parts?: { text?: string }[] } }[];
              };
              const output = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

              if (!output) {
                controller.enqueue(encoder.encode(enforceEcoReply({ inScope: false, answer: "" }, lastUserText)));
              } else {
                controller.enqueue(encoder.encode(parseGeminiJson(output, lastUserText)));
              }
            } catch (error) {
              console.error("EcoAssistant Gemini error", error);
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
