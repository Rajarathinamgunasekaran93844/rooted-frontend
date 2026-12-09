import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import useCatalogData from "../../hooks/useCatalogData";
import archiveHeroImage from "../../assets/background_image.jpg";
import yalImage from "../../assets/instruments/Yal_358_454.jpg";
import kinnaramImage from "../../assets/instruments/kinnaram_358_454.jpg";
import panchamugaImage from "../../assets/instruments/panchamuga_vaathiyam_358_454.jpg";
import paraiImage from "../../assets/instruments/Parai_358_454.jpg";
import tutariImage from "../../assets/instruments/Tutari_358_454.jpg";
import thudiImage from "../../assets/instruments/thudi.png";
import nedunthaaraiImage from "../../assets/instruments/Nedunthaarai.png";

import "./Archives.css";

const fallbackArchives = [
  {
    number: "01",
    title: "SOUND ARCHIVES",
    route: "/youtube",
    description:
      "A living collection of rare recordings, field documentation, oral histories, and endangered musical traditions.",
  },
  {
    number: "02",
    title: "VISUAL ARCHIVES",
    route: "/youtube",
    description:
      "Photographs, moving images, performances, and visual records documenting instruments and their communities.",
  },
  {
    number: "03",
    title: "INSTRUMENT ARCHIVES",
    route: "/instruments",
    description:
      "Stories, forms, materials, and histories of instruments that continue to carry generations of cultural memory.",
  },
  {
    number: "04",
    title: "ORAL HISTORIES",
    route: "/research",
    description:
      "Conversations with musicians, makers, elders, and communities who preserve knowledge through lived experience.",
  },
  {
    number: "05",
    title: "FIELD DOCUMENTATION",
    route: "/research",
    description:
      "Research notes, journeys, recordings, and observations gathered from the places where these traditions continue.",
  },
  {
    number: "06",
    title: "CULTURAL MEMORY",
    route: "/mission",
    description:
      "Fragments of stories, practices, rituals, and traditions preserved for future generations.",
  },
];

const archiveRoutes = {
  "SOUND ARCHIVES": "/youtube",
  "VISUAL ARCHIVES": "/youtube",
  "INSTRUMENT ARCHIVES": "/instruments",
  "ORAL HISTORIES": "/research",
  "FIELD DOCUMENTATION": "/research",
  "CULTURAL MEMORY": "/mission",
};

const fallbackVideos = [
  {
    id: "lDx_dLqTixQ",
    title: "ROOTED — THE MUSICAL JOURNEY",
    description:
      "A journey into India's traditional musical heritage and the communities keeping these sounds alive.",
    youtubeId: "lDx_dLqTixQ",
  },
];

const archiveImages = [
  { title: "Yāl", category: "String instrument", image: yalImage, alt: "A carved Yāl harp with curved wooden neck and strings" },
  { title: "Kinnaram", category: "Bowed instrument", image: kinnaramImage, alt: "Kinnaram instrument portrait from the ROOTED collection" },
  { title: "Panchamuga Vaathiyam", category: "Five-faced drum", image: panchamugaImage, alt: "Panchamuga Vaathiyam drum in a warm studio setting" },
  { title: "Parai", category: "Frame drum", image: paraiImage, alt: "Parai frame drum from the ROOTED instrument archive" },
  { title: "Tutari", category: "Brass instrument", image: tutariImage, alt: "Curved brass Tutari from the ROOTED instrument archive" },
  { title: "Thudi", category: "Percussion", image: thudiImage, alt: "Thudi instrument image from the ROOTED collection" },
  { title: "Nedunthaarai", category: "Traditional instrument", image: nedunthaaraiImage, alt: "Nedunthaarai instrument image from the ROOTED collection" },
];

