export const productionUrl = "https://baderin-energies-consulting.com";
export const previewUrl = "https://ltj54.github.io/baderin-energies-consulting";

const urlInput = process.env.SITE_URL?.trim() ?? "";
let urlEnd = urlInput.length;
while (urlEnd > 0 && urlInput[urlEnd - 1] === "/") {
  urlEnd -= 1;
}
const configuredUrl = urlInput.slice(0, urlEnd);

if (configuredUrl && configuredUrl !== productionUrl) {
  throw new Error(`SITE_URL must be ${productionUrl}, or empty for the preview.`);
}

// Set SITE_URL only after domain ownership and DNS are ready for launch.
export const isProduction = configuredUrl === productionUrl;
export const siteUrl = isProduction ? productionUrl : previewUrl;
export const basePath = process.env.GITHUB_PAGES === "true" && !isProduction
  ? "/baderin-energies-consulting"
  : "";
