import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { supabaseAdmin } from "@/lib/supabase/server";
import { publicEventDuplicateSlugFilter } from "@/lib/public-event-aliases";

const contentUpdated = new Date("2026-09-20T00:00:00-05:00");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/explore", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/articles", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/articles/hot-springs-mountain-tower-zig-zag-mountains",
      priority: 0.92,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/articles/bathhouse-row",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/articles/history-of-hot-springs-gambling-museum",
      priority: 0.84,
      changeFrequency: "monthly" as const,
    },
    { path: "/events", priority: 0.95, changeFrequency: "daily" as const },
    { path: "/this-weekend", priority: 0.95, changeFrequency: "daily" as const },
    {
      path: "/hot-springs-fourth-of-july",
      priority: 0.58,
      changeFrequency: "yearly" as const,
    },
    { path: "/submit-event", priority: 0.6, changeFrequency: "monthly" as const },
    {
      path: "/community-photos",
      priority: 0.82,
      changeFrequency: "weekly" as const,
    },
    { path: "/submit-photo", priority: 0.6, changeFrequency: "monthly" as const },
    {
      path: "/hot-springs-local-spots",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-family-friendly",
      priority: 0.88,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-ouachita-avenue",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-bathhouse-row-local-finds",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-antique-thrift-flea-markets",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-antique-stores",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-thrift-stores",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-flea-markets",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/things-to-do-in-hot-springs-ar",
      priority: 0.95,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/free-things-to-do-hot-springs",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/hot-springs-ar-restaurants",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/restaurants-near-bathhouse-row",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/lake-hamilton-restaurants",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/hot-springs-ar-hotels",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hotels-near-bathhouse-row",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/hotels-near-oaklawn",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/hot-springs-ar-cabins",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/lake-hamilton-cabins",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/bathhouse-row", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/hot-springs-spas-wellness",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/spa-city-aesthetics-hot-springs",
      priority: 0.82,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/things-to-do-near-bathhouse-row",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/shopping-near-bathhouse-row",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/rainy-day-near-bathhouse-row",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    { path: "/lake-hamilton", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/history", priority: 0.75, changeFrequency: "monthly" as const },
    {
      path: "/local-businesses",
      priority: 0.88,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-boutiques-shops",
      priority: 0.87,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-attractions",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-outdoor-businesses",
      priority: 0.86,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/hot-springs-local-services",
      priority: 0.84,
      changeFrequency: "weekly" as const,
    },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/pet-friendly-hot-springs",
      priority: 0.88,
      changeFrequency: "weekly" as const,
    },
  ];

  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: contentUpdated,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const { data: events, error } = await supabaseAdmin
    .from("events")
    .select("slug, updated_at, start_date, end_date")
    .eq("status", "approved")
    .not("slug", "in", publicEventDuplicateSlugFilter);

  if (error) {
    console.error("Sitemap event query failed:", error.message);
  }

  const today = new Date().toISOString().slice(0, 10);
  const currentEvents =
    events?.filter((event) => {
      const effectiveEnd = event.end_date || event.start_date;
      return effectiveEnd >= today;
    }) || [];

  const eventRoutes: MetadataRoute.Sitemap = currentEvents.map((event) => ({
    url: `${site.url}/events/${event.slug}`,
    lastModified: event.updated_at ? new Date(event.updated_at) : contentUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...eventRoutes];
}
