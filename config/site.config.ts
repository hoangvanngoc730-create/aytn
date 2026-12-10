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
      description: 'Cruise Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Travel Planning Guides',
      slug: 'travel-guides',
      description: 'Travel Planning Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'UK Holiday Ideas',
      slug: 'uk-holidays',
      description: 'UK Holiday Ideas articles and buying advice',
    },
  ],
};
