import Socials from "./Socials";
export default function Footer() {
  return (
    <footer className="footer">
      <img className="bulldog rv" src="/media/site/bulldog.svg" alt="Mississippi State Bulldog" width={1013} height={936} loading="lazy" />
      <img className="footer-logo rv" style={{ "--d": "90ms" } as React.CSSProperties} src="/media/site/logo-white.webp" alt="Mississippi State University Black Alumni Weekend" width={1200} height={800} loading="lazy" />
      <p className="copyright rv" style={{ "--d": "180ms" } as React.CSSProperties}>© Copyright 2024 <b>|</b> All Rights Reserved</p>
      <Socials size={20} className="discs" />
    </footer>
  );
}
