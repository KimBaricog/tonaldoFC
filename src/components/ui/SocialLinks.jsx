import { useContent } from '../../context/ContentContext'
import { safeUrl, cardName } from '../../lib/social'
import SocialIcon from './SocialIcon'

// Row of small round social icons (used in the footer). Shows only links that have a valid web address.
export default function SocialLinks() {
  const { items } = useContent('social')
  const links = items.map((it) => ({ ...it, href: safeUrl(it.url) })).filter((l) => l.href)
  if (!links.length) return null
  return (
    <div className="soc-links">
      {links.map((l, i) => (
        <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${cardName(l)} (opens in a new tab)`} title={cardName(l)}>
          <SocialIcon platform={l.platform} size={18} />
        </a>
      ))}
    </div>
  )
}
