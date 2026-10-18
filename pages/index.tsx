import Head from "next/head";
import MainPage from "../src/app/components/MainPage";

const siteUrl = "https://ximvyge-career.vercel.app";
const robotsContent = process.env.VERCEL_ENV === "preview" ? "noindex,nofollow" : "index,follow";
const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/`,
  mainEntity: {
    "@type": "Person",
    name: "Xim Vyge Narciso",
    jobTitle: "Backend Software Engineer",
    description: "Backend software engineer focused on Java, Spring Boot, distributed systems, and production services.",
    image: `${siteUrl}/images/profile.png`,
    url: `${siteUrl}/`,
    sameAs: ["https://github.com/XimVyge", "https://linkedin.com/in/xim-narciso"],
  },
};

const Home = () => {
  return (
    <>
      <Head>
        <title>Xim Vyge Narciso | Backend Software Engineer</title>
        <meta
          name="description"
          content="Xim Vyge Narciso is a backend software engineer in the Philippines, building Java and Spring Boot services, event-driven systems, and production software at scale."
        />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta name="robots" content={robotsContent} />
        <meta property="og:title" content="Xim Vyge Narciso | Backend Software Engineer" />
        <meta
          property="og:description"
          content="Backend engineering for distributed, production-scale financial and enterprise systems."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:image" content={`${siteUrl}/images/profile.png`} />
        <meta name="twitter:card" content="summary" />
        <link rel="icon" href="/images/profile.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }} />
      </Head>
      <MainPage />
    </>
  );
};

export default Home;
