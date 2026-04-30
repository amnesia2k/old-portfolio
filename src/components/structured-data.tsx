export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Olatilewa Olatoye",
    url: "https://olathedev.netlify.app/",
    sameAs: [
      "https://github.com/amnesia2k",
      "https://linkedin.com/in/olatilewaolatoye",
      "https://twitter.com/@ola_the_dev",
    ],
    jobTitle: "Software Developer",
    // worksFor: {
    //   "@type": "Organization",
    //   name: "Your Company or Freelance",
    // },
    description: "A passionate software developer building awesome projects.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
