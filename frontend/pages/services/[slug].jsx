"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { HiPhone, HiChevronRight } from "react-icons/hi";
import LayoutShell from "@/components/LayoutShell";
import SeoHead from "@/components/SeoHead";
import { getSeoData } from "@/lib/api/seo";
import { getServiceBySlug } from "@/lib/api/service";
import { getLocations } from "@/lib/api/location";
import RenderDynamicContent from "@/hooks/htmlconversion";
import { COMPANY_INFO, TRUST_CREDENTIALS, SERVICE_SUB_FAQS, TILE_ROOF_FAQS, LEAK_REPAIR_FAQS, EPDM_ROOFING_FAQS, WALL_METAL_FAQS, REROOFING_FAQS, ROOF_INSULATION_FAQS, RAIN_STORM_DAMAGE_FAQS, METAL_GUTTERS_FAQS, TORCH_ON_FAQS, METAL_ROOFING_FAQS, NEW_CONSTRUCTION_FAQS } from "@/lib/constants";
import Faq from "@/components/Faq";

export async function getServerSideProps({ params, query, res }) {
  const { slug } = params;
  const { slug: _removed, ...queryParams } = query || {};
  res?.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");

  const [data, locationsResponse] = await Promise.all([
    getServiceBySlug(slug, queryParams),
    getLocations({ limit: 24 }).catch(() => null),
  ]);

  if (!data) {
    return {
      notFound: true,
    };
  }

  const service = data;
  const locations = locationsResponse?.items || locationsResponse?.data || [];
  // Fetch global SEO data
  const globalSeoResponse = await getSeoData('global').catch(() => null);
  const globalSeo = globalSeoResponse && globalSeoResponse.success && globalSeoResponse.data ? globalSeoResponse.data : {};
  // Merge service-specific SEO (already in service.seo) with global fallback values
  const seoData = {
    pageTitle: service.seo?.pageTitle || service.name || globalSeo.pageTitle || null,
    metaDescription: service.seo?.metaDescription || service.shortDescription || globalSeo.metaDescription || null,
    metaRobots: service.seo?.metaRobots || globalSeo.metaRobots || "index, follow",
    ogTitle: service.seo?.ogTitle || service.name || globalSeo.ogTitle || null,
    ogDescription: service.seo?.ogDescription || service.shortDescription || globalSeo.ogDescription || null,
    ogImage: service.seo?.ogImage || service.featuredImageUrl || globalSeo.ogImage || null,
    canonicalUrl: service.seo?.canonicalUrl || globalSeo.canonicalUrl || null,
    schemaMarkup: service.seo?.schemaMarkup || globalSeo.schemaMarkup || null,
    googleAnalyticsId: service.seo?.googleAnalyticsId || globalSeo.googleAnalyticsId || null,
    googleTagManagerId: service.seo?.googleTagManagerId || globalSeo.googleTagManagerId || null,
    headerScripts: service.seo?.headerScripts || globalSeo.headerScripts || "",
    globalHeaderScripts: globalSeo.globalHeaderScripts || globalSeo.headerScripts || "",
  };

  return {
    props: {
      service,
      locations,
      seoData,
    },
  };
}

