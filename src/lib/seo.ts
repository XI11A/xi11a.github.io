import { PROFILE, PROJECTS, SITE_URL } from '../data/portfolio';

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/') {
    return {
      title: `${PROFILE.name} (${PROFILE.handle}) — Open-Source Engineering & Portfolio`,
      description:
        'Open-source projects (RowGuard JPA, SQL Insight, NisTV, Wiki-API) and Senior Full Stack engineering portfolio of Nivash Chandran — Java, Spring Boot, React, TypeScript & PostgreSQL pgvector AI-RAG.',
      canonicalPath: '/',
    };
  }
  if (clean === '/oss') {
    return {
      title: `Open Source Projects — ${PROFILE.name} (${PROFILE.handle})`,
      description:
        'Explore open-source developer tools, Spring Boot starters, Kotlin Android TV streaming engines, and community repositories built by Nivash Chandran (XI11A).',
      canonicalPath: '/oss',
    };
  }
  if (clean === '/experience') {
    return {
      title: `Experience & 51-Tech Matrix — ${PROFILE.name}`,
      description:
        'Production experience across Prodian Infotech, Russell Tobin, GK Technologies, Cloud Destinations, and Cognizant, plus 51 technologies across Java, Spring Boot, React, Kafka, Kubernetes, and AI-RAG.',
      canonicalPath: '/experience',
    };
  }
  if (clean === '/about') {
    return {
      title: `About & Story — ${PROFILE.name}`,
      description:
        'From BCA foundations and operational grit to architecting cloud-native Spring Boot microservices, AI-RAG platforms, and open-source tools.',
      canonicalPath: '/about',
    };
  }
  if (clean === '/contact') {
    return {
      title: `Contact & Remote Overlap — ${PROFILE.name}`,
      description:
        'Connect with Nivash Chandran for global remote Senior Full Stack, Java/Spring Boot, AI-RAG, or open-source collaboration across IST, EMEA, and EST.',
      canonicalPath: '/contact',
    };
  }
  if (clean.startsWith('/oss/')) {
    const slug = clean.slice('/oss/'.length);
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return {
        title: `${project.name} — ${project.subtitle} | ${PROFILE.name}`,
        description: project.tagline,
        canonicalPath: `/oss/${project.slug}`,
      };
    }
  }
  return {
    title: `Page Not Found | ${PROFILE.name} (${PROFILE.handle})`,
    description: 'The requested page could not be found on xi11a.github.io.',
    canonicalPath: clean,
  };
}

export function buildHeadTags(meta: RouteMeta): string {
  const canonical = `${SITE_URL}${meta.canonicalPath}`;
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    jobTitle: PROFILE.title,
    url: SITE_URL,
    sameAs: [PROFILE.officialPortfolioUrl, PROFILE.githubUrl, PROFILE.linkedinUrl],
    email: `mailto:${PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Theni',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
  });

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}
