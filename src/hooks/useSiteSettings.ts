// This file is now deprecated - functionality moved to SiteSettingsContext
// Keeping for backward compatibility, but components should use the context directly

import { useSiteSettings as useContextSiteSettings } from '../contexts/SiteSettingsContext';

export const useSiteSettings = useContextSiteSettings;

// Re-export the interface for backward compatibility
export type { SiteSettings } from '../contexts/SiteSettingsContext';