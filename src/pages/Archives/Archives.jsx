import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ArchiveImageLightbox from "../../components/ArchiveImageLightbox/ArchiveImageLightbox";
import useCatalogData from "../../hooks/useCatalogData";
import archiveHeroImage from "../../assets/background_image.jpg";
import { archiveImageCollections } from "../../data/archiveImageCollections";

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
    id: "BD0N73WOPFM",
    title: "Vlog 1- Researching Ancient Indian Instruments",
    description:
      "Researching Ancient Indian Instruments",
    youtubeId: "BD0N73WOPFM",
  },{
    id: "XrBfTyQHTGY",
    title: "Vlog 2- We Saw 2,800 Year Old Musical Engravings!",
    description:
      "We Saw 2,800 Year Old Musical Engravings!",
    youtubeId: "XrBfTyQHTGY",
  },{
    id: "FAikjBnUzNs",
    title: "Vlog 3- Flying to Sri Lanka in Search of A Yāzh Player",
    description:
      "Flying to Sri Lanka in Search of A Yāzh Player",
    youtubeId: "FAikjBnUzNs",
  },{
    id: "cO3AdcGKR2w",
    title: "Vlog 4- This instrument is EVERYWHERE and no one can play it",
    description:
      "This instrument is EVERYWHERE and no one can play it",
    youtubeId: "cO3AdcGKR2w",
  },
  {
    id: "AhM6mutMEJA",
    title: "Vlog 5- Exploring the Parai Drum",
    description:
      "Exploring the Parai Drum",
    youtubeId: "AhM6mutMEJA",
  },
];

function Archives() {
  const [selectedImageCollectionId, setSelectedImageCollectionId] = useState(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(null);
  const archiveImageSectionRef = useRef(null);

  const selectedImageCollection = archiveImageCollections.find(
    (collection) => collection.id === selectedImageCollectionId,
  );

  const scrollToImageArchive = () => {
    window.requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      archiveImageSectionRef.current?.scrollIntoView({ behavior, block: "start" });
    });
  };

  const openImageCollection = (collectionId) => {
    setSelectedImageCollectionId(collectionId);
    setLightboxImageIndex(null);
    scrollToImageArchive();
  };

  const returnToImageArchive = () => {
    setSelectedImageCollectionId(null);
    setLightboxImageIndex(null);
    scrollToImageArchive();
  };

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

      <section
        className="archive-images"
        id="archive-images"
        aria-labelledby="archive-images-title"
        ref={archiveImageSectionRef}
      >
        <div className="archive-media-heading">
          <div>
            <span className="section-label">
              {selectedImageCollection ? "IMAGE ARCHIVE COLLECTION" : "IMAGE ARCHIVE"}
            </span>
            <h2 id="archive-images-title">
              {selectedImageCollection ? selectedImageCollection.name : "Instruments in focus"}
            </h2>
          </div>
          {selectedImageCollection ? (
            <button
              type="button"
              className="archive-gallery-back"
              onClick={returnToImageArchive}
            >
              <span aria-hidden="true">←</span>
              Back to Image Archive
            </button>
          ) : (
            <p>
              Portraits from the ROOTED instrument collection, bringing each form and material into view.
            </p>
          )}
        </div>

        {selectedImageCollection ? (
          selectedImageCollection.images.length > 0 ? (
            <div className="archive-image-gallery-grid">
              {selectedImageCollection.images.map((image, index) => (
                <figure className="archive-gallery-card" key={`${selectedImageCollection.id}-${image.src}`}>
                  <button
                    type="button"
                    className="archive-gallery-image-trigger"
                    onClick={() => setLightboxImageIndex(index)}
                    aria-label={`View ${selectedImageCollection.name} image ${index + 1} full size`}
                  >
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <span className="archive-gallery-view-hint">
                      VIEW FULL IMAGE <span aria-hidden="true">↗</span>
                    </span>
                  </button>
                  <figcaption>
                    <span>{selectedImageCollection.category}</span>
                    <p>{image.alt}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="archive-image-empty-state">No images available yet.</p>
          )
        ) : (
          <div className="archive-image-grid">
            {archiveImageCollections.map((collection, index) => {
              const coverImage = collection.images[0];

              return (
                <figure className="archive-image-card" key={collection.id}>
                  <div className="archive-image-frame">
                    {coverImage ? (
                      <img src={coverImage.src} alt="" aria-hidden="true" loading="lazy" />
                    ) : (
                      <span className="archive-image-card-empty">No images available yet</span>
                    )}
                    <span className="archive-image-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption>
                    <span>{collection.category}</span>
                    <h3>{collection.name}</h3>
                  </figcaption>
                  <button
                    type="button"
                    className="archive-image-category-trigger"
                    onClick={() => openImageCollection(collection.id)}
                    aria-label={`Open ${collection.name} image gallery`}
                  />
                </figure>
              );
            })}
          </div>
        )}

        {selectedImageCollection && lightboxImageIndex !== null && (
          <ArchiveImageLightbox
            images={selectedImageCollection.images}
            title={selectedImageCollection.name}
            activeIndex={lightboxImageIndex}
            onClose={() => setLightboxImageIndex(null)}
            onNavigate={setLightboxImageIndex}
          />
        )}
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
