import { findMeta } from "./content";
import { GITHUB, LINKEDIN, PERSON, SITE_URL } from "./site";

const personId = `${SITE_URL}/#person`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: PERSON,
  alternateName: "Umer Bhutta",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/picture.jpg`,
  jobTitle: "AI Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: [LINKEDIN, GITHUB],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "FAST National University of Computer and Emerging Sciences" },
    { "@type": "CollegeOrUniversity", name: "National University of Sciences and Technology" },
  ],
  knowsAbout: [
    "Retrieval-augmented generation", "AI agents", "AI system design", "Document AI", "Large language models",
    "LLM evaluation", "Fine-tuning", "Agent harnesses", "Local LLM deployment",
  ],
};

const collections = {
  blogs: { name: "Articles", type: "BlogPosting" },
  "case-studies": { name: "Case Studies", type: "Article" },
};

// schema.org data that tells search engines who wrote a page and where it sits on the site.
export function getStructuredData(path) {
  if (path === "/") {
    return [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Umer Bhutta",
        url: `${SITE_URL}/`,
        publisher: { "@id": personId },
      },
      { "@type": "ProfilePage", url: `${SITE_URL}/`, mainEntity: person },
    ];
  }

  const [, collection, slug] = path.split("/");
  const item = slug && findMeta(collection, slug);
  if (!item) return [];

  const url = SITE_URL + path;
  const { name, type } = collections[collection];
  return [
    {
      "@type": type,
      headline: item.title,
      description: item.description,
      image: [item.image.startsWith("/") ? SITE_URL + item.image : item.image],
      datePublished: item.date,
      mainEntityOfPage: url,
      author: person,
      publisher: { "@id": personId },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}/${collection}` },
        { "@type": "ListItem", position: 3, name: item.title, item: url },
      ],
    },
  ];
}
