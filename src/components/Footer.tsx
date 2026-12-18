import Link from 'next/link'
import NewsletterForm from './NewsletterForm'

const IG = 'https://www.instagram.com/kongtattoocare_uk/'
const TT = 'https://www.tiktok.com/@kongtattoocareuk'

export default function Footer() {
  return (
    <div className="zs zs-foot">
      <footer className="footer2">
        <section className="nl" aria-labelledby="nl-h">
          <div>
            <p className="eyebrow">The KONG list</p>
            <h2 id="nl-h">Aftercare tips and first access to offers</h2>
            <p className="nl-sub">Join the list. No spam, unsubscribe any time.</p>
          </div>
          <NewsletterForm />
        </section>
        <div className="f-grid">
          <div className="f-brand">
            <Link href="/" aria-label="KONG Tattoo Care UK, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/logo.webp" alt="KONG Tattoo Care UK" width={110} height={52} loading="lazy" />
            </Link>
            <p>Tattoo aftercare made with artists, shipped across the UK. Free delivery over £50.</p>
            <div className="f-social">
              <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="KONG on Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href={TT} target="_blank" rel="noopener noreferrer" aria-label="KONG on TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.1c-1.5 0-2.8-.4-4-1.200v6.100c0 3.300-2.500 5.900-5.800 5.900A5.800 5.800 0 0 1 5 14.900c0-3.400 2.900-6.100 6.300-5.800v3.200c-1.700-.4-3 .9-3 2.400 0 1.400 1.100 2.500 2.500 2.500s2.600-1 2.600-2.600V3h3.200Z" /></svg>
              </a>
            </div>
          </div>
          <nav aria-label="Shop"><h3>Shop</h3>
            <Link href="/shop">All products</Link>
            <Link href="/best-sellers">Best sellers</Link>
            <Link href="/artist-favourites">Artist favourites</Link>
            <Link href="/care-by-stage">Care by stage</Link>
            <Link href="/bundle">Full bundle</Link>
          </nav>
          <nav aria-label="Explore"><h3>Explore</h3>
            <Link href="/caught-on-camera">Caught on camera</Link>
            <Link href="/archive">KONG archive</Link>
            <Link href="/artists">KONG artists</Link>
            <Link href="/guides">UK tattoo guides</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/tools/tattoo-cost-calculator">Tattoo cost calculator</Link>
            <Link href="/tools/tattoo-healing-tracker">Healing tracker</Link>
            <Link href="/tattoo-studios/newcastle">Studios by city</Link>
            <Link href="/about">About</Link>
          </nav>
          <nav aria-label="Account"><h3>Account</h3>
            <Link href="/login">Sign in</Link>
            <Link href="/login?mode=signup">Create account</Link>
            <Link href="/account">My account</Link>
            <Link href="/kong-kingdom">Kingdom</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className="f-base">
          <small>© 2026 KONG Tattoo Care UK</small>
          <nav aria-label="Policies" className="f-policies">
            <Link href="/shipping-policy">Delivery</Link>
            <Link href="/returns-policy">Returns</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
          </nav>
          <Link href="/admin-login" rel="nofollow">Team login</Link>
        </div>
      </footer>
    </div>
  )
}
