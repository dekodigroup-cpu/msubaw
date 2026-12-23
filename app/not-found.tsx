import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <section className="lost offset">
      <img src="/media/site/logo-white.webp" alt="Mississippi State University Black Alumni Weekend" width={1200} height={800} />
      <h1>You&rsquo;ve found our 404 Page!</h1>
      <p>What you are looking for has either been deleted or moved to another page.</p>
      <Link className="btn btn-light" href="/">Return to Homepage</Link>
    </section>
  );
}
