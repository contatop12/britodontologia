import { createWorker } from "../../../shared/worker/handler.ts";
import { redirects } from "./redirects.ts";

export default createWorker({ site: "invisalign", redirects, canonicalHost: "invisalign.britodontologia.com.br" });
