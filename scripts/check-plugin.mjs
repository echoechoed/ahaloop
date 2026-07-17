import { readFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const marketplaceRoot = join(root, "marketplace");
const marketplacePath = join(marketplaceRoot, ".agents/plugins/marketplace.json");
const manifestPath = join(marketplaceRoot, "plugins/ahaloop-coach/.codex-plugin/plugin.json");
const skillPath = join(marketplaceRoot, "plugins/ahaloop-coach/skills/ahaloop-coach/SKILL.md");

const marketplace = JSON.parse(await readFile(marketplacePath, "utf8"));
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const skill = await readFile(skillPath, "utf8");
const entry = marketplace.plugins.find((item) => item.name === manifest.name);

if (!entry) throw new Error("Marketplace entry is missing.");
if (manifest.name !== "ahaloop-coach") throw new Error("Plugin name does not match its folder.");
if (!/^\d+\.\d+\.\d+/.test(manifest.version)) throw new Error("Plugin version is not semantic.");
if (!skill.startsWith("---\nname: ahaloop-coach\n")) throw new Error("Skill frontmatter is invalid.");
if (skill.includes("[TODO:")) throw new Error("Skill still contains TODO placeholders.");
await access(resolve(marketplaceRoot, entry.source.path));

console.log("AhaLoop plugin smoke check passed.");
