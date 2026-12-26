import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import { useSeo } from "@/hooks/useSeo";
import { SOCIAL_LINKS, TRUST_CREDENTIALS } from "@/lib/constants";

const CANONICAL_ORIGIN = "https://mainstreet-roofing.ca";

const REPLACEMENT_TITLES = {
  "roofing experts contractor in surrey & vancouver":
    "Roofing Company in Surrey, BC | Mainstreet Roofing Ltd",
  "roofing services in vancouver | mainstreet roofing ltd.":
    "Roofing Services in Surrey & Metro Vancouver | Mainstreet",
  "affordable reroofing services contractors surrey, vancouver":
    "Roof Replacement in Surrey, BC | Mainstreet Roofing",
  "roof leak repair services cost in surrey, vancouver":
    "Roof Leak Repair in Surrey, BC | Mainstreet Roofing",
  "rain or strom damage roof repair cost in surrey, vancouver":
    "Storm Damage Roof Repair in Surrey | Mainstreet Roofing",
  "metal roofing cost | contractor in surrey, vancouver":
    "Metal Roofing in Surrey & Vancouver | Mainstreet Roofing",
  "how you can protect from roof during a storm damaged":
    "How to Protect Your Roof After Storm Damage",
};

function normalizeTitle(rawTitle) {
  if (!rawTitle) return "Mainstreet Roofing Ltd | Surrey, BC";
  const trimmed = String(rawTitle).trim();
  const mapped = REPLACEMENT_TITLES[trimmed.toLowerCase()];
  if (mapped) return mapped;
  return trimmed
    .replace(/Main Street Roofing LTD/gi, "Mainstreet Roofing Ltd")
    .replace(/\bStrom\b/g, "Storm");
}

function normalizeCanonicalUrl(rawUrl, fallbackPath) {
  const pathFromRouter = (fallbackPath || "/").split("?")[0].split("#")[0];
  let urlStr = rawUrl ? String(rawUrl).trim() : "";

  if (!urlStr) {
    const cleanPath =
      pathFromRouter === "/" ? "" : pathFromRouter.replace(/\/+$/, "");
    urlStr = `${CANONICAL_ORIGIN}${cleanPath}`;
  }

  if (urlStr.startsWith("/")) {
    urlStr = `${CANONICAL_ORIGIN}${urlStr}`;
  }

  urlStr = urlStr
    .replace(/^http:\/\//i, "https://")
    .replace(/^https:\/\/www\.mainstreet-roofing\.ca/i, CANONICAL_ORIGIN)
    .replace(/\/services\/torch-on-roofing\/?$/i, "/services/torch-on")
    .replace(/\/services\/epdm\/?$/i, "/services/epdm-roofing");

  if (urlStr !== `${CANONICAL_ORIGIN}/` && urlStr.endsWith("/")) {
    urlStr = urlStr.slice(0, -1);
  }
  return urlStr;
}

function normalizeSchemaMarkup(rawSchema) {
  if (!rawSchema) return null;
  try {
    const parsed =
      typeof rawSchema === "string" ? JSON.parse(rawSchema) : rawSchema;

    const patchNode = (node) => {
      if (!node || typeof node !== "object") return node;
      if (Array.isArray(node)) return node.map(patchNode);

      const updated = { ...node };
      if (
        typeof updated.name === "string" &&
        /main\s*street\s*roofing/i.test(updated.name)
      ) {
        updated.name = "Mainstreet Roofing Ltd";
      }

      if (typeof updated.url === "string") {
        updated.url = updated.url.replace(
          /^https?:\/\/www\.mainstreet-roofing\.ca/i,
          CANONICAL_ORIGIN
        );
      }

      const typeStr = Array.isArray(updated["@type"])
        ? updated["@type"].join(",")
        : String(updated["@type"] || "");
      const isBusiness =
        /LocalBusiness|RoofingContractor|HomeAndConstructionBusiness|Organization/i.test(
          typeStr
        );

      if (isBusiness) {
        if (
          typeof updated.openingHours === "string" &&
          /(24|00:00-23:59|00:00-24:00)/i.test(updated.openingHours)
        ) {
          updated.openingHours = ["Mo-Fr 08:00-18:00", "Sa 09:00-16:00"];
        }
        if (updated.openingHoursSpecification) {
          const specs = Array.isArray(updated.openingHoursSpecification)
            ? updated.openingHoursSpecification
            : [updated.openingHoursSpecification];
          const looks247 = specs.some(
            (spec) =>
              spec?.opens === "00:00" &&
              (spec?.closes === "23:59" || spec?.closes === "24:00")
          );
          if (looks247) {
            delete updated.openingHoursSpecification;
            updated.openingHours = ["Mo-Fr 08:00-18:00", "Sa 09:00-16:00"];
          }
        }
        if (!updated.sameAs || (Array.isArray(updated.sameAs) && updated.sameAs.length === 0)) {
          updated.sameAs = [
            SOCIAL_LINKS.facebook,
            SOCIAL_LINKS.instagram,
            SOCIAL_LINKS.youtube,
            SOCIAL_LINKS.twitter,
            SOCIAL_LINKS.pinterest,
            TRUST_CREDENTIALS.bbbUrl,
          ].filter(Boolean);
        }
        if (!updated.areaServed) {
          updated.areaServed = [
            "Surrey, BC",
            "Vancouver, BC",
            "Burnaby, BC",
            "Delta, BC",
            "Langley, BC",
            "Richmond, BC",
            "New Westminster, BC",
            "Coquitlam, BC",
            "White Rock, BC",
            "North Vancouver, BC",
            "West Vancouver, BC",
            "Maple Ridge, BC",
            "Abbotsford, BC",
          ];
        }
      }

      if (updated["@graph"]) {
        updated["@graph"] = patchNode(updated["@graph"]);
      }
      return updated;
    };

    return JSON.stringify(patchNode(parsed));
  } catch {
    return typeof rawSchema === "string"
      ? rawSchema.replace(/Main Street Roofing LTD/gi, "Mainstreet Roofing Ltd")
      : null;
  }
}

// Helper to parse raw HTML header scripts into React elements
const parseHeaderScripts = (htmlString) => {
  if (!htmlString) return null;
  const elements = [];
  const tagRegex = /<([a-zA-Z0-9:-]+)([^>]*)(?:>([\s\S]*?)<\/\1>|\s*\/?>)/g;

  let match;
  let index = 0;
  while ((match = tagRegex.exec(htmlString)) !== null) {
    const tagName = match[1].toLowerCase();
    const rawAttrs = match[2] || "";
    const content = match[3] || "";

    const attrs = {};
    const attrRegex = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:['"]([^'"]*)['"]|([^\s>]+)))?/g;
    let attrMatch;
    while ((attrMatch = attrRegex.exec(rawAttrs)) !== null) {
      const attrName = attrMatch[1];
      let attrValue = attrMatch[2] ?? attrMatch[3] ?? true;
      if (attrName === "class") {
        attrs.className = attrValue;
      } else {
        attrs[attrName] = attrValue;
      }
    }

    const key = `hdr-scr-${tagName}-${index++}`;

    if (tagName === "script") {
      elements.push(
        <script key={key} {...attrs} dangerouslySetInnerHTML={{ __html: content }} />
      );
    } else if (tagName === "style") {
      elements.push(
        <style key={key} {...attrs} dangerouslySetInnerHTML={{ __html: content }} />
      );
    } else if (tagName === "meta") {
      elements.push(<meta key={key} {...attrs} />);
    } else if (tagName === "link") {
      elements.push(<link key={key} {...attrs} />);
    } else if (tagName === "noscript") {
      elements.push(
        <noscript key={key} {...attrs} dangerouslySetInnerHTML={{ __html: content }} />
      );
    }
  }
  return elements;
};

