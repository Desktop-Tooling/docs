import { cpSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const site = resolve(process.argv[2] || join(process.cwd(), "build", "site"));
const src = join(site, "_", "snip");
const dest = join(site, "snip");

if (!existsSync(src)) {
  console.error(`Missing supplemental redirects at ${src}`);
  process.exit(1);
}

cpSync(src, dest, { recursive: true });
console.log(`Published old Snip redirects at ${dest}`);
