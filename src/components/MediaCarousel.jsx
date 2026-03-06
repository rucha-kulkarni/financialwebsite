import { useState, useRef, useEffect } from "react";

export default function MediaCarousel({ items, mediaType, heading }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
  const videoRefs = useRef([]);

  // Pause all videos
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

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) next();
    else if (diff < -50) prev();

    touchStartX.current = null;
  };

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
    if (mediaType === "video") {
      return (
        <div className="carousel-media">
          <iframe
            src={item.src}
            title={`video-${index}`}
            width="100%"
            height="480"
            style={{
              borderRadius: "12px",
              border: "none",
            }}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    if (mediaType === "pdf") {
      return (
        <>
          <div className="carousel-media">
            <iframe
              src={`${item.src}#toolbar=0&navpanes=0&scrollbar=0`}
              title={item.label}
              style={{
                width: "100%",
                height: "580px",
                border: "none",
              }}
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
