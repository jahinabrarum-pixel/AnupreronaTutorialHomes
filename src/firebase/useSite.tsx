import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AboutContent, HomepageConfig, SiteSettings } from '../types/models';
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_HOMEPAGE_CONFIG,
  DEFAULT_SITE_SETTINGS,
} from '../utils/defaults';
import { getAboutContent, getHomepageConfig, getSiteSettings } from './firestoreService';

interface SiteContextValue {
  settings: SiteSettings;
  homepage: HomepageConfig;
  about: AboutContent;
  loaded: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [homepage, setHomepage] = useState<HomepageConfig>(DEFAULT_HOMEPAGE_CONFIG);
  const [about, setAbout] = useState<AboutContent>(DEFAULT_ABOUT_CONTENT);
  const [loaded, setLoaded] = useState(false);

  const refreshSiteData = useCallback(async () => {
    const [s, h, a] = await Promise.all([
      getSiteSettings(),
      getHomepageConfig(),
      getAboutContent(),
    ]);
    setSettings(s);
    setHomepage(h);
    setAbout(a);
    setLoaded(true);
    if (s.seoTitle) {
      document.title = s.seoTitle;
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ settings, homepage, about, loaded, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
