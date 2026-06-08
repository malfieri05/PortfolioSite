import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://mikealfieri.com",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://mikealfieri.com/los-angeles-actor-model",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://mikealfieri.com/male-model-portfolio-los-angeles",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
