// projects.mjs의 목록으로 index.html을 만든다: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { made, study, work } from "./projects.mjs";

const parts = {
  made: made
    .map(
      (p, i) => `<li>
  <h3 class="title"><span>${i + 1}</span> ${p.name} <small>${p.kind}</small></h3>
  <div class="made" style="--color:${p.color};--ink:${p.ink}">
  <img src="${p.image}" alt="${p.alt}">
  <div>
    <p class="name">${p.name} <small>${p.year}</small></p>
    <p class="lead">${p.lead}</p>
    <p>${p.detail}</p>
    <p class="links">${p.links.map(([text, url]) => `<a href="${url}">${text}</a>`).join(" ")}</p>
  </div>
  </div>
</li>`,
    )
    .join("\n"),
  work: work
    .map(([when, name, did, tech]) => `<li><span class="when">${when}</span><h3>${name}</h3><p>${did}</p><span class="tech">${tech}</span></li>`)
    .join("\n"),
  workCount: String(work.length),
  study: study
    .map(([when, name, text, url]) => `<li><span class="when">${when}</span><h3><a href="${url}">${name}</a></h3><p>${text}</p></li>`)
    .join("\n"),
};
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const html = read("template.html").replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in parts)) throw new Error(`목록에 없는 이름: ${key}`);
  return parts[key];
});
writeFileSync(new URL("index.html", import.meta.url), html);
console.log(`index.html: 직접 만든 것 ${made.length}, 회사 ${work.length}, 공부 ${study.length}`);
