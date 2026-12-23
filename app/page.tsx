import Link from "next/link";
import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import { GALLERY_2026, meta } from "@/lib/site";

export const metadata = meta("MSU Black Alumni | Celebrating Black Accomplishment", "/", "Join the vibrant community of Mississippi State Black Alumni for activities, career mixers, events & networking opportunities. Stay connected & impactful.");
const d = (n: number) => ({ "--d": `${n * 80}ms` }) as CSSProperties;

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <img className="hero-img" src="/media/site/hero-2024.webp" alt="A DJ plays to the crowd at Mississippi State University Black Alumni Weekend" width={1920} height={1080} fetchPriority="high" />
        <img className="badge" src="/media/site/badge-2024.webp" alt="2024" width={400} height={518} />
        <Link className="hero-link" href="/msu-black-alumni" aria-label="2024 Black Alumni Weekend photos" />
      </section>

      <section className="wash">
        <h1 className="sr">MSU Black Alumni</h1>
        <div className="buttons">
          <a className="btn b26 rv" href={GALLERY_2026}>2026 BAW PHOTOS</a>
          <Link className="btn b24 rv" style={d(1)} href="/msu-black-alumni">2024 BAW PHOTOS</Link>
          <Link className="btn b22 rv" style={d(2)} href="/msu-baw-2022">2022 BAW PHOTOS</Link>
        </div>
        <h2 className="welcome rv rv-words">{["Welcome", "Home,", "Bulldogs!"].map((w, i) => <span key={w}><span style={d(i)}>{w}</span>{i < 2 && " "}</span>)}</h2>
        <p className="lead rv">As Black Alumni of Mississippi State University, we stand united in our shared experiences, accomplishments, and commitment to making a lasting impact. Our time at Mississippi State has shaped us into resilient leaders, trailblazers, and change-makers. We are proud of our heritage, our achievements, and the contributions we have made to our alma mater and beyond.</p>
        <div className="campus rv rv-open"><img src="/media/site/campus.webp" alt="Aerial view of the Mississippi State campus with the Black Alumni Weekend logo" width={1920} height={879} loading="lazy" /></div>
        <h2 className="expect rv rv-track">WHAT TO EXPECT</h2>
        <p className="intro rv">During Black Alumni Weekend, you can look forward to a variety of engaging activities and events designed to foster community, increase alumni involvement, and raise scholarships to support MSU students.</p>
        <p className="few rv">Here are just a few highlights:</p>
        <div className="highlights">
          <p className="rv"><b>Career Mixer:</b> Connect with fellow alumni and industry professionals in a relaxed and supportive environment. Expand your professional network and explore potential career opportunities.</p>
          <p className="rv"><b>Social Events:</b> Enjoy social gatherings, receptions, and parties where you can reconnect with old friends, make new connections, and reminisce about your time at Mississippi State University.</p>
          <p className="rv"><b>Alumni Recognition:</b> Celebrate the accomplishments of our outstanding alumni. We will honor individuals who have made significant contributions to their fields and communities.</p>
        </div>
      </section>

      <section className="connect" id="stay-connected">
        <h2 className="rv">STAY CONNECTED</h2>
        <p className="connect-text rv" style={d(1)}>Staying connected to the Black alumni community provides networking opportunities, support systems, advocacy platforms, educational and professional development, and the chance to make a positive impact on future generations.</p>
        <div className="form-wrap rv" style={d(2)}><ContactForm /></div>
      </section>

      <section className="banner banner-home">
        <img className="banner-img" src="/media/site/banner-2022.webp" alt="An alumnus in a Bulldogs hoodie points to a photo in a Black history display" width={1920} height={1080} loading="lazy" />
        <img className="badge rv" src="/media/site/badge-2022.webp" alt="2022" width={800} height={1036} loading="lazy" />
        <img className="banner-logo rv" style={d(1)} src="/media/site/logo-burgundy.webp" alt="Mississippi State University Black Alumni Weekend" width={1200} height={800} loading="lazy" />
        <Link className="banner-link" href="/msu-baw-2022" aria-label="2022 Black Alumni Weekend photos" />
      </section>
    </>
  );
}
