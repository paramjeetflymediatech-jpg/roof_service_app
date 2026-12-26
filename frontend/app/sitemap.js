import { getBlogs } from '@/lib/api/blog';
import { getServices, getAllLocationServices } from '@/lib/api/service';
import { getLocations } from '@/lib/api/location';

const RAW_BASE_URL = process.env.NEXT_FRONTEND_BASE_URL || 'https://mainstreet-roofing.ca';
const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '').replace('://www.', '://');
const STATIC_LAST_MODIFIED = new Date('2026-12-26T00:00:00.000Z');

export default async function sitemap() {
  // Static indexable routes (excludes /thank-you, unlinked leftover pages, and redirected routes)
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/locations',
    '/blogs',
    '/gallery',
    '/contact',
    '/privacy_policy',
    '/data-deletion',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic routes - City Locations (/locations/[locationSlug])
  let locationRoutes = [];
  try {
    const locationsData = await getLocations({ limit: 100 });
    const locations = locationsData?.items || locationsData?.data || [];
    locationRoutes = locations
      .filter((loc) => loc?.slug)
      .map((loc) => ({
        url: `${BASE_URL}/locations/${loc.slug}`,
        lastModified: new Date(loc.updatedAt || loc.createdAt || STATIC_LAST_MODIFIED),
        changeFrequency: 'monthly',
        priority: 0.75,
      }));
  } catch (error) {
    console.error('Error fetching locations for sitemap:', error);
  }

  // Dynamic routes - Blogs
  let blogRoutes = [];
  try {
    const blogsData = await getBlogs();
    const blogs = blogsData?.data || [];
    blogRoutes = blogs.map((blog) => ({
      url: `${BASE_URL}/blogs/${blog.slug}`,
      lastModified: new Date(blog.updatedAt || blog.createdAt || STATIC_LAST_MODIFIED),
      changeFrequency: 'weekly',
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Error fetching blogs for sitemap:', error);
  }

  // Dynamic routes - Services
  let serviceRoutes = [];
  try {
    const servicesData = await getServices();
    const services = servicesData?.items || [];
    serviceRoutes = services.map((service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      lastModified: new Date(service.updatedAt || service.createdAt || STATIC_LAST_MODIFIED),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch (error) {
    console.error('Error fetching services for sitemap:', error);
  }

  // Dynamic routes - Location Services
  let locationServiceRoutes = [];
  try {
    const locationServicesData = await getAllLocationServices();
    const locationServices = locationServicesData?.items || [];
    locationServiceRoutes = locationServices.map((locationService) => ({
      url: `${BASE_URL}/services/${locationService.slug}`,
      lastModified: new Date(locationService.updatedAt || locationService.createdAt || STATIC_LAST_MODIFIED),
      changeFrequency: 'weekly',
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Error fetching location services for sitemap:', error);
  }

  return [
    ...staticRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...serviceRoutes,
    ...locationServiceRoutes,
  ];
}
