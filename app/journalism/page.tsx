import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-components";
import { archives, stories, topics, type Story, type Topic } from "./stories";
import styles from "./page.module.css";

const title = "Journalism & Reporting";
const description = "Shawn Porter’s published reporting, interviews and broadcast work on civic life, healthcare, technology and culture.";
const image = "https://www.shawnsporter.com/assets/journalism/healthcare.webp";
export const metadata: Metadata = {
  title, description,
  openGraph: { title: title + " | Shawn Porter", description, url: "https://www.shawnsporter.com/journalism", images: [image] },
  twitter: { card: "summary_large_image", title: title + " | Shawn Porter", description, images: [image] },
};

const views: Record<Topic, string> = {
  reporting: "Overview", civics: "Civics", technology: "Technology", audio: "Audio", culture: "Culture",
};
const sections = Object.keys(views) as Topic[];

function Entry({ story, lead }: { story: Story; lead: boolean }) {
  const { photo, video, title, topicLabel, href } = story;
  return (
    <article className={lead ? styles.lead : styles.entry}>
      <div className={styles.source}>
        <strong>{story.outlet}</strong>
        <span>{story.date}</span>
        <span>{story.role}</span>
      </div>
      <div className={styles.copy}>
        <h3><a href={href} title={topicLabel ? title : undefined}>{topicLabel ?? title}</a></h3>
        <p>{story.description}</p>
        <a href={href} className={styles.action} aria-label={`${story.action ?? "Read article"}: ${topicLabel ?? title}`}>
          {story.action ?? "Read article"} <span aria-hidden="true">↗</span>
        </a>
      </div>
      {photo && (
        <figure>
          <Image src={`/assets/journalism/${photo.file}`} alt={photo.alt} width={photo.width} height={photo.height} unoptimized />
          <figcaption>{photo.credit}</figcaption>
        </figure>
      )}
      {video && (
        <video controls playsInline preload="none" aria-label={title} poster={video.poster} src={href} width={640} height={360}>
          <track kind="captions" src={video.captions} srcLang="en" label="English" />
        </video>
      )}
    </article>
  );
}

export default async function JournalismPage({ searchParams }: { searchParams: Promise<{ focus?: string | string[] }> }) {
  const { focus } = await searchParams;
  const first = sections.find(key => key === focus) ?? "reporting";
  const order = [first, ...sections.filter(key => key !== first)];

  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <header className={styles.masthead}>
          <h1>{title}</h1>
          <p>My journalism spans local government, civil rights, healthcare, technology, and culture. Since 2011, I’ve reported from community meetings and political demonstrations, interviewed public officials, artists, and industry leaders, and produced and hosted broadcasts covering civic and cultural issues.</p>
          <p>My work has appeared in Seattle Weekly, International Examiner, Mukilteo Beacon, CryptoSlate, and other publications.</p>
          <small>University of Washington · Bachelor of Arts in Journalism and Political Science · 2016</small>
        </header>
        <nav className={styles.views} aria-label="Choose which reporting appears first">
          {sections.map(key => (
            <Link key={key} href={key === "reporting" ? "/journalism" : `/journalism?focus=${key}`}
              aria-current={first === key ? "page" : undefined}>{views[key]}</Link>
          ))}
        </nav>
        {order.map(key => (
          <section key={key} className={styles.section} aria-labelledby={key}>
            <h2 id={key}>{topics[key]}</h2>
            {stories[key].map((story, i) => (
              <Entry key={story.href} story={story} lead={i === 0 && Boolean(story.photo || story.video)} />
            ))}
            {key === "civics" && (
              <aside className={styles.note}>
                <strong>Reverse Citizens United · Independent coverage</strong>
                <a href="https://reversecitizensunited.wordpress.com/2015/06/05/seattle-killswitch-documentary-premier/">Seattle premiere of Killswitch: The Battle to Control the Internet ↗</a>
              </aside>
            )}
            {key === "technology" && (
              <aside className={styles.note}>
                <strong>Related professional work</strong>
                Outside my reporting, I use AI tools to build interactive experiences.
                {" "}<Link href="/ai-builder-community">AI Builder &amp; Community →</Link>
              </aside>
            )}
            {key === "audio" && (
              <aside className={styles.note}>
                <strong>HBO Documentary Films · Original campaign footage</strong>
                I filmed Bernie Sanders speaking in Seattle. HBO purchased one of my clips for Alexandra Pelosi’s 2016 documentary about money in presidential politics.
                {" "}<a href="https://tv.apple.com/us/movie/meet-the-donors-does-money-talk/umc.cmc.eyf3nduqx040bdbbxx249g3h">Meet the Donors: Does Money Talk? ↗</a>
              </aside>
            )}
            {key === "audio" && (
              <aside className={styles.note}>
                <strong>The Seattle Globalist · First Days Project</strong>
                I interviewed Rodrigo Lopes about his first impressions of the United States after arriving from Brazil.
                {" "}<a href="https://www.saada.org/explore/community/firstdays/stories/rodrigo-lopes">Rodrigo Lopes’ First Day ↗</a>
              </aside>
            )}
            {key === "culture" && (
              <aside className={styles.note}>
                <strong>Third Planet Studio · Commissioned artist coverage</strong>
                <a href="https://peakd.com/hive-164411/@shawnsporter/promises-unsaid-charting-new-horizons-in-metalcore-or-web3-metal-write-up-for-third-planet-studio">Promises Unsaid: Charting New Horizons in Metalcore ↗</a>
              </aside>
            )}
          </section>
        ))}
        <footer className={styles.archives}>
          <h2>Publication archives</h2>
          {archives.map(({ outlet, href }) => (
            <a className={styles.action} key={href} href={href}>{outlet} <span aria-hidden="true">↗</span></a>
          ))}
        </footer>
      </main>
      <SiteFooter />
    </>
  );
}
