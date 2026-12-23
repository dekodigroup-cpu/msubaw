import { FACEBOOK, INSTAGRAM } from "@/lib/site";
import { Facebook, Instagram } from "./Icons";
export default function Socials({ size, className }: { size: number; className: string }) {
  return (
    <div className={className}>
      <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook"><Facebook size={size} /></a>
      <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><Instagram size={size} /></a>
    </div>
  );
}
