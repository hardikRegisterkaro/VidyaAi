import { redirect } from "next/navigation";

/**
 * `/compare` is still advertised in the sitemap but production forwards it to
 * the LLM catalog, where the comparison filters actually live.
 */
export default function ComparePage() {
  redirect("/large-language-models");
}
