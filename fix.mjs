import { existsSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";

function patch(path, changes) {
    if (!existsSync(path)) {
        console.log(`Not found: ${path} (run this from your project folder)`);
        return;
    }
    if (!existsSync(`${path}.bak`)) copyFileSync(path, `${path}.bak`);
    let code = readFileSync(path, "utf8").replace(/\r\n/g, "\n");

    for (const [name, find, replacement] of changes) {
        const next = code.replace(find, replacement);
        console.log(next === code ? `SKIPPED  ${name}` : `FIXED    ${name}`);
        code = next;
    }
    writeFileSync(path, code);
}

patch("src/App.jsx", [
    ["pixel name in hero", /<h1 className="hero-name"[\s\S]*?<\/h1>/, "<PixelName />"],
    ["button stays visible", /\{!moreUsed && \(\s*(<button[\s\S]*?<\/button>)\s*\)\}/, "$1"],
    ["green BHATIA", "<h1>PURVI <span>BHATIA</span></h1>", '<h1>PURVI <span className="name-accent">BHATIA</span></h1>'],
    ["slower intro", "delta * 0.004", "delta * 0.0015"],
    ["job date", "Sept 29 - Present", "Sep 2026 — Present"],
    ["split sentence", /from",\s*"WhatsApp/, "from WhatsApp"],
]);

patch("src/App.css", [
    ["remove square effect", /\.hero-name \{[\s\S]*?(?=\.hero h3 \{)/, ""],
    [
        "pixel canvas position",
        /\n\.pixel-name \{[\s\S]*$/,
        `
.pixel-name {
  position: relative;
}

.pixel-name canvas {
  inset: -100px auto auto -100px !important;
  pointer-events: none;
}
`,
    ],
]);