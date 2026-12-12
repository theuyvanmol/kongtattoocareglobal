import Link from 'next/link'

export default function Footer() {
  return (
    <div className="zs zs-foot">
      <footer className="footer">
        <Link href="/" aria-label="KONG Tattoo Care UK, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/logo.webp" alt="KONG Tattoo Care UK" width={90} height={43} loading="lazy" />
        </Link>
        <div className="footlinks">
          <Link href="/shop">Catalogue</Link>
          <Link href="/best-sellers">Best Sellers</Link>
          <Link href="/artist-favourites">Artist Favourites</Link>
          <Link href="/care-by-stage">Care by Stage</Link>
          <Link href="/caught-on-camera">Caught on Camera</Link>
          <Link href="/archive">Archive</Link>
          <Link href="/bundle">Bundle</Link>
          <Link href="/about">About</Link>
          <Link href="/artists">KONG Artists</Link>
          <Link href="/admin-login" rel="nofollow">Team login</Link>
          <Link href="/blog">Journal</Link>
          <Link href="/kong-kingdom">Kingdom</Link>
          <Link href="/account">Account</Link>
          <a href="mailto:care@kongtattoocare.com">Contact</a>
          <a href="https://instagram.com/kongtattoocare" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://tiktok.com/@kongtattoocare" target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>
        <small>© 2026 KONG Tattoo Care UK</small>
      </footer>
    </div>
  )
}
