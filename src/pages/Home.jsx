import React from 'react';
import NavToggle, { closeNav } from '../components/NavToggle.jsx';
import { A, css, useDC } from '../dc/runtime.jsx';
import Logic from './Home.logic.js';
import styles from './Home.css?raw';

export default function Home(props) {
  const v = useDC(Logic, props);
  return (
    <>
      <style>{styles}</style>
      <div className="hm">
        <header style={css("position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:14px 5%;background:rgba(250,246,239,.88);backdrop-filter:blur(10px)")}><A href="#top" className="lgo" aria-label="Luxe Gatherings home"></A><NavToggle /><nav className="mnav" onClick={closeNav} style={css("display:flex;gap:34px;flex-wrap:wrap;font-size:15px")}><A href="LiveEngraving.dc.html">{"The Experience"}</A><A href="Champagne.dc.html">{"Champagne Cart"}</A><A href="Shop.dc.html">{"Shop"}</A></nav><div className="hdr-actions" style={css("display:flex;gap:10px;flex-wrap:wrap")}><A href={v.acctHref} className="pill tip" data-tip="Sign in or view your account" aria-label="Sign in or view your account" style={css("border:1px solid #915F6D;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg><span>{v.acctLabel}</span></A><A href="LiveEngraving.dc.html#book" className="pill tip hdr-cta" data-tip="Inquire About Your Event" aria-label="Inquire About Your Event" style={css("background:#915F6D;color:#faf6ef;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span>{"Inquire"}</span></A></div></header>
        <section id="top" className="hero">
          <img className="hero-img" src="/assets/photos/booth.jpg" alt="Luxe Gatherings engraving table" />
          <div className="hero-shade"></div>
          <div className="hero-copy">
            
            <h1 className="hd eng" aria-label="Engraved in the moment, made just for you">{[["Engraved in the","0.5s"],["moment, made","2.4s"],["just for you","4.3s"]].map((l,i)=>(<span key={i} className="ln" aria-hidden="true" style={{'--d':l[1]}}><i data-t={l[0]}>{l[0]}</i></span>))}</h1>
            <div className="btns"><A href="LiveEngraving.dc.html" className="pill pri">{"Discover the Experience"}</A><A href="Shop.dc.html" className="pill ghl">{"Shop the Collection"}</A></div>
          </div>
          <span className="cue" aria-hidden="true"></span>
        </section>

        <section className="sec split exp">
          <span className="ghost" aria-hidden="true">{"Engrave"}</span>
          <div className="stack"><div className="ph mainph"><video data-lv src="/assets/video/event-reel.mp4" poster="/assets/video/event-reel.jpg" muted loop playsInline preload="none" aria-label="Live engraving at an event"></video></div><div className="ph insetph"><img src="/assets/photos/laser-inside.jpg" alt="Laser engraving up close" loading="lazy" /></div></div>
          <div className="tx">
            <p className="lab">{"The Experience"}</p>
            <h2 className="hd">{"The Live Engraving Experience"}</h2>
            <p className="body">{"We bring a laser to your event. Guests choose a piece and watch their name engraved on the spot."}</p>
            <A href="LiveEngraving.dc.html" className="pill pri">{"Discover the Experience"}</A>
          </div>
        </section>

        <section className="sec cream2">
          <div className="head"><p className="lab">{"Services"}</p><h2 className="hd">{"What We Offer"}</h2></div>
          <div className="two off">
            <A href="LiveEngraving.dc.html" className="offer"><div className="ph sq"><span className="chip">{"01"}</span><img src="/assets/photos/laser-jose-bracelet.jpg" alt="Engraved bracelet" loading="lazy" /></div><h3>{"Live Engraving"}</h3><p>{"Personalized jewelry and leather, engraved while you watch."}</p><span className="lnk">{"Learn More"}</span></A>
            <A href="Champagne.dc.html" className="offer"><div className="ph sq"><span className="chip">{"02"}</span><img src="/assets/photos/cart-pink.jpg" alt="Champagne cart" loading="lazy" /></div><h3>{"Champagne Cart"}</h3><p>{"A styled cart for toasts, mimosas and bubbles."}</p><span className="lnk">{"Learn More"}</span></A>
          </div>
        </section>

        <section className="sec dark laserband">
          <p className="lab lab-lt">{"Watch It Engraved"}</p>
          <h2 className="hd">{"Every Letter, Burned In by Light"}</h2>
          <span className="rule" aria-hidden="true"></span>
          <div className="plate" aria-label="Laser engraving a name onto a gold plate">
            <span className="plate-txt">{"Olivia"}</span>
            <span className="beam"></span>
          </div>
        </section>

        <section className="sec motion">
          <div className="head"><p className="lab">{"Behind the Table"}</p><h2 className="hd">{"Watch It in Motion"}</h2></div>
          <div className="three">
            <figure><video data-lv src="/assets/video/bone-tag.mp4" poster="/assets/video/bone-tag.jpg" muted loop playsInline preload="none" aria-label="Engraving a bone tag"></video></figure>
            <figure><video data-lv src="/assets/video/customers.mp4" poster="/assets/video/customers.jpg" muted loop playsInline preload="none" aria-label="Guests at the table"></video></figure>
            <figure><video data-lv src="/assets/video/rings.mp4" poster="/assets/video/rings.jpg" muted loop playsInline preload="none" aria-label="Personalized adjustable rings"></video></figure>
            <figure><video data-lv src="/assets/video/dog-tag.mp4" poster="/assets/video/dog-tag.jpg" muted loop playsInline preload="none" aria-label="A finished dog tag"></video></figure>
          </div>
        </section>

        <section className="sec dark why">
          <p className="lab lab-lt">{"Why Luxe Gatherings"}</p>
          <h2 className="hd">{"Guests leave with a keepsake made just for them"}</h2>
        </section>

        <section className="sec split rev">
          <div className="tx">
            <p className="lab">{"Occasions"}</p>
            <h2 className="hd">{"Made for Your Gatherings"}</h2>
            <ul className="occ"><li>{"Birthday Parties"}</li><li>{"Corporate Events"}</li><li>{"Baby Showers"}</li><li>{"Bridal Showers"}</li></ul>
          </div>
          <div className="ph"><img src="/assets/photos/cart-group-wide.jpg" alt="Guests gathered at the champagne cart" loading="lazy" /></div>
        </section>

        <section id="collection" className="sec cream2">
          <div className="head"><p className="lab">{"The Shop"}</p><h2 className="hd">{"The Engraved Collection"}</h2>
            <div className="tog" role="group" aria-label="Metal">{(v.metals || []).map((m, i) => (<button key={i} type="button" onClick={m.pick} className={m.on ? 'on' : ''}>{m.label}</button>))}</div>
          </div>
          <div className="two">{(v.picks || []).map((p, i) => (
            <A key={i} href="Shop.dc.html#studio" onClick={p.go} className="offer prod">
              <div className="ph sq white" onClick={v.flipMetal}><div className="pv" style={css(`container-type:inline-size;position:relative;width:100%;aspect-ratio:${p.ar}`)}><img src={p.url} alt={p.name} style={css("width:100%;height:100%;display:block")} />{p.plate ? (<div style={css(p.plate.box)}><div style={css(p.plate.s1)}>{p.plate.l1}</div></div>) : null}</div></div>
              <h3>{p.name}</h3><p>{p.price}</p><span className="lnk">{"Personalize"}</span>
            </A>))}
          </div>
          <div className="center"><A href="Shop.dc.html" className="pill pri">{"Shop the Collection"}</A></div>
        </section>

        <section className="sec events">
          <div className="head"><p className="lab">{"Real Events"}</p><h2 className="hd">{"Moments From the Table"}</h2></div>
          <div className="mosaic"><figure className="mz host"><img src="/assets/photos/host-wave.jpg" alt="Your host at the table" loading="lazy" /><figcaption className="chip2">{"Your host at the table"}</figcaption></figure><figure className="mz cart"><img src="/assets/photos/cart-group-wide.jpg" alt="Champagne cart" loading="lazy" /><figcaption className="chip2">{"Champagne cart"}</figcaption></figure><figure className="mz joseph"><img src="/assets/photos/joseph-gold-bracelet.jpg" alt="Engraved while you watch" loading="lazy" /><figcaption className="chip2">{"Engraved while you watch"}</figcaption></figure><figure className="mz tent"><img src="/assets/photos/laser-tent.jpg" alt="Behind the table" loading="lazy" /><figcaption className="chip2">{"Behind the table"}</figcaption></figure><figure className="mz bag"><img src="/assets/photos/gift-bag.jpg" alt="Gift ready" loading="lazy" /><figcaption className="chip2">{"Gift ready"}</figcaption></figure><figure className="mz mora"><img src="/assets/photos/event-mora-bracelet.jpg" alt="Made on the spot" loading="lazy" /><figcaption className="chip2">{"Made on the spot"}</figcaption></figure></div>
        </section>

        <section id="book" className="sec book">
          <h2 className="hd">{"Bring Luxe Gatherings to Your Event"}</h2>
          <div className="center"><A href="LiveEngraving.dc.html#book" className="pill pri">{"Book Now"}</A></div>
        </section>

        <footer className="ft">
          <div><A href="#top" className="lgo cr" aria-label="Luxe Gatherings home"></A></div>
          <div><p className="lab lab-lt">{"Explore"}</p><A href="LiveEngraving.dc.html">{"The Experience"}</A><A href="Champagne.dc.html">{"Champagne Cart"}</A><A href="Shop.dc.html">{"Shop"}</A></div>
          <div><p className="lab lab-lt">{"Reach Us"}</p><A href="mailto:hello@luxegatherings.co">{"Email"}</A><A href="https://instagram.com/_luxegatherings">{"Instagram"}</A><A href="Shipping.dc.html">{"Shipping & Returns"}</A></div>
        </footer>
      </div>
    </>
  );
}
