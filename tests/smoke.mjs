import { readFile } from "node:fs/promises";

const [html, css, data] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../styles.css", import.meta.url), "utf8"),
  readFile(new URL("../site-data.js", import.meta.url), "utf8"),
]);

const checks = [
  [html.includes('id="artifact-list"'), "artifact list mount exists"],
  [html.includes('id="artifact-template"'), "artifact template exists"],
  [html.includes('class="skip-link"'), "skip link exists"],
  [css.includes("prefers-reduced-motion"), "reduced-motion styles exist"],
  [(data.match(/number: "0[1-8]"/g) || []).length === 8, "eight artifact records exist (five required, three extra)"],
  [(data.match(/status: "Complete"/g) || []).length === 5, "five artifacts are currently complete"],
  [
    (() => {
      const card = data.split('number: "05"')[1] ?? "";
      return card.includes('status: "In progress"') && card.includes("BusinessOS");
    })(),
    "Artifact 5 (BusinessOS) is marked in progress",
  ],
  [(data.match(/status: "Idea"/g) || []).length === 0, "no placeholder ideas remain"],
  [
    (data.match(/status: "(?:Complete|In progress)"[\s\S]*?url: "https:\/\/[^"]+"/g) || []).length === 8,
    "every started artifact links to its repository",
  ],
  [
    /title: "Spending Sorter"[\s\S]*?spending-sorter/.test(data),
    "Artifact 3 card links to the spending-sorter folder",
  ],
  [
    (() => {
      const card = data.split('number: "03"')[1]?.split('number: "04"')[0] ?? "";
      return card.includes('status: "Complete"') && card.includes('reflectionLabel: "What I learned"');
    })(),
    "Artifact 3 is complete and has a finished reflection",
  ],
];

let failed = false;
for (const [passed, message] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"} ${message}`);
  failed ||= !passed;
}

if (failed) process.exit(1);
