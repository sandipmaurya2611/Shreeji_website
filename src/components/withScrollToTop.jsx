import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop({ smooth = true }) {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // If URL has a hash (e.g. /about#team), try to scroll to that element first
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
        return;
      }
    }
    // Otherwise go to page top
    window.scrollTo({ top: 0, left: 0, behavior: smooth ? "smooth" : "auto" });
  }, [pathname, search, hash, smooth]);

  return null;
}