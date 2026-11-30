import React from "react";
import { createRoot } from "react-dom/client";
import ClothingRailHero from "./components/ui/product-rail-gallery";
import { railItems } from "./rail-items";
import "./rail.css";

const host = document.getElementById("product-rail-root");
if (host) {
  const mount = () =>
    createRoot(host).render(
      <div className="rail-widget dark">
        <ClothingRailHero
          items={railItems}
          hanger="none"
          autoplay={false}
          aria-label="Interactive capsule collection"
          caption="Brush to browse. Choose a piece to take a closer look."
          action={
            <a className="rail-shop-link" href="#products">
              Explore the collection <span aria-hidden="true">↗</span>
            </a>
          }
        />
      </div>,
    );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: "350px" },
    );
    observer.observe(host);
  } else mount();
}
