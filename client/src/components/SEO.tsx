import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

const defaultTitle = "Lean In MIT Manipal";
const defaultDescription =
  "Lean In MIT Manipal is a community empowering women to achieve their ambitions through peer support, mentorship, and skill-building circles.";

export function SEO({ title, description, keywords }: SEOProps) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${defaultTitle}`
      : `${defaultTitle} - Empowering Women to Achieve Their Ambitions`;

    document.title = fullTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description || defaultDescription);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", fullTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", description || defaultDescription);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (keywords) {
      if (!metaKeywords) {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute("content", keywords);
    }
  }, [title, description, keywords]);

  return null;
}
