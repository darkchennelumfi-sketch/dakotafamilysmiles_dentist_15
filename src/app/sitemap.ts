import type { MetadataRoute } from "next";
import { categories } from "@/lib/services";
import { doctors } from "@/lib/doctors";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/meet-us",
    "/meet-us/meet-our-dentists",
    "/meet-us/meet-our-team",
    "/office-tour",
    "/services",
    "/patient-resources",
    "/patient-resources/financial-options",
    "/patient-resources/patient-forms",
    "/patient-resources/reviews",
    "/patient-resources/smile-gallery",
    "/patient-resources/first-visit",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
  ];

  const categoryRoutes = categories.map((category) => `/services/${category.slug}`);
  const treatmentRoutes = categories.flatMap((category) =>
    category.treatments.map((treatment) => `/services/${category.slug}/${treatment.slug}`),
  );
  const doctorRoutes = doctors.map(
    (doctor) => `/meet-us/meet-our-dentists/${doctor.slug}`,
  );

  return [...staticRoutes, ...categoryRoutes, ...treatmentRoutes, ...doctorRoutes].map(
    (route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : route.startsWith("/services/") ? 0.7 : 0.8,
    }),
  );
}
