import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./homepage.module.css";
import { ContactBlock, SiteFooter, SiteHeader } from "./site-components";
import { workGroups } from "./portfolio-data";
import { HomepageGallery } from "./homepage-gallery";
import portfolio from "./portfolio.module.css";
import { HeroShowPreview } from "./hero-show-preview";

const sharingDescription = "I develop the content, programming, and activation systems that help ambitious projects earn attention, participation, and momentum.";
export const metadata: Metadata = {
  openGraph: {
    title: "Shawn Porter — Content strategy & creative production",
    description: sharingDescription,
    url: "https://www.shawnsporter.com/",
    type: "website",
    images: [{ url: "https://www.shawnsporter.com/social-home.png", width: 1200, height: 630, alt: "Shawn Porter — Content strategy & creative production" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shawn Porter — Content strategy & creative production",
    description: sharingDescription,
    images: ["https://www.shawnsporter.com/social-home.png"],
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.heroBand} id="home">
          <HeroShowPreview />
          <div className={`wrap ${styles.compactHero}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">SHAWN PORTER</p>
              <h1 className={styles.heroHeadline}>Content strategy &amp; creative production.</h1>
              <p className={styles.heroLede}>I develop the content, programming, and activation systems that help ambitious projects earn attention, participation, and momentum.</p>
              <div className={styles.compactHeroActions}>
                <Link className="button" href="/#community-growth-activation">Explore Community Growth &amp; Activation <span aria-hidden="true">↗</span></Link>
                <Link className="button" href="/#content-creative-work">View Content &amp; Creative Work <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section className={portfolio.work} aria-labelledby="work">
          <div className={portfolio.wrap}>
            <span id="case-studies" className={portfolio.anchor} />
            <header className={portfolio.heading}><h2 id="work" className={portfolio.anchor}>Work</h2><p>Professional projects. What I helped build, activate, and improve.</p></header>
            <div className={portfolio.workGroups}>
              {workGroups.map(group => (
                <section key={group.id} id={group.id} className={portfolio.group} aria-labelledby={`${group.id}-heading`}>
                  <h3 id={`${group.id}-heading`}>{group.title}</h3>
                  {group.items.map(item => (
                    <Link className={portfolio.workCard} key={item.href} href={item.href}>
                      <div className={portfolio.workImage}><Image src={item.image} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 620px) calc(100vw - 36px), 46vw" unoptimized /></div>
                      <h4>{item.title}</h4><p>{item.context}</p>
                      <span>{"action" in item ? `${item.action} →` : "Explore the case study →"}</span>
                    </Link>
                  ))}
                </section>
              ))}
            </div>
            <div className={portfolio.more}>
              <Link href="/narrative">Explore Narrative Writing &amp; Interactive Storytelling →</Link>
            </div>
          </div>
        </section>
        <section className={portfolio.gallery} aria-labelledby="gallery">
          <div className={portfolio.wrap}>
            <span id="selected-content" className={portfolio.anchor} />
            <header className={portfolio.heading}><h2 id="gallery">Gallery</h2><p>Selected artifacts and creative projects. See the work itself.</p></header>
            <HomepageGallery />
          </div>
        </section>

        <ContactBlock compact eyebrow="Have a show, story, or audience to build?" heading="Let’s shape the content and system behind it." />
      </main>
      <SiteFooter />
    </>
  );
}
