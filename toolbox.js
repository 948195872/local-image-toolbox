// Pure helpers for Local Image Toolbox. Works in browser and Node.

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "-";
  if (bytes < 1024) return bytes + " B";
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return value.toFixed(value >= 100 ? 0 : 1) + " " + units[unit];
}

// Fit (w,h) inside (maxW,maxH) keeping aspect ratio; never upscale.
// A max of 0 / null means "no limit" on that side.
function fitDimensions(w, h, maxW, maxH) {
  let scale = 1;
  if (maxW > 0) scale = Math.min(scale, maxW / w);
  if (maxH > 0) scale = Math.min(scale, maxH / h);
  return {
    width: Math.max(1, Math.round(w * scale)),
    height: Math.max(1, Math.round(h * scale)),
  };
}

function savingsPercent(originalBytes, outputBytes) {
  if (!originalBytes) return 0;
  return Math.round((1 - outputBytes / originalBytes) * 100);
}

const EXTENSIONS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

function outputFilename(originalName, mimeType) {
  const ext = EXTENSIONS[mimeType] || "img";
  const base = String(originalName || "image").replace(/\.[^.]*$/, "") || "image";
  return base + "-min." + ext;
}

const api = { formatBytes, fitDimensions, savingsPercent, outputFilename };
if (typeof module !== "undefined") module.exports = api;
if (typeof window !== "undefined") window.Toolbox = api;
