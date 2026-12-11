import { describe, expect, it } from "vitest";
import { educationalReply } from "@/lib/eco-assistant";
import { cities } from "@/lib/eco";

describe("Prepared environmental answers", () => {
  it("uses the selected city context for a city-specific question", () => {
    const astana = cities.find((city) => city.name === "Астана");
    expect(astana).toBeDefined();
    expect(educationalReply("Какие зелёные зоны?", "Астана")).toContain(astana?.green);
  });
  it("lets a named city override the city selector", () => {
    const almaty = cities.find((city) => city.name === "Алматы");
    expect(almaty).toBeDefined();
    expect(educationalReply("Почему в Алматы бывает смог?", "Астана")).toContain(almaty?.feature);
  });
});
