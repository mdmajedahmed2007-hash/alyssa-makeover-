const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "public", "images");
if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".webp.b64")) {
      const out = path.join(dir, f.replace(/\.b64$/, ""));
      if (!fs.existsSync(out)) {
        fs.writeFileSync(out, Buffer.from(fs.readFileSync(path.join(dir, f), "utf8").trim(), "base64"));
      }
    }
  }
}