const SeoHead = ({ pageName, initialSeoData }) => {
  const router = useRouter();
  const {
    seoData: fetchedData,
    loading,
    error,
  } = useSeo(pageName, { skip: initialSeoData !== undefined });
  const seoData = initialSeoData || fetchedData;

  const isLoading = initialSeoData !== undefined ? false : loading;
  const fallbackCanonical = normalizeCanonicalUrl(null, router?.asPath);

  if (isLoading) {
    return (
      <Head>
        <title>Mainstreet Roofing Ltd | Surrey, BC</title>
      </Head>
    );
  }

  if (error || !seoData) {
    return (
      <>
        <Head>
          <title>Mainstreet Roofing Ltd | Surrey, BC</title>
          <meta
            name="description"
            content="Mainstreet Roofing Ltd provides licensed residential and commercial roofing, roof repair, and replacement across Surrey, Vancouver, and the Lower Mainland."
          />
          <link rel="canonical" href={fallbackCanonical} />
        </Head>
        <Script
          id="gtm-default"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function (w, d, s, l, i) {
                w[l] = w[l] || []; w[l].push({
                    'gtm.start': new Date().getTime(), event: 'gtm.js'
                }); var f = d.getElementsByTagName(s)[0],
                    j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                    'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-N5RQJK48');`,
          }}
        />
      </>
    );
  }

  const gtmId = seoData.googleTagManagerId || "GTM-N5RQJK48";
  const resolvedTitle = normalizeTitle(seoData.pageTitle);
  const resolvedRobots = seoData.metaRobots || "index, follow";
  const isNoindex = /noindex/i.test(resolvedRobots);
  const resolvedCanonical = isNoindex
    ? null
    : normalizeCanonicalUrl(seoData.canonicalUrl, router?.asPath);
  const resolvedSchema = normalizeSchemaMarkup(seoData.schemaMarkup);

  return (
    <>
      <Head>
        <title>{resolvedTitle}</title>
        <meta
          name="description"
          content={
            seoData.metaDescription ||
            "Licensed, bonded, and WorkSafeBC covered roofing services in Surrey, Vancouver, and the Lower Mainland by Mainstreet Roofing Ltd."
          }
        />
        {resolvedRobots && <meta name="robots" content={resolvedRobots} />}

        {/* Open Graph */}
        {seoData.ogTitle && <meta property="og:title" content={normalizeTitle(seoData.ogTitle)} />}
        {seoData.ogDescription && <meta property="og:description" content={seoData.ogDescription} />}
        {seoData.ogImage && <meta property="og:image" content={seoData.ogImage} />}

        {/* Canonical */}
        {resolvedCanonical && <link rel="canonical" href={resolvedCanonical} />}

        {/* Schema Markup */}
        {resolvedSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: resolvedSchema }}
          />
        )}

        {/* Global Header Scripts */}
        {seoData.globalHeaderScripts && parseHeaderScripts(seoData.globalHeaderScripts)}

        {/* Page Specific Header Scripts */}
        {seoData.headerScripts && parseHeaderScripts(seoData.headerScripts)}
      </Head>

      {/* Google Analytics (non-blocking) */}
      {seoData.googleAnalyticsId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${seoData.googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${seoData.googleAnalyticsId}');
              `,
            }}
          />
        </>
      )}

      {/* Google Tag Manager (non-blocking) */}
      {gtmId && (
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      )}
    </>
  );
};

export default SeoHead;