export default function ServiceDetail({ service, locations = [], seoData }) {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }


  return (
    <LayoutShell>
      <SeoHead pageName={`service-${service.slug}`} initialSeoData={seoData} />

      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {service.featuredImageUrl ? (
          <div className="absolute inset-0 z-0">
            <Image
              src={
                service.featuredImageUrl.startsWith("http")
                  ? service.featuredImageUrl
                  : `${process.env.NEXT_PUBLIC_BACKEND_URL}${service.featuredImageUrl}`
              }
              alt={service.name}
              fill
              className="object-cover opacity-60"
              priority
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 z-0 opacity-80"></div>
        )}

        <div className="relative z-10 container-custom px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              {service.name}
            </h1>
            {service.category && (
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                {service.category.name}
              </span>
            )}
         
          </motion.div>
        </div>
      </div>

      {/* Breadcrumbs Navigation */}
      <div className="bg-gray-100 border-b border-gray-200 py-3">
        <div className="container-custom px-4 text-sm text-gray-600 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-primary-600 transition-colors">
            Home
          </Link>
          <HiChevronRight className="text-gray-400 font-bold" />
          {service.location ? (
            <>
              <Link href="/locations" className="hover:text-primary-600 transition-colors">
                Locations
              </Link>
              <HiChevronRight className="text-gray-400 font-bold" />
              <Link href={`/locations/${service.location.slug}`} className="hover:text-primary-600 transition-colors">
                {service.location.name}
              </Link>
              <HiChevronRight className="text-gray-400 font-bold" />
              <span className="text-gray-900 font-semibold">{service.name}</span>
            </>
          ) : (
            <>
              <Link href="/services" className="hover:text-primary-600 transition-colors">
                Services
              </Link>
              <HiChevronRight className="text-gray-400 font-bold" />
              <span className="text-gray-900 font-semibold">{service.name}</span>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-12 md:py-20">
        <div className="container-custom px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Content */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-8"
              >
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-8">
                  <RenderDynamicContent content={service.longDescription} />
                </div>

              </motion.div>

              
            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Booking Card */}
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold mb-2">Book This Service</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Get a free on-site inspection and itemized written quote for your roofing needs in Surrey &amp; Lower Mainland.
                  </p>

                  <div className="mb-6 pb-5 border-b border-gray-100 space-y-1.5 text-xs text-gray-700">
                    <p className="font-semibold text-primary-700">✓ BBB {TRUST_CREDENTIALS.bbbRating} Accredited (since {TRUST_CREDENTIALS.bbbAccreditedSince})</p>
                    <p className="font-semibold text-primary-700">✓ {TRUST_CREDENTIALS.worksafeNote}</p>
                    <p className="font-semibold text-primary-700">✓ {TRUST_CREDENTIALS.warrantySummary}</p>
                  </div>

                  <div className="space-y-3">
                    <Link href="/contact" className="block w-full">
                      <button className="w-full btn btn-primary py-3 font-semibold">
                        Request Quote
                      </button>
                    </Link>
                    <div className="text-center text-xs text-gray-500 mt-2">
                      Or call us at{" "}
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                      >
                        <HiPhone className="text-xl" />
                        <span>{COMPANY_INFO.phone}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Other Services */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-bold mb-4 text-gray-900">
                    Other Services
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/services"
                        className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                      >
                        View All Services
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Specific FAQs */}
      {(() => {
        // If the service has FAQs stored in DB (whyChooseUs as objects {q, a}), use them
        const hasDbFaqs =
          Array.isArray(service.whyChooseUs) &&
          service.whyChooseUs.length > 0 &&
          typeof service.whyChooseUs[0] === 'object' &&
          service.whyChooseUs[0] !== null &&
          'q' in service.whyChooseUs[0];

        const faqMap = {
          'restorations-servicing': { data: SERVICE_SUB_FAQS, title: "Roof Restoration" },
          'tile-slate-roofing': { data: TILE_ROOF_FAQS, title: "Tile & Roof Installation" },
          'leak-repair': { data: LEAK_REPAIR_FAQS, title: "Leak Repair" },
          'epdm-roofing': { data: EPDM_ROOFING_FAQS, title: "EPDM Roofing" },
          'wall-metals': { data: WALL_METAL_FAQS, title: "Wall Metal" },
          'reroofs': { data: REROOFING_FAQS, title: "Reroofing" },
          'insulation': { data: ROOF_INSULATION_FAQS, title: "Roof Insulation" },
          'rain-storm-damage': { data: RAIN_STORM_DAMAGE_FAQS, title: "Rain & Storm Damage", },
          'metal-gutters-downspouts': { data: METAL_GUTTERS_FAQS, title: "Metal Gutters", },
          'torch-on': { data: TORCH_ON_FAQS, title: "Torch-on Roofing", },
          'metal-roofing': { data: METAL_ROOFING_FAQS, title: "Metal Roofing", },
          'new-construction': { data: NEW_CONSTRUCTION_FAQS, title: "New Construction",  },
        };

        if (hasDbFaqs) {
          // Convert DB FAQs {q, a} to the format expected by the Faq component
          const dbFaqData = service.whyChooseUs.map((f) => ({
            question: f.q,
            answer: f.a,
          }));
          return (
            <Faq
              data={dbFaqData}
              title={service.name}
              highlight="FAQ"
            />
          );
        }

        const faqInfo = faqMap[service.slug] || { data: SERVICE_SUB_FAQS, title: "Roofing Services", highlight: "Expert" };
        return (
          <Faq
            data={faqInfo.data}
            title={faqInfo.title}
            highlight={faqInfo.highlight}
          />
        );
      })()}

      {/* Service Areas Cross-Links */}
      {locations.length > 0 && !service.location && (
        <section className="py-12 bg-gray-50 border-t border-gray-200">
          <div className="container-custom px-4">
            <h2 className="text-2xl font-bold text-gray-900 font-heading mb-3">
              {service.name} Service Areas in BC
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              Available across Surrey, Vancouver, and surrounding Lower Mainland communities:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {locations.slice(0, 16).map((loc) => (
                <Link
                  key={loc.id || loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="inline-flex items-center px-3.5 py-2 rounded-lg bg-white border border-gray-200 hover:border-primary-500 hover:text-primary-700 text-sm font-medium text-gray-700 transition-colors"
                >
                  {loc.name}, BC
                </Link>
              ))}
              <Link
                href="/locations"
                className="inline-flex items-center px-3.5 py-2 rounded-lg bg-primary-50 border border-primary-200 text-primary-700 text-sm font-semibold hover:bg-primary-100 transition-colors"
              >
                All Service Locations →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Navigation Footer */}

      <div className="bg-white border-t border-gray-100 py-8">
        <div className="container-custom px-4">
          <Link
            href="/services"
            className="inline-flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
            Back to All Services
          </Link>
        </div>
      </div>
    </LayoutShell>
  );
}
