import media from "@/lib/media.json";
import Viewer from "./Viewer";

type Photo = { n: string; e: string; w: number; h: number; p: string };
export type Year = "2022" | "2024";

export function Recap({ year }: { year: Year }) {
  return (
    <section className={`recap recap-${year}`} aria-label={`${year} recap video`}>
      <video className="rv rv-fade" src={`/media/${year}/recap.mp4`} poster={`/media/${year}/recap-poster.jpg`} controls loop autoPlay muted playsInline preload="metadata" />
    </section>
  );
}

export default function Gallery({ year }: { year: Year }) {
  const photos = media.photos[year] as Photo[];
  const groups: Photo[][] = [];
  for (let i = 0; i < photos.length; i += 8) groups.push(photos.slice(i, i + 8));
  return (
    <Viewer label={`Black Alumni Weekend ${year} photos`}>
      {groups.map((g, gi) => (
        <div className={g.length < 6 ? "g g-half" : "g"} key={gi}>
          {g.map((p, k) => (
            <a key={p.n} className="t rv" href={`/media/${year}/${p.n}.${p.e}`} aria-label={`Photo ${gi * 8 + k + 1} of ${photos.length}`}>
              <img src={`/media/${year}/${p.n}-t.webp`} alt="" loading="lazy" decoding="async" style={p.p === "50% 50%" ? undefined : { objectPosition: p.p }} />
            </a>
          ))}
        </div>
      ))}
    </Viewer>
  );
}
