
import { useEffect } from "react";

type SEOProps = {
  title: string;
  description: string;
  path?: string;
};

const SITE_URL = "https://sysout.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );

  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }

  element.href = url;
}

export default function SEO({
  title,
  description,
  path = "/",
}: SEOProps) {
  useEffect(() => {
    const normalizedPath = path.startsWith("/")
      ? path
      : `/${path}`;

    const canonicalURL =
      normalizedPath === "/"
        ? `${SITE_URL}/`
        : `${SITE_URL}${normalizedPath}`;

    document.title = title;

    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", "index, follow, max-image-preview:large");

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", "SYS OUT");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalURL);
    setMetaTag("property", "og:image", DEFAULT_IMAGE);

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", DEFAULT_IMAGE);

    setCanonical(canonicalURL);
  }, [title, description, path]);

  return null;
}

