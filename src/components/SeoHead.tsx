import { useEffect } from 'react';
import { SITE_URL } from '../data/portfolio';
import { getRouteMeta } from '../lib/seo';

export function SeoHead({ pathname }: { pathname: string }) {
  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) {
      canonEl.setAttribute('href', `${SITE_URL}${meta.canonicalPath}`);
    }
  }, [pathname]);

  return null;
}
