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

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.title = getTitle(pathname);
  }, [pathname]);

  return null;
}

export default RouteEffects;
