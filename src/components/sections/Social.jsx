import SectionHead from "../ui/SectionHead";
import SocialIcon from "../ui/SocialIcon";
import { useContent, useEditor, edit } from "../../context/ContentContext";
import { safeUrl, cardName, cardHandle } from "../../lib/social";
import "./style/social.css";
export default function Social() {
  const c = useContent("social");
  const editing = useEditor(); // in the admin preview, links without an address are shown faded so they can still be clicked and edited
  const links = c.items
    .map((it, i) => ({ ...it, i, href: safeUrl(it.url) }))
    .filter((l) => editing || l.href);
  // no social links yet: hide the whole section

  return (
    <section className="sec" id="social">
      <div className="soc-panel">
        <SectionHead
          kick={c.kick}
          title={c.title}
          text={c.text}
          path="social"
        />
        <div className="soc-grid">
          {links.map((l) => (
            <a
              key={l.i}
              className={`soc-card${l.href ? "" : " empty"}`}
              href={l.href || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${cardName(l)} (opens in a new tab)`}
              {...edit(`social.items.${l.i}.url`)}
            >
              <span className="soc-ic">
                <SocialIcon platform={l.platform} size={24} />
              </span>
              <span className="soc-text">
                <strong>{cardName(l)}</strong>
                <small>{l.href ? cardHandle(l) : "No link yet"}</small>
              </span>
              <span className="soc-go" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
