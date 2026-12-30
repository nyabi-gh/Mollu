// Signs the built plugin, and its copy under the old name, for the updater. The private key comes
// from MOLLU_SIGNING_KEY (a PEM) or --key=<path>, and each signature is checked against
// src/update-key.js, or the key in --public=<base64>, before it is written.
import { createPrivateKey, createPublicKey, sign, verify } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const plugins = readdirSync(dist)
    .filter((name) => name.endsWith(".plugin.js"))
    .map((name) => join(dist, name));

const keyArg = process.argv.find((arg) => arg.startsWith("--key="));
const pem = keyArg ? readFileSync(keyArg.slice("--key=".length), "utf8") : process.env.MOLLU_SIGNING_KEY;
if (!pem) {
    console.error("No signing key: set MOLLU_SIGNING_KEY or pass --key=<path>.");
    process.exit(1);
}

const publicArg = process.argv.find((arg) => arg.startsWith("--public="));
const trusted = publicArg
    ? publicArg.slice("--public=".length)
    : (await import("../src/update-key.js")).UPDATE_PUBLIC_KEY;
if (!trusted) {
    console.error("src/update-key.js has no public key; run `npm run keygen` first.");
    process.exit(1);
}

const privateKey = createPrivateKey(pem);
const publicKey = createPublicKey({
    key: Buffer.from(trusted, "base64"),
    format: "der",
    type: "spki",
});

for (const plugin of plugins) {
    const bytes = readFileSync(plugin);
    const signature = sign("sha256", bytes, { key: privateKey, dsaEncoding: "ieee-p1363" });
    if (!verify("sha256", bytes, { key: publicKey, dsaEncoding: "ieee-p1363" }, signature)) {
        console.error("The signing key does not match the public key.");
        process.exit(1);
    }
    writeFileSync(`${plugin}.sig`, signature.toString("base64") + "\n");
    console.log(`signed ${plugin}.sig`);
}
