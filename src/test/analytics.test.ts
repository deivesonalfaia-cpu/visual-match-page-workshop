import { describe, expect, it } from "vitest";
import {
  metaPixelHeadScripts,
  metaPixelId,
  metaPixelNoScriptHtml,
  metaPixelSnippet,
} from "@/lib/analytics";

describe("pixel da Meta", () => {
  it("inicializa o pixel com o ID confirmado", () => {
    const snippet = metaPixelSnippet(metaPixelId);
    expect(snippet).toContain("fbq('init', '1164528089513763')");
    expect(snippet).toContain("fbq('track', 'PageView')");
    expect(snippet).toContain("https://connect.facebook.net/en_US/fbevents.js");
  });

  it("registra a visita também sem JavaScript", () => {
    expect(metaPixelNoScriptHtml()).toContain(
      "https://www.facebook.com/tr?id=1164528089513763&ev=PageView&noscript=1",
    );
  });

  it("injeta um único script de cabeçalho com o ID real", () => {
    const scripts = metaPixelHeadScripts();
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.children).toContain("1164528089513763");
  });

  it("não injeta nada sem um ID numérico válido", () => {
    expect(metaPixelHeadScripts("")).toEqual([]);
    expect(metaPixelHeadScripts("abc123")).toEqual([]);
    expect(metaPixelNoScriptHtml("abc123")).toBe("");
  });
});
