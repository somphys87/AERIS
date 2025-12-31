
export type Language = 'en' | 'ko';

export interface TeamMember {
  id: string;
  name: string;
  role: Record<Language, string>;
  bio: Record<Language, string>;
  image: string;
  linkedin: string;
}

export interface SiteSettings {
  logo: string;
  primaryColor: string;
  accentColor: string;
  footerText: Record<Language, string>;
  socialLinks: {
    linkedin: string;
    twitter: string;
    github: string;
    youtube: string;
  };
}

export interface PageContent {
  heroTitle: Record<Language, string>;
  heroSub: Record<Language, string>;
  [key: string]: any;
}

export interface CMSData {
  team: TeamMember[];
  settings: SiteSettings;
  pages: Record<string, PageContent>;
}
