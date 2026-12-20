// Lang attr checks for HTML pages (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

interface Verdict {
  ok: boolean;
  message: string;
}

const LANG_TAG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

function checkLang(html: string): Verdict {
  const tag = /<html\b([^>]*)>/i.exec(html);
  if (tag === null) {
    return { ok: false, message: "no <html> element found" };
  }
  const attr = /\blang\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i.exec(tag[1] ?? "");
  if (attr === null) {
    return { ok: false, message: "<html> has no lang attribute" };
  }
  const value = (attr[1] ?? attr[2] ?? attr[3] ?? "").trim();
  if (value === "") {
    return { ok: false, message: "lang attribute is empty" };
  }
  if (!LANG_TAG.test(value)) {
    return { ok: false, message: `lang "${value}" is not a well-formed language tag` };
  }
  return { ok: true, message: `lang="${value}"` };
}

export function run(args: string[]): number {
  if (args.length === 0) {
    console.error("bipug: no input pages given");
    return 2;
  }
  let failed = false;
  for (const [i, path] of args.entries()) {
    let html: string;
    try {
      html = readFileSync(path, "utf8");
    } catch {
      console.error(`bipug: cannot read ${path}`);
      return 2;
    }
    const v = checkLang(html);
    console.log(`[${v.ok ? "OK" : "FAIL"}] bipug page=${i + 1} ${path}: ${v.message}`);
    if (!v.ok) failed = true;
  }
  return failed ? 1 : 0;
}

if (/(^|[\\/])index\.(ts|js|mjs|cjs)$/.test(process.argv[1] ?? "")) {
  process.exitCode = run(process.argv.slice(2));
}
