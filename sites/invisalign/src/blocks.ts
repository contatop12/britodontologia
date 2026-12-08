import { html, esc } from "../../../shared/templates/html.ts";
import { picture } from "../../../shared/templates/images.ts";
import { icon } from "../../../shared/templates/icons.ts";
import { ASSETS } from "../../../shared/templates/site.ts";

export interface ClearStep {
  title: string;
  text: string;
}

/** Hero + "como funciona" contado pela rolagem, com o alinhador 3D fixo ao lado. */
export function clearIntro(o: {
  title: string;
  lead: string;
  actions: string;
  facts: { icon: string; text: string }[];
  stepsTitle: string;
  steps: ClearStep[];
}): string {
  let poster = "";
  try {
    poster = picture("invisalign-alinhador-3d", {
      alt: "Ilustração 3D de um alinhador transparente encaixado sobre os dentes superiores",
      sizes: "(min-width: 960px) 46vw, 88vw",
      max: 1280,
    });
  } catch {
    poster = "";
  }
  const module = ASSETS.aligner3d && ASSETS.alignerModel ? ` data-module="${ASSETS.aligner3d}" data-model="${ASSETS.alignerModel}"` : "";
  return html`<section class="clear on-dark" data-clear aria-labelledby="clear-title">
  <div class="wrap clear-grid">
    <div class="clear-hero">
      <h1 id="clear-title">${esc(o.title)}</h1>
      <p class="clear-lead">${o.lead}</p>
      <div class="clear-actions">${o.actions}</div>
      <ul class="clear-facts">${o.facts.map((f) => `<li>${icon(f.icon)}<span>${f.text}</span></li>`).join("")}</ul>
    </div>
    <div class="clear-stage"${module}>
      <div class="clear-poster">${poster}</div>
      <div class="clear-hud" aria-hidden="true">
        <span>Simulação ilustrativa</span>
        <span class="clear-count">Alinhador <b data-aligner-count>01</b> de 20</span>
      </div>
    </div>
    <div class="clear-steps-head"><h2>${esc(o.stepsTitle)}</h2></div>
    <ol class="clear-steps" data-steps>
      ${o.steps
        .map(
          (s, i) => `<li class="clear-step${i === 0 ? " is-active" : ""}" data-step="${i}"><div class="clear-step-card"><span class="clear-step-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`,
        )
        .join("")}
    </ol>
  </div>
</section>`;
}
