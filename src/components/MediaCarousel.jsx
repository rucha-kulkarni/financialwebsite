import { useState, useRef, useEffect } from "react";

// Detect mobile browsers — iframes can't render PDFs on iOS/Android
function isMobileBrowser() {
  return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(navigator.userAgent);
}

export default function MediaCarousel({ items, mediaType, heading }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null); // ← added for swipe fix
  const videoRefs = useRef([]);
  const isMobile = isMobileBrowser(); // ← added for PDF fix

  // Pause all videos — your existing logic kept
  const pauseAllVideos = () => {
    videoRefs.current.forEach((video) => {
      if (video) video.pause();
    });
  };

  const prev = () => {
    if (current > 0) {
      pauseAllVideos();
      setCurrent((c) => c - 1);
    }
  };

  const next = () => {
    if (current < items.length - 1) {
      pauseAllVideos();
      setCurrent((c) => c + 1);
    }
  };

  // ← swipe fix: track Y too so vertical scroll doesn't trigger slide
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    const diffY = Math.abs(touchStartY.current - e.changedTouches[0].clientY);

    // Only swipe if horizontal movement is dominant and exceeds 40px
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > diffY) {
      if (diffX > 0) next();
      else prev();
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Your existing iframe reset logic kept exactly as-is
  useEffect(() => {
    const iframes = document.querySelectorAll(".carousel-media iframe");
    iframes.forEach((iframe, i) => {
      if (i !== current) {
        const src = iframe.src;
        iframe.src = src;
      }
    });
  }, [current]);

  const renderMedia = (item, index) => {
    // if (mediaType === "video") {
    //   return (
    //     <div className="carousel-media">
    //       <iframe
    //         src={item.src}
    //         title={`video-${index}`}
    //         width="100%"
    //         height="480"
    //         style={{ borderRadius: "12px", border: "none" }}
    //         allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    //         allowFullScreen
    //       />
    //     </div>
    //   );
    // }

    if (mediaType === "video") {
      return (
        <div className="carousel-media" style={{ position: "relative" }}>
          <iframe
            src={item.src}
            title={`video-${index}`}
            width="100%"
            height="480"
            style={{ borderRadius: "12px", border: "none", display: "block" }}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          {/* Invisible overlay — captures swipe on mobile without blocking desktop clicks */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 10,
              background: "transparent",
              // Only active on touch devices — pointer-events none on desktop so iframe works normally
              pointerEvents: "none",
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
              touchStartY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diffX = touchStartX.current - e.changedTouches[0].clientX;
              const diffY = Math.abs(
                touchStartY.current - e.changedTouches[0].clientY,
              );
              if (Math.abs(diffX) > 40 && Math.abs(diffX) > diffY) {
                if (diffX > 0) next();
                else prev();
              }
              touchStartX.current = null;
              touchStartY.current = null;
            }}
            ref={(el) => {
              // Enable pointer events only on touch devices
              if (el) {
                el.style.pointerEvents = window.matchMedia("(pointer: coarse)")
                  .matches
                  ? "all"
                  : "none";
              }
            }}
          />
        </div>
      );
    }
    if (mediaType === "pdf") {
      // ← PDF fix: mobile gets a clean open button, desktop gets iframe
      if (isMobile) {
        return (
          <div className="carousel-media pdf-mobile-fallback">
            <div className="pdf-fallback-inner">
              <div className="pdf-fallback-icon">📄</div>
              <p className="pdf-fallback-name">{item.label}</p>
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary pdf-open-btn"
              >
                Open PDF →
              </a>
            </div>
          </div>
        );
      }
      // Desktop — your existing iframe kept exactly as-is
      return (
        <>
          <div className="carousel-media">
            <iframe
              src={`${item.src}#toolbar=0&navpanes=0&scrollbar=0`}
              title={item.label}
              style={{ width: "100%", height: "580px", border: "none" }}
            />
          </div>
          <div
            style={{
              paddingTop: "1rem",
              textAlign: "center",
              fontSize: "1.1rem",
              background: "var(--white)",
            }}
          >
            {item.label}
          </div>
        </>
      );
    }

    if (mediaType === "image") {
      return (
        <div className="carousel-media">
          <img
            src={item.src}
            alt={item.label}
            className="carousel-image"
            draggable="false"
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="carousel-section">
      <div className="container">
        <div className="section-label">Work Sample</div>
        {heading && <h2 style={{ marginBottom: "2rem" }}>{heading}</h2>}

        {/* ← swipe fix: touchAction pan-y allows vertical scroll, horizontal triggers slide */}
        <div className="carousel-wrapper">
          <button
            className="carousel-side-arrow left"
            onClick={prev}
            disabled={current === 0}
          >
            ‹
          </button>

          <div
            className="carousel-container"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: "pan-y" }}
          >
            <div className="carousel-track-outer">
              <div
                className="carousel-track"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {items.map((item, i) => (
                  <div key={i} className="carousel-slide">
                    {renderMedia(item, i)}
                  </div>
                ))}
              </div>
            </div>

            <div className="carousel-controls">
              <div className="carousel-dots">
                {items.map((_, i) => (
                  <button
                    key={i}
                    className={`carousel-dot${i === current ? " active" : ""}`}
                    onClick={() => {
                      pauseAllVideos();
                      setCurrent(i);
                    }}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            className="carousel-side-arrow right"
            onClick={next}
            disabled={current === items.length - 1}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}