import dynamic from "next/dynamic";
import Layout from "@/components/LayoutShell";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Secondsechome from "@/components/Secondsechome";
import SeoHead from "@/components/SeoHead";
import { getSeoData } from "@/lib/api/seo";
import apiClient from "@/lib/apiClient";

// Dynamically import below-the-fold components while keeping SSR enabled for SEO
const OurProcess = dynamic(() => import("@/components/OurProcess"), { ssr: true });
const FeaturedProjects = dynamic(() => import("@/components/FeaturedProjects"), { ssr: true });
const GoogleReviews = dynamic(() => import("@/components/GoogleReviews"), { ssr: true });
const Faq = dynamic(() => import("@/components/Faq"), { ssr: true });

export async function getServerSideProps({ res }) {
  res?.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");

  try {
    const [seoResponse, servicesResponse, reviewsResponse] = await Promise.all([
      getSeoData("home").catch(() => null),
      apiClient.get("/services?limit=6").catch(() => null),
      apiClient.get("/reviews/public").catch(() => null),
    ]);

    return {
      props: {
        seoData: seoResponse?.success ? seoResponse.data : null,
        services: servicesResponse?.data?.items || [],
        reviews: reviewsResponse?.data?.success ? (reviewsResponse.data.reviews || []) : [],
      },
    };
  } catch (error) {
    console.error("Error fetching Home data:", error);
    return {
      props: {
        seoData: null,
        services: [],
        reviews: [],
      },
    };
  }
}

export default function HomePage({ seoData, services, reviews = [] }) {
  return (
    <Layout>
      <SeoHead pageName="home" initialSeoData={seoData} />
      <Hero />
      <div id="services"></div>
      <Secondsechome />
      <Services services={services} />
      <OurProcess />
      <FeaturedProjects />
      <div id="testimonials">
        <GoogleReviews initialReviews={reviews} />
      </div>
      <Faq />
    </Layout>
  );
}
