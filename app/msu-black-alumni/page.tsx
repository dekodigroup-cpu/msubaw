import Link from "next/link";
import Gallery, { Recap } from "@/components/Gallery";
import { meta } from "@/lib/site";

export const metadata = meta("MSU Black Alumni Weekend", "/msu-black-alumni", "A celebration of the black experience for graduates of Mississippi State University. Take a look back by viewing 2024 photos.");

export default function Page() {
  return (
    <>
      <section className="hero hero-2024">
        <h1 className="sr">MSU Black Alumni Weekend 2024</h1>
        <img className="hero-img" src="/media/site/hero-2024.webp" alt="A DJ plays to the crowd at Mississippi State University Black Alumni Weekend" width={1920} height={1080} fetchPriority="high" />
        <img className="badge" src="/media/site/badge-2024.webp" alt="2024" width={400} height={518} />
        <Link className="hero-link" href="/msu-baw-2022" aria-label="2022 Black Alumni Weekend photos" />
      </section>
      <Recap year="2024" />
      <Gallery year="2024" />
    </>
  );
}
