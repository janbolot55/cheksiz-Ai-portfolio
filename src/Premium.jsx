import { useEffect, useRef } from "react";

export default function Premium() {
  const ring = useRef(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let magnet;

    const play = (v) => {
      v.muted = true;
      v.play().catch(() => {});
    };
    const onLoaded = (e) => e.target.tagName === "VIDEO" && play(e.target);
    document.querySelectorAll("video").forEach(play);
    document.addEventListener("loadeddata", onLoaded, true);

    const move = (e) => {
      if (calm || e.pointerType === "touch") return;
      const root = document.documentElement.style;
      root.setProperty("--mx", e.clientX / innerWidth - 0.5);
      root.setProperty("--my", e.clientY / innerHeight - 0.5);
      ring.current.style.translate = `${e.clientX}px ${e.clientY}px`;

      const el = e.target.closest("a, button");
      ring.current.classList.toggle("big", !!el);
      if (magnet && magnet !== el) magnet.style.translate = "";
      magnet = el?.matches(".btn, .nav-contact") ? el : null;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.2;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        magnet.style.translate = `${x}px ${y}px`;
      }
    };

    const click = (e) => {
      if (calm) return;
      for (let i = 0; i < 14; i++) {
        const dot = document.createElement("i");
        dot.className = "spark";
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        (e.target.closest("dialog") || document.body).append(dot);
        const a = (i / 14) * Math.PI * 2;
        dot.animate(
          [
            { transform: "scale(1)", opacity: 1 },
            {
              transform: `translate(${Math.cos(a) * 70}px, ${Math.sin(a) * 70}px) scale(0)`,
              opacity: 0,
            },
          ],
          { duration: 600, easing: "ease-out" },
        ).onfinish = () => dot.remove();
      }
    };

    addEventListener("pointermove", move);
    addEventListener("click", click);
    return () => {
      document.removeEventListener("loadeddata", onLoaded, true);
      removeEventListener("pointermove", move);
      removeEventListener("click", click);
    };
  }, []);

  return (
    <>
      <div className="intro" aria-hidden="true">
        Жанболот
      </div>
      <div className="ring" ref={ring} aria-hidden="true" />
    </>
  );
}
