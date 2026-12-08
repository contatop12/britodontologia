/** Legacy WordPress URLs -> new URLs (301). Used by the Worker. */
export const redirects: Record<string, string> = {
  "/hello-world/": "/",
  "/category/uncategorized/": "/",
  "/author/brito/": "/sobre-nos/",
  "/sitemap_index.xml": "/sitemap.xml",
  "/wp-sitemap.xml": "/sitemap.xml",
  "/page-sitemap.xml": "/sitemap.xml",
  "/post-sitemap.xml": "/sitemap.xml",
  "/varginha/": "/varginha-invisalign/",
  "/pocos-de-caldas/": "/pocos-de-caldas-invisalign/",
};
