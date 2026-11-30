import { useLocation } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { getSeoForPath, SITE_URL, SEO_DEFAULTS } from "@/config/seo";

interface SeoHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
  jsonLd?: object | object[];
  prevUrl?: string;
  nextUrl?: string;
}

export function SeoHead({
  title,
  description,
  canonical,
  ogImage,
  noindex,
  jsonLd,
  prevUrl,
  nextUrl,
}: SeoHeadProps) {
  const location = useLocation();
  const pathSeo = getSeoForPath(location.pathname);
  const finalTitle = title ?? pathSeo.title;
  const finalDescription = description ?? pathSeo.description;
  const canonicalUrl = canonical ?? `${SITE_URL}${location.pathname.replace(/\/$/, "") || ""}`;
  const image = ogImage ?? SEO_DEFAULTS.ogImage;

  return (
    <Head>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={image} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : null}
      {prevUrl ? <link rel="prev" href={prevUrl} /> : null}
      {nextUrl ? <link rel="next" href={nextUrl} /> : null}
      {jsonLd ? (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : jsonLd)}
        </script>
      ) : null}
    </Head>
  );
}
