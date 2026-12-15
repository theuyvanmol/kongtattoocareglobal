'use client'
import { useState, useEffect, ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'

const NAV: [string, string, string?][] = [
  ['/admin', 'Dashboard'],
  ['---', 'SALES'],
  ['/admin/shipping', 'Orders & Shipping'],
  ['/admin/payments', 'Payments'],
  ['/admin/customers', 'Customers'],
  ['/admin/stripe-discounts', 'Stripe Discounts'],
  ['/admin/catalog', 'Products'],
  ['---', 'TEAM & PARTNERS'],
  ['/admin/artists', 'KONG Artists & Stock'],
  ['/admin/studios', 'Studios & Stock'],
  ['/admin/studio-finder', 'Studio Finder'],
  ['---', 'CONTENT'],
  ['/admin/blogs', 'Blog Posts'],
  ['/admin/pages', 'Website Pages'],
  ['/admin/promotions', 'Promotions & Events'],
  ['---', 'COMMS'],
  ['/admin/enquiries', 'Enquiries'],
  ['/admin/email', 'Email Campaigns'],
  ['---', 'SYSTEM'],
  ['/admin/settings', 'Settings'],
]

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [authed, setAuthed] = useState<boolean | null>(null)

  // Access is enforced on the server by middleware; this only marks the shell as ready.
  useEffect(() => { setAuthed(true) }, [])

  // Count-up for dashboard numbers (cosmetic only; never changes the real value)
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new WeakMap<Element, string>()
    const run = () => {
      document.querySelectorAll('.adm-stat b').forEach(el => {
        const txt = (el.textContent || '').trim()
        if (seen.get(el) === txt) return
        const m = txt.match(/^(£?)([\d,]+(?:\.\d+)?)(.*)$/)
        seen.set(el, txt)
        if (!m) return
        const target = parseFloat(m[2].replace(/,/g, ''))
        if (!isFinite(target) || target === 0) return
        const dec = (m[2].split('.')[1] || '').length
        const t0 = performance.now()
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3)
          const v = (target * e).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec })
          el.textContent = k < 1 ? `${m[1]}${v}${m[3]}` : txt
          seen.set(el, el.textContent || '')
          if (k < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
    }
    const mo = new MutationObserver(() => run())
    mo.observe(document.body, { childList: true, subtree: true, characterData: true })
    run()
    return () => mo.disconnect()
  }, [pathname])

  if (authed === null) return null

  async function handleSignOut() {
    try { await fetch('/api/admin-auth', { method: 'DELETE' }) } catch {}
    router.replace('/admin-login')
  }

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        .adm{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:100vh;background:#0f0f0f;font-family:'DM Sans',Arial,sans-serif}
        .adm-side{background:#111;border-right:1px solid #1e1e1e;padding:0;display:flex;flex-direction:column;position:sticky;top:0;height:100vh}
        .adm-logo{display:flex;align-items:center;gap:10px;padding:22px 20px 18px;border-bottom:1px solid #1e1e1e}
        .adm-logo-icon{width:34px;height:34px;background:#E61E32;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;color:#fff;letter-spacing:-1px;flex-shrink:0;font-family:'Barlow Condensed',Impact,sans-serif}
        .adm-logo-text{font-size:13px;font-weight:700;color:#fff;letter-spacing:.5px;line-height:1.2}
        .adm-logo-sub{font-size:10px;color:#666;letter-spacing:1.4px;text-transform:uppercase}
        .adm-nav{padding:12px 10px;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:1px}
        .adm-nav a{display:block;padding:9px 12px;border-radius:8px;font-size:13px;color:#888;text-decoration:none;transition:background .12s,color .12s;font-weight:400}
        .adm-nav a:hover{background:#1a1a1a;color:#ccc}
        .adm-nav a.active{background:#E61E32;color:#fff;font-weight:600}
        .adm-nav-sep{height:1px;background:#1e1e1e;margin:8px 2px}
        .adm-user{padding:14px 16px;border-top:1px solid #1e1e1e;font-size:12px;color:#555;display:flex;justify-content:space-between;align-items:center}
        .adm-signout{background:none;border:none;color:#555;font-size:11px;cursor:pointer;padding:4px 8px;border-radius:5px;transition:color .12s}
        .adm-signout:hover{color:#ccc}
        .adm-main{padding:32px 40px;min-width:0;background:#0f0f0f}
        @media(min-width:1200px){.adm{grid-template-columns:250px minmax(0,1fr)}.adm-main{zoom:1.12;padding:30px 44px}.adm-side{zoom:1.08}}
        @media(min-width:1700px){.adm-main{zoom:1.25}.adm-side{zoom:1.15}}
        .adm-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid #1e1e1e}
        .adm-head h1{font-size:clamp(22px,2vw,30px);font-weight:700;color:#fff;letter-spacing:-.5px}
        .adm-head small{font-size:12px;color:#555}
        .adm-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:24px}
        .adm-stat{background:#161616;border:1px solid #222;border-radius:12px;padding:16px 18px}
        .adm-stat b{display:block;font-size:28px;font-weight:700;color:#fff;line-height:1.1;margin-bottom:4px}
        .adm-stat span{font-size:11px;color:#555;letter-spacing:.3px}
        .adm-stat.red{border-color:#E61E3240}
        .adm-stat.red b{color:#E61E32}
        .adm-stat.lime{border-color:#C8FF0040}
        .adm-stat.lime b{color:#C8FF00}
        .adm-card{background:#161616;border:1px solid #222;border-radius:12px;padding:20px 22px}
        .adm-card-title{font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:#555;font-weight:500;margin-bottom:14px}
        .adm-table-wrap{overflow-x:auto;background:#161616;border:1px solid #222;border-radius:12px}
        .adm-table{width:100%;border-collapse:collapse;font-size:13px}
        .adm-table th{text-align:left;font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:#555;padding:12px 14px;border-bottom:1px solid #1e1e1e;white-space:nowrap;font-weight:500}
        .adm-table td{padding:11px 14px;border-bottom:1px solid #1a1a1a;color:#ccc;vertical-align:middle}
        .adm-table tr:last-child td{border-bottom:0}
        .adm-table tr:hover td{background:#1a1a1a}
        .adm-badge{display:inline-block;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:600;letter-spacing:.2px}
        .adm-badge.paid,.adm-badge.fulfilled,.adm-badge.active,.adm-badge.live,.adm-badge.published{background:#C8FF0020;color:#C8FF00;border:1px solid #C8FF0040}
        .adm-badge.pending,.adm-badge.unfulfilled,.adm-badge.draft{background:#ff990020;color:#ff9900;border:1px solid #ff990040}
        .adm-badge.refunded,.adm-badge.failed,.adm-badge.archived,.adm-badge.inactive,.adm-badge.ended{background:#E61E3220;color:#E61E32;border:1px solid #E61E3240}
        .adm-badge.succeeded{background:#C8FF0020;color:#C8FF00;border:1px solid #C8FF0040}
        .adm-btn{display:inline-flex;align-items:center;gap:6px;background:#E61E32;color:#fff;border:none;border-radius:8px;padding:9px 16px;font:600 12px 'DM Sans',Arial,sans-serif;cursor:pointer;transition:background .12s;letter-spacing:.3px;text-decoration:none;white-space:nowrap}
        .adm-btn:hover{background:#c41828}
        .adm-btn.ghost{background:transparent;color:#ccc;border:1px solid #333}
        .adm-btn.ghost:hover{background:#1a1a1a}
        .adm-btn.lime{background:#C8FF00;color:#000}
        .adm-btn.lime:hover{background:#b8ef00}
        .adm-btn.small{padding:6px 12px;font-size:11px}
        .adm-btn.danger{background:#c41828}
        .adm-filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;align-items:center}
        .adm-filters input,.adm-filters select{border:1px solid #222;border-radius:8px;background:#161616;padding:8px 12px;font:400 13px 'DM Sans',Arial,sans-serif;color:#ccc;min-width:0;outline:none}
        .adm-filters input:focus,.adm-filters select:focus{border-color:#E61E32;box-shadow:0 0 0 2px #E61E3220}
        .adm-form label{font-size:11px;color:#555;letter-spacing:.5px;text-transform:uppercase;font-weight:500;display:block;margin-bottom:5px}
        .adm-form input,.adm-form select,.adm-form textarea{width:100%;border:1px solid #222;background:#111;border-radius:8px;padding:10px 12px;font:400 13px/1.5 'DM Sans',Arial,sans-serif;color:#ccc;outline:none;transition:border-color .12s}
        .adm-form input:focus,.adm-form select:focus,.adm-form textarea:focus{border-color:#E61E32;box-shadow:0 0 0 2px #E61E3220}
        .adm-form textarea{min-height:120px;resize:vertical}
        .adm-form-row{display:grid;gap:14px;margin-bottom:14px}
        .adm-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:50;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto}
        .adm-modal{background:#161616;border:1px solid #2a2a2a;border-radius:16px;padding:28px;width:min(100%,520px);max-height:90vh;overflow-y:auto}
        .adm-modal.wide{width:min(100%,760px)}
        .adm-modal h2{font-size:18px;font-weight:700;color:#fff;margin-bottom:20px}
        .adm-row{display:flex;gap:10px}
        .adm-grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .adm-empty{text-align:center;padding:48px 20px;color:#444;font-size:13px}
        .adm-loading{text-align:center;padding:48px 20px;color:#444;font-size:13px}
        .adm-error{background:#E61E3215;border:1px solid #E61E3240;border-radius:10px;padding:12px 16px;color:#ff6b6b;font-size:13px;margin-bottom:20px}
        .adm-muted{color:#555;font-size:12px}
        .adm-enq-item{background:#161616;border:1px solid #222;border-radius:12px;padding:18px 20px;margin-bottom:10px}
        .adm-enq-item.unread{border-color:#E61E3240}
        .adm-enq-head{display:flex;gap:12px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
        .adm-enq-msg{color:#ccc;font-size:14px;line-height:1.6;margin-bottom:12px}
        .adm-enq-foot{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:12px;color:#555}
        .adm-enq-foot a{color:#888;text-decoration:none}
        .adm-enq-foot a:hover{color:#ccc}
        .adm-prod-img{width:40px;height:40px;border-radius:6px;object-fit:cover;background:#1a1a1a}
        .adm-tabs{display:flex;gap:2px;margin-bottom:20px;border-bottom:1px solid #1e1e1e;padding-bottom:0}
        .adm-tab{background:none;border:none;padding:8px 14px;font:500 13px 'DM Sans',Arial,sans-serif;color:#666;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;transition:color .12s}
        .adm-tab:hover{color:#aaa}
        .adm-tab.active{color:#fff;border-bottom-color:#E61E32}
        .adm-modal-foot{display:flex;gap:10px;justify-content:flex-end;margin-top:20px;padding-top:16px;border-top:1px solid #222}

        /* ── JARVIS layer: motion + glow (disabled for reduced-motion users) ── */
        .adm{background:#0a0a0c}
        .adm-main{position:relative;background:transparent;overflow:hidden}
        .adm-main::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;background:
          radial-gradient(900px 500px at 85% -10%,rgba(200,255,0,.07),transparent 60%),
          radial-gradient(700px 500px at 0% 110%,rgba(230,30,50,.07),transparent 60%),
          linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/44px 44px,
          linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/44px 44px;
          -webkit-mask-image:radial-gradient(ellipse at 50% 30%,#000 30%,transparent 85%);mask-image:radial-gradient(ellipse at 50% 30%,#000 30%,transparent 85%)}
        .adm-main>*{position:relative;z-index:1}
        .adm-side{background:linear-gradient(180deg,#101012,#0b0b0d);box-shadow:inset -1px 0 0 rgba(200,255,0,.08)}
        .adm-logo-icon{box-shadow:0 0 0 0 rgba(230,30,50,.6);animation:adm-pulse 2.6s ease-out infinite}
        .adm-nav a{position:relative;transition:background .18s,color .18s,transform .18s,padding .18s}
        .adm-nav a:hover{transform:translateX(4px);background:rgba(200,255,0,.06);color:#e8ffa0}
        .adm-nav a.active{background:linear-gradient(90deg,rgba(230,30,50,.95),rgba(230,30,50,.55));box-shadow:0 0 18px rgba(230,30,50,.35)}
        .adm-nav a.active::before{content:"";position:absolute;left:-10px;top:20%;bottom:20%;width:3px;border-radius:3px;background:#C8FF00;box-shadow:0 0 10px #C8FF00}
        .adm-head h1{background:linear-gradient(90deg,#fff 0%,#fff 55%,#C8FF00 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:adm-in .6s both}
        .adm-head{border-bottom-color:rgba(200,255,0,.15);animation:adm-in .5s both}
        .adm-stat,.adm-card,.adm-table-wrap{background:linear-gradient(160deg,rgba(26,26,30,.92),rgba(16,16,19,.92));backdrop-filter:blur(6px);animation:adm-in .55s cubic-bezier(.2,.7,.2,1) both;transition:transform .2s,border-color .2s,box-shadow .2s;position:relative;overflow:hidden}
        .adm-stat:hover,.adm-card:hover{transform:translateY(-3px);border-color:rgba(200,255,0,.45);box-shadow:0 8px 30px rgba(0,0,0,.5),0 0 22px rgba(200,255,0,.12)}
        .adm-stat::after,.adm-card::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.07),transparent);transform:skewX(-20deg);pointer-events:none}
        .adm-stat:hover::after,.adm-card:hover::after{animation:adm-sweep .9s ease}
        .adm-stat b{text-shadow:0 0 18px rgba(255,255,255,.12);font-variant-numeric:tabular-nums}
        .adm-stat.lime b{text-shadow:0 0 20px rgba(200,255,0,.45)}
        .adm-stat.red b{text-shadow:0 0 20px rgba(230,30,50,.5)}
        .adm-stats>*:nth-child(1),.adm-main>*:nth-child(2){animation-delay:.05s}
        .adm-stats>*:nth-child(2),.adm-main>*:nth-child(3){animation-delay:.12s}
        .adm-stats>*:nth-child(3),.adm-main>*:nth-child(4){animation-delay:.19s}
        .adm-stats>*:nth-child(4),.adm-main>*:nth-child(5){animation-delay:.26s}
        .adm-main>*:nth-child(n+6){animation-delay:.32s}
        table tbody tr{transition:background .15s,box-shadow .15s}
        table tbody tr:hover{background:rgba(200,255,0,.05);box-shadow:inset 3px 0 0 #C8FF00}
        .adm-main button,.adm-main a.adm-btn{transition:transform .15s,box-shadow .15s,filter .15s}
        .adm-main button:not(:disabled):hover{transform:translateY(-1px);filter:brightness(1.12)}
        .adm-main button:not(:disabled):active{transform:translateY(0) scale(.98)}
        .adm-main input:focus,.adm-main select:focus,.adm-main textarea:focus{outline:none;border-color:#C8FF00!important;box-shadow:0 0 0 3px rgba(200,255,0,.15),0 0 16px rgba(200,255,0,.15)}
        @keyframes adm-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
        @keyframes adm-sweep{to{left:130%}}
        @keyframes adm-pulse{0%{box-shadow:0 0 0 0 rgba(230,30,50,.55)}70%{box-shadow:0 0 0 14px rgba(230,30,50,0)}100%{box-shadow:0 0 0 0 rgba(230,30,50,0)}}
        @media(prefers-reduced-motion:reduce){.adm::before,.adm *,.adm *::before,.adm *::after{animation:none!important;transition:none!important}}

        /* ── Liquid glass layer: frosted panels, lifted rounded edges, lit rims ── */
        .adm{background:#07070a;--glass:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.03));--rim:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(255,255,255,.04),inset 1px 0 0 rgba(255,255,255,.07),inset -1px 0 0 rgba(255,255,255,.07);--lift:0 18px 40px -12px rgba(0,0,0,.65),0 2px 6px rgba(0,0,0,.35)}
        .adm::before{content:"";position:fixed;inset:-10%;z-index:0;pointer-events:none;background:
          radial-gradient(38vw 38vw at 12% 18%,rgba(230,30,50,.34),transparent 62%),
          radial-gradient(34vw 34vw at 88% 12%,rgba(200,255,0,.20),transparent 62%),
          radial-gradient(40vw 40vw at 70% 95%,rgba(70,110,255,.26),transparent 62%),
          radial-gradient(30vw 30vw at 20% 90%,rgba(160,60,255,.20),transparent 62%);filter:blur(30px);animation:adm-aurora 28s ease-in-out infinite alternate}
        .adm-side,.adm-main{position:relative;z-index:1}
        .adm-main::before{opacity:.55}
        .adm-side{margin:14px 0 14px 14px;height:calc(100vh - 28px);top:14px;border-radius:26px;border:1px solid rgba(255,255,255,.14);background:var(--glass);-webkit-backdrop-filter:blur(28px) saturate(180%);backdrop-filter:blur(28px) saturate(180%);box-shadow:var(--rim),var(--lift);overflow:hidden}
        .adm-logo,.adm-user{border-color:rgba(255,255,255,.08)}
        .adm-logo-icon{border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 6px 16px rgba(230,30,50,.45)}
        .adm-nav a{border-radius:14px}
        .adm-nav a:hover{background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
        .adm-nav a.active{background:linear-gradient(145deg,rgba(255,70,90,.95),rgba(200,20,45,.75));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 20px rgba(230,30,50,.35)}
        .adm-stat,.adm-card,.adm-table-wrap,.adm-enq-item{border-radius:24px!important;border:1px solid rgba(255,255,255,.13)!important;background:var(--glass)!important;-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);box-shadow:var(--rim),var(--lift)}
        .adm-stat:hover,.adm-card:hover{border-color:rgba(255,255,255,.28)!important;box-shadow:var(--rim),0 24px 50px -14px rgba(0,0,0,.7),0 0 30px rgba(200,255,0,.10)}
        .adm-stat.red{box-shadow:var(--rim),var(--lift),0 0 26px rgba(230,30,50,.14)}
        .adm-stat.lime{box-shadow:var(--rim),var(--lift),0 0 26px rgba(200,255,0,.12)}
        .adm-head{border-bottom-color:rgba(255,255,255,.10)}
        .adm-modal{border-radius:28px;border:1px solid rgba(255,255,255,.16);background:linear-gradient(145deg,rgba(40,40,48,.78),rgba(18,18,22,.82));-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);box-shadow:var(--rim),0 40px 90px rgba(0,0,0,.7)}
        .adm-modal-bg{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
        .adm-main div[style*="rgb(17, 17, 17)"],.adm-main div[style*="rgb(14, 14, 14)"]{border-radius:22px!important;border:1px solid rgba(255,255,255,.13)!important;background:var(--glass)!important;-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);box-shadow:var(--rim),var(--lift)}
        .adm-main input,.adm-main select,.adm-main textarea{border-radius:14px!important;border:1px solid rgba(255,255,255,.14)!important;background:rgba(255,255,255,.06)!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06);color:#fff}
        .adm-main input::placeholder,.adm-main textarea::placeholder{color:rgba(255,255,255,.35)}
        .adm-main button,.adm-main a[style*="border"]{border-radius:999px!important}
        .adm-main button[style*="rgb(200, 255, 0)"]{background:linear-gradient(180deg,#e2ff5c,#b6e600)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 8px 20px rgba(200,255,0,.28)}
        .adm-main button[style*="transparent"]{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
        .adm-table-wrap table th{background:rgba(255,255,255,.04)}
        table tbody tr:hover{background:rgba(255,255,255,.06)}
        .adm-main .leaflet-container{border-radius:22px}
        @keyframes adm-aurora{0%{transform:translate3d(-2%,-1%,0) scale(1)}100%{transform:translate3d(3%,2%,0) scale(1.08)}}
        @media(min-width:1200px){.adm-side{height:calc((100vh - 28px)/1.08);top:calc(14px/1.08);margin:calc(14px/1.08) 0 0 calc(14px/1.08)}}
        @media(min-width:1700px){.adm-side{height:calc((100vh - 28px)/1.15);top:calc(14px/1.15);margin:calc(14px/1.15) 0 0 calc(14px/1.15)}}
        @media(max-width:900px){.adm-side{margin:0;height:auto;border-radius:0}}
        @media(max-width:900px){.adm{grid-template-columns:1fr}.adm-side{display:none}.adm-stats{grid-template-columns:repeat(2,1fr)}}
      `}</style>
      <div className="adm">
        <aside className="adm-side">
          <div className="adm-logo">
            <div className="adm-logo-icon">K</div>
            <div>
              <div className="adm-logo-text">KONG</div>
              <div className="adm-logo-sub">Admin</div>
            </div>
          </div>
          <nav className="adm-nav">
            {NAV.map(([href, label], i) => {
              if (href === '---') return <div key={i} style={{ padding: '8px 12px 4px', fontSize: 9, letterSpacing: '1.5px', color: '#444', textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
              const active = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)
              return <a key={href} href={href} className={active ? 'active' : ''}>{label}</a>
            })}
          </nav>
          <div className="adm-user">
            <span>Kong Tattoo Care</span>
            <button className="adm-signout" onClick={handleSignOut}>Sign out</button>
          </div>
        </aside>
        <main className="adm-main">{children}</main>
      </div>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    </>
  )
}
