import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "ROOTED | Indian Music Documentary & Cultural Heritage",
  "/mission": "Our Mission: Preserve India's Musical Heritage | ROOTED",
  "/instruments": "Traditional Indian Musical Instruments & Stories | ROOTED",
  "/archives": "ROOTED Archive: Indian Music Films, Images & Stories",
  "/research": "Research on India's Music Traditions & Heritage | ROOTED",
  "/youtube": "ROOTED Films: Indian Music Documentary & Musicians",
  "/deliverables": "ROOTED Project Deliverables for Film, Music & Archive",
  "/subscribe": "Subscribe to ROOTED: Indian Music Heritage Updates",
  "/not-found": "Page Not Found | ROOTED Indian Music Documentary Archive",
};

const pageDescriptions = {
  "/": "Discover ROOTED, a documentary preserving India's musical traditions through film, field recordings, and cultural memory.",
  "/mission": "Learn how ROOTED documents and preserves India's endangered musical traditions with the communities who carry them.",
  "/instruments": "Explore traditional Indian musical instruments, their histories, and the sounds preserved by ROOTED.",
  "/archives": "Explore ROOTED's archive of documentary films, instrument photographs, recordings, and cultural histories.",
  "/research": "Read about ROOTED's field documentation and research into India's musical traditions and cultural heritage.",
  "/youtube": "Watch ROOTED documentary films about India's traditional musicians, instruments, and musical communities.",
  "/deliverables": "Explore ROOTED project deliverables for documentary film, traditional music, and cultural archives.",
  "/subscribe": "Join the ROOTED community for updates on documentary films, field recordings, instruments, and archives.",
  "/not-found": "The ROOTED page you requested could not be found. Return to the archive to continue exploring.",
};

const instrumentTitles = {
  yal: "Yāl: Traditional Indian Instrument Story & Sound | ROOTED",
  kinnaram: "Kinnaram: Traditional Indian Instrument Story | ROOTED",
  panchamuga_vaathiyam: "Panchamuga Vaathiyam: Drum & Musical Heritage | ROOTED",
  tutari: "Tutari: Traditional Brass Instrument & Story | ROOTED",
  parai: "Parai: Traditional Frame Drum & Musical Heritage | ROOTED",
  thudi: "Thudi: Traditional Drum & Musical Heritage | ROOTED",
  nedunthaarai: "Nedunthaarai: Traditional Instrument & Music | ROOTED",
};

function getTitle(pathname) {
  if (pageTitles[pathname]) {
    return pageTitles[pathname];
  }

  const instrumentMatch = pathname.match(/^\/instruments\/([^/]+)$/);
  if (instrumentMatch) {
    const slug = instrumentMatch[1].toLowerCase();
    return instrumentTitles[slug] || "Instrument Not Found | ROOTED Indian Music Archive";
  }

  return pageTitles["/not-found"];
}

function getDescription(pathname) {
  if (pageDescriptions[pathname]) return pageDescriptions[pathname];

  const instrumentMatch = pathname.match(/^\/instruments\/([^/]+)$/);
  if (instrumentMatch) {
    const name = instrumentMatch[1].replaceAll("_", " ");
    return `Explore the ${name} instrument, its sound, history, and cultural story in the ROOTED archive.`;
  }

  return pageDescriptions["/not-found"];
}

function setMetaContent(selector, attribute, key, content) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const title = getTitle(pathname);
    const description = getDescription(pathname);
    const canonicalUrl = new URL(pathname, "https://www.soundsrooted.com").href;
    const isProductionHost = ["soundsrooted.com", "www.soundsrooted.com"].includes(
      window.location.hostname,
    );

    document.title = title;
    setMetaContent('meta[name="description"]', "name", "description", description);
    setMetaContent('meta[name="robots"]', "name", "robots", isProductionHost ? "index,follow" : "noindex,nofollow");
    setMetaContent('meta[property="og:type"]', "property", "og:type", "website");
    setMetaContent('meta[property="og:site_name"]', "property", "og:site_name", "ROOTED");
    setMetaContent('meta[property="og:title"]', "property", "og:title", title);
    setMetaContent('meta[property="og:description"]', "property", "og:description", description);
    setMetaContent('meta[property="og:url"]', "property", "og:url", canonicalUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [pathname]);

  return null;
}

export default RouteEffects;
