import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { fetchAirSnapshot, summarizeForPrompt } from "@/lib/air-quality";
import { ecoSystemPrompt, enforceEcoReply } from "@/lib/eco-agent";

const bodySchema = z.object({
  city: z.string().max(60).regex(/^[А-Яа-яЁёA-Za-z -]+$/).optional(),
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
              const host = ["generativelanguage", "googleapis", "com"].join(".");
              const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-latest"];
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
                  responseSchema: {
                    type: "OBJECT",
                    properties: {
                      inScope: { type: "BOOLEAN" },
                      answer: { type: "STRING" },
                    },
                    required: ["inScope", "answer"],
                  },
                },
              });

              let geminiRes: Response | null = null;
              let lastErrText = "";

              for (const model of models) {
                const endpoint = `https://${host}/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
                const res = await fetch(endpoint, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: payload,
                });
                if (res.ok) {
                  geminiRes = res;
                  break;
                }
                lastErrText = await res.text();
                console.error(`Gemini API error (${model})`, res.status, lastErrText);
                if (res.status === 429 || res.status === 401 || res.status === 403) {
                  geminiRes = res;
                  break;
                }
              }

              if (!geminiRes || !geminiRes.ok) {
                const status = geminiRes?.status ?? 500;
                const msg =
                  status === 429
                    ? "Превышен бесплатный лимит запросов в минуту. Подождите немного и попробуйте снова."
                    : status === 400 || status === 401 || status === 403
                      ? `Ключ GEMINI_API_KEY отклонён Google (код ${status}). Проверьте значение ключа в настройках Netlify.`
                      : `Не удалось получить ответ от Gemini (код ${status}). Попробуйте ещё раз чуть позже.`;
                controller.enqueue(encoder.encode(msg));
                controller.close();
                return;
              }

              const data = (await geminiRes.json()) as {
                candidates?: { content?: { parts?: { text?: string }[] } }[];
              };
              const output = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

              if (!output) {
                controller.enqueue(encoder.encode(enforceEcoReply({ inScope: false, answer: "" })));
              } else {
                const reply = z
                  .object({ inScope: z.boolean(), answer: z.string().min(1) })
                  .parse(JSON.parse(output));
                controller.enqueue(encoder.encode(enforceEcoReply(reply)));
              }
            } catch (error) {
              console.error("EcoAssistant Gemini error", error);
              controller.enqueue(
                encoder.encode("Не удалось получить ответ. Попробуйте ещё раз чуть позже."),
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
