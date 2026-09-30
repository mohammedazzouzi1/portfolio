import fs from "node:fs";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import { chromium } from "playwright";
const browser = await chromium.launch({
  args: ["--remote-debugging-port=9223"],
});
try {
  for (const mode of ["mobile", "desktop"]) {
    const result = await lighthouse(
      "http://localhost:3000",
      {
        port: 9223,
        output: ["json", "html"],
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        logLevel: "error",
      },
      mode === "desktop" ? desktopConfig : undefined,
    );
    fs.writeFileSync(`docs/lighthouse-${mode}.report.json`, result.report[0]);
    fs.writeFileSync(`docs/lighthouse-${mode}.report.html`, result.report[1]);
    console.log(
      mode,
      Object.fromEntries(
        Object.entries(result.lhr.categories).map(([k, v]) => [
          k,
          Math.round(v.score * 100),
        ]),
      ),
    );
  }
} finally {
  await browser.close();
}
