import Gallery, { Recap } from "@/components/Gallery";
import { meta } from "@/lib/site";

export const metadata = meta("MSU BAW 2022 | Mississippi State Black Alumni", "/msu-baw-2022", "Discover MSU BAW 2022. See the experience with Mississippi State Black Alumni, a collective of Black alumni supporting Mississippi State University.");

export default function Page() {
  return (
    <>
      <section className="banner banner-2022 offset">
        <h1 className="sr">MSU Black Alumni Weekend 2022</h1>
        <img className="banner-img still" src="/media/site/banner-2022.webp" alt="An alumnus in a Bulldogs hoodie points to a photo in a Black history display" width={1920} height={1080} fetchPriority="high" />
        <img className="badge" src="/media/site/badge-2022.webp" alt="2022" width={800} height={1036} />
        <img className="banner-logo" src="/media/site/logo-burgundy.webp" alt="Mississippi State University Black Alumni Weekend" width={1200} height={800} />
      </section>
      <Recap year="2022" />
      <Gallery year="2022" />
    </>
  );
}