function Archives() {
  const catalogArchives = useCatalogData(
    "/api/catalog/archives",
    fallbackArchives,
  );
  const archives = (Array.isArray(catalogArchives)
    ? catalogArchives
    : fallbackArchives).map((archive) => ({
      ...archive,
      route: archive.route || archiveRoutes[archive.title] || "/research",
    }));
  const catalogVideos = useCatalogData("/api/catalog/videos", fallbackVideos);
  const videos = (Array.isArray(catalogVideos) ? catalogVideos : fallbackVideos)
    .map((video) => {
      const videoId = String(video.youtubeId || video.id || "").trim();
      if (!/^[\w-]{11}$/.test(videoId)) return null;
      return {
        ...video,
        id: videoId,
        url: `https://www.youtube.com/watch?v=${videoId}`,
      };
    })
    .filter(Boolean);

  return (
    <div className="archives-page">
      <Navbar />
      <main>

      {/* ================= HERO ================= */}

      <section
        className="archives-hero"
        style={{ "--archives-hero-image": `url("${archiveHeroImage}")` }}
      >
        <div className="archives-overlay" aria-hidden="true"></div>

        <div className="archives-hero-content">
          <span className="archives-eyebrow">
            PRESERVING CULTURAL MEMORY
          </span>

          <h1>ARCHIVES</h1>

          <p>
            A living repository of sounds, stories, images, instruments,
            and memories from India's endangered musical traditions.
          </p>
          <a className="archives-hero-button" href="#documentary-films">
            WATCH THE DOCUMENTARY <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* ================= INTRO ================= */}

      <section className="archives-intro">
        <div className="archives-intro-container">
          <span className="section-label">
            THE COLLECTION
          </span>

          <h2>
            Memory deserves to be
            <br />
            preserved and shared.
          </h2>

          <p>
            ROOTED archives the voices, sounds, instruments, and stories
            that exist at the edge of disappearance. Each recording,
            photograph, and document represents a living connection between
            communities, history, and cultural memory.
          </p>

          <p>
            Our archive is not a place where culture is frozen in time.
            It is a growing space where traditions continue to speak,
            evolve, and find new audiences.
          </p>
        </div>
      </section>

      <section className="archive-films" id="documentary-films" aria-labelledby="archive-films-title">
        <div className="archive-media-heading">
          <div>
            <span className="section-label">ROOTED ON FILM</span>
            <h2 id="archive-films-title">Documentary films</h2>
          </div>
          <p>
            Watch the musicians, instruments, and living traditions documented by ROOTED.
          </p>
        </div>

        {videos.length > 0 ? (
          <div className="archive-video-grid">
            {videos.map((video, index) => (
              <article className="archive-video-card" key={video.id}>
                <div className="archive-video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                    title={video.title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="archive-video-copy">
                  <span className="archive-number">FILM {String(index + 1).padStart(2, "0")}</span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <a href={video.url} target="_blank" rel="noopener noreferrer">
                    WATCH ON YOUTUBE <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="archive-empty-state">Documentary films will appear here when they are added to the ROOTED catalogue.</p>
        )}
      </section>

      <section className="archive-images" id="archive-images" aria-labelledby="archive-images-title">
        <div className="archive-media-heading">
          <div>
            <span className="section-label">IMAGE ARCHIVE</span>
            <h2 id="archive-images-title">Instruments in focus</h2>
          </div>
          <p>
            Portraits from the ROOTED instrument collection, bringing each form and material into view.
          </p>
        </div>

        <div className="archive-image-grid">
          {archiveImages.map((item, index) => (
            <figure className="archive-image-card" key={item.title}>
              <div className="archive-image-frame">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="archive-image-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <figcaption>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ================= ARCHIVE GRID ================= */}

      <section className="archives-collection" id="archive-collections">
        <div className="archives-collection-header">
          <span className="section-label">
            EXPLORE THE ARCHIVE
          </span>

          <h2>Collections</h2>
        </div>

        <div className="archive-grid">
          {archives.map((archive) => (
            <article
              className="archive-card"
              key={archive.number}
            >
              <span className="archive-number">
                {archive.number}
              </span>

              <div className="archive-card-content">
                <h3>{archive.title}</h3>

                <p>{archive.description}</p>

                <Link to={archive.route} className="archive-button">
                  EXPLORE COLLECTION
                  <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= FEATURED SECTION ================= */}

      {/* <section className="featured-archive">
        <div className="featured-archive-content">
          <span className="section-label">
            FEATURED COLLECTION
          </span>

          <h2>
            The Sounds
            <br />
            That Remain
          </h2>

          <p>
            Discover recordings and stories from musicians whose traditions
            have travelled across generations, surviving through memory,
            practice, and community.
          </p>

          <a className="featured-button" href="#documentary-films">
            WATCH THE FILMS
          </a>
        </div>

        <div className="featured-archive-number">
          2026
        </div>
      </section> */}
      </main>
      <Footer />
    </div>
  );
}

export default Archives;
