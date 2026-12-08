import { createWorker } from "../../../shared/worker/handler.ts";
import { redirects } from "./redirects.ts";

export default createWorker({ site: "main", redirects, canonicalHost: "britodontologia.com.br" });
