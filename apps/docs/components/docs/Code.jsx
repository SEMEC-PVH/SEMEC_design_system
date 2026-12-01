import { codeToHtml } from "shiki";
import MdxPre from "./MdxPre";

function inferLang(code) {
  const t = code.trim();
  if (t.startsWith("npm ") || t.startsWith("npx ")) return "bash";
  if (t.startsWith("<?php")) return "php";
  if (t.startsWith("from ") || t.startsWith("def ")) return "python";
  if (t.startsWith("import ") || t.startsWith("const ")) return "js";
  if (t.startsWith("<")) return "html";
  if (t.startsWith("{")) return "json";
  return "html";
}

/** Bloco de código com syntax highlight (Shiki) nos temas claro/escuro e botão de copiar. */
export default async function Code({ children, lang }) {
  const text = typeof children === "string" ? children : String(children ?? "");
  const longo = text.split("\n").some((l) => l.length > 28);
  const html = await codeToHtml(text, {
    lang: lang || inferLang(text),
    themes: {
      light: "github-light",
      dark: "github-dark-default",
    },
    defaultColor: "light",
  });
  const match = html.match(/<code[^>]*>([\s\S]*?)<\/code>/);
  const inner = match ? match[1] : text;

  return (
    <MdxPre tabIndex={longo ? 0 : undefined}>
      <code dangerouslySetInnerHTML={{ __html: inner }} />
    </MdxPre>
  );
}
