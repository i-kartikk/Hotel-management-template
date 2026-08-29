export type IndustrySlug = 'salon' | 'hotel' | 'real-estate' | 'interior' | 'cafe';
export type Theme = { bg:string; ink:string; accent:string; muted:string; dark:string };
export type IndustryData = {
  slug: IndustrySlug; brand:string; descriptor:string; title:string; description:string; cta:string; theme:Theme;
  image:string; secondaryImage:string; stats:{label:string;value:string}[]; highlights:string[];
  cards:{title:string;meta:string;price?:string;image:string}[];
  sections:{eyebrow:string;title:string;body:string}[];
};
