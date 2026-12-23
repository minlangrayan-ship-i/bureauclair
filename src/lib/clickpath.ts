// Repères visuels des étapes, écrits à la main dans les guides Markdown,
// juste sous le titre « ### » de l’étape :
//   ::: repere Données > Trier          boutons à cliquer, dans l’ordre
//   ::: touches Ctrl + Maj + L          raccourci clavier
//   ::: document ligne | !ligne clé     feuille avec la ligne clé surlignée
//   ::: fichiers nom-1.docx | nom-2.pdf liste de fichiers dans un dossier
// Ce sont des schémas BureauClair, pas des captures du logiciel.
const esc = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );
const split = (s: string, sep: string) =>
  s
    .split(sep)
    .map((x) => x.trim())
    .filter(Boolean);
export function appKeyOf(category: string) {
  const c = category.toLowerCase();
  if (c.startsWith("windows")) return "windows";
  if (c === "réunions") return "audio";
  return ["word", "excel", "outlook", "powerpoint", "pdf"].includes(c)
    ? c
    : "autre";
}
function figure(kind: string, value: string, app: string): string {
  if (kind === "repere") {
    const path = split(value, ">");
    const items = path
      .map(
        (p, i) =>
          `<li class="cp-step${i === path.length - 1 ? " cp-last" : ""}"><span class="cp-num">${i + 1}</span>${esc(p)}</li>`,
      )
      .join("");
    return `<figure class="clickpath cp-${app}" role="img" aria-label="Où cliquer : ${esc(path.join(", puis "))}"><figcaption>Où cliquer</figcaption><ol>${items}</ol></figure>`;
  }
  if (kind === "touches") {
    const combos = split(value, "|").map((c) => split(c, "+"));
    const html = combos
      .map(
        (k) =>
          `<span class="cp-combo">${k.map((x) => `<kbd>${esc(x)}</kbd>`).join("<span>+</span>")}</span>`,
      )
      .join('<span class="cp-or">ou</span>');
    return `<figure class="clickpath cp-keys cp-${app}" role="img" aria-label="Au clavier : ${esc(combos.map((k) => k.join(" + ")).join(" ou "))}"><figcaption>Au clavier</figcaption><div>${html}</div></figure>`;
  }
  if (kind === "document" || kind === "fichiers") {
    const lines = split(value, "|");
    const rows = lines
      .map((l) =>
        l.startsWith("!")
          ? `<li class="cp-mark">${esc(l.slice(1).trim())}</li>`
          : `<li>${esc(l)}</li>`,
      )
      .join("");
    const label = kind === "document" ? "Exemple" : "Dans le dossier";
    return `<figure class="clickpath cp-${kind} cp-${app}"><figcaption>${label}</figcaption><ul>${rows}</ul></figure>`;
  }
  return "";
}
/** Remplace les lignes « ::: » par leur schéma HTML. */
export function illustrateSteps(body: string, category: string) {
  const app = appKeyOf(category);
  return body.replace(
    /^::: (repere|touches|document|fichiers) (.+)$/gm,
    (_, kind: string, value: string) => figure(kind, value, app) + "\n",
  );
}
