import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./ArchiveImageLightbox.css";

function ArchiveImageLightbox({ images, title, activeIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const activeIndexRef = useRef(activeIndex);
  const handlersRef = useRef({ onClose, onNavigate });

  const imageCount = images.length;
  const image = images[activeIndex];

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    handlersRef.current = { onClose, onNavigate };
  }, [activeIndex, onClose, onNavigate]);

  useEffect(() => {
    if (!imageCount) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handlersRef.current.onClose();
        return;
      }

      if (imageCount > 1 && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (activeIndexRef.current + direction + imageCount) % imageCount;
        handlersRef.current.onNavigate(nextIndex);
        return;
      }

      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll("button:not(:disabled)");
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [imageCount]);

  if (!image) return null;

  const navigate = (direction) => {
    if (imageCount < 2) return;
    onNavigate((activeIndex + direction + imageCount) % imageCount);
  };

  return createPortal(
    <div
      className="archive-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="archive-lightbox-dialog" ref={dialogRef}>
        <div className="archive-lightbox-toolbar">
          <span>{title} · ROOTED IMAGE ARCHIVE</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="archive-lightbox-close"
            onClick={onClose}
            aria-label="Close image viewer"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="archive-lightbox-stage">
          <button
            type="button"
            className="archive-lightbox-nav archive-lightbox-previous"
            onClick={() => navigate(-1)}
            disabled={imageCount < 2}
            aria-label="Previous image"
          >
            <span aria-hidden="true">←</span>
          </button>

          <img className="archive-lightbox-image" src={image.src} alt={image.alt} />

          <button
            type="button"
            className="archive-lightbox-nav archive-lightbox-next"
            onClick={() => navigate(1)}
            disabled={imageCount < 2}
            aria-label="Next image"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="archive-lightbox-caption">
          <p>{image.alt}</p>
          <span aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(imageCount).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ArchiveImageLightbox;
