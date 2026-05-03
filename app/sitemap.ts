import type { MetadataRoute } from 'next'

const BASE = 'https://shaadimahal.in'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: BASE,                   priority: 1.0,  changeFrequency: 'monthly'  },
    { url: `${BASE}/services`,     priority: 0.9,  changeFrequency: 'monthly'  },
    { url: `${BASE}/gallery`,      priority: 0.85, changeFrequency: 'weekly'   },
    { url: `${BASE}/packages`,     priority: 0.85, changeFrequency: 'monthly'  },
    { url: `${BASE}/about`,        priority: 0.75, changeFrequency: 'monthly'  },
    { url: `${BASE}/contact`,      priority: 0.8,  changeFrequency: 'yearly'   },
  ]

  return routes.map(({ url, priority, changeFrequency }) => ({
    url,
    lastModified: new Date(),
    changeFrequency: changeFrequency as MetadataRoute.Sitemap[0]['changeFrequency'],
    priority,
  }))
}
