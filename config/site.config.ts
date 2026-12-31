/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'All Your Travel Needs',

  description: 'Independent cruise reviews, UK holiday deals and practical travel planning guides from All Your Travel Needs.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://aytn.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Cruise Reviews',
      slug: 'cruise-reviews',
      description: 'Cruise line and ship reviews from real itineraries',
    },
    {
      id: 'category-2',
      name: 'Best Cruise Picks',
      slug: 'best-cruise-picks',
      description: 'Top-rated cruises by route, budget and traveller type',
    },
    {
      id: 'category-3',
      name: 'Travel Planning Guides',
      slug: 'travel-guides',
      description: 'Practical guides for planning UK and overseas trips',
    },
    {
      id: 'category-4',
      name: 'Travel Gear Reviews',
      slug: 'travel-gear-reviews',
      description: 'Luggage and travel gear tested side by side',
    },
    {
      id: 'category-5',
      name: 'UK Breaks',
      slug: 'uk-holidays',
      description: 'UK holiday comparisons and staycation value picks',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
