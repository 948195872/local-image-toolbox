const assert = require("node:assert");
const T = require("../toolbox.js");

assert.strictEqual(T.formatBytes(512), "512 B");
assert.strictEqual(T.formatBytes(1536), "1.5 KB");
assert.strictEqual(T.formatBytes(5 * 1024 * 1024), "5.0 MB");

assert.deepStrictEqual(T.fitDimensions(4000, 3000, 1920, 0), { width: 1920, height: 1440 });
assert.deepStrictEqual(T.fitDimensions(800, 600, 1920, 1920), { width: 800, height: 600 }); // never upscale
assert.deepStrictEqual(T.fitDimensions(3000, 4000, 1000, 1000), { width: 750, height: 1000 });

assert.strictEqual(T.savingsPercent(1000, 250), 75);
assert.strictEqual(T.savingsPercent(1000, 1200), -20);

assert.strictEqual(T.outputFilename("photo.HEIC", "image/jpeg"), "photo-min.jpg");
assert.strictEqual(T.outputFilename("a.b.png", "image/webp"), "a.b-min.webp");
assert.strictEqual(T.outputFilename("", "image/png"), "image-min.png");

console.log("all toolbox tests passed");
