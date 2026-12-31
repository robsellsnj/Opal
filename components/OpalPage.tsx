import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { InquiryForm } from "@/components/InquiryForm";
import { Photo } from "@/components/Photo";
import { VRBO_URL } from "@/lib/site";

const amenities = [
  "3 bedrooms",
  "2.5 baths",
  "Sleeps 6",
  "Private fenced pool",
  "Rooftop terrace",
  "Free WiFi",
  "Air conditioning",
  "Washer and dryer",
  "BBQ grill",
  "Beach chairs, towels, cooler",
];

const highlights = [
  ["Rooftop ocean view", "Sunrise, sunset, and the coastline from your own terrace"],
  ["Private pool", "Fenced in-ground pool, just for your group"],
  ["Walk to the beach", "About 4 minutes to the Ritz-Carlton and Marriott beaches"],
  ["10.0 / 10", "31 reviews · Top 1% of homes"],
];

const nearby = [
  ["Ritz-Carlton and Marriott beaches", "About a 4-minute walk"],
  ["Agrigento", "About 1 minute"],
  ["Aruba Racquet Club", "About a 4-minute walk"],
  ["Palm Beach", "About a 3-minute drive"],
  ["Stellaris Casino", "About a 3-minute drive"],
  ["Queen Beatrix International Airport", "About a 15-minute drive"],
];

const reviews = [
  ["The property was amazing. It felt like we were home once we arrived.", "Christopher E. · August 2026"],
  ["House had everything we needed. Five minute walk to the beach with a beautiful pool to come home to at night.", "Kathy J. · April 2026"],
  ["The pool, and outdoor area with the roof top deck were fantastic!", "Christine K. · July 2026"],
  ["We loved the outdoor space and pool area. Even though it’s not directly on the beach, it was very walkable to the beach area.", "Marsha O. · March 2026"],
];

const rates = [
  ["Low season", "About $350–$450", "Typical 2027 nightly range outside the holidays"],
  ["Holidays", "Up to $650–$900", "Peak holiday nights in 2027"],
  ["Weekends", "Friday and Saturday +10%", "Applied to open Friday and Saturday nights"],
];

const direct = [
  ["No platform fees", "Booking here avoids the guest fees charged by booking platforms. The listing says its prices include all fees."],
  ["Best-rate guarantee", "When you inquire directly, we confirm the rate available for your dates. If you have seen another rate for the same stay, mention it and we will review it with your quote."],
  ["Returning-guest perks", "Guests who have stayed before can ask about a returning-guest thank-you, such as a returning-guest rate, when one is available."],
];

const faqs = [
  ["Check-in and check-out", "Check-in is at 4:00 PM. Check-out is at 11:00 AM."],
  ["Parking", "A 2-car driveway, plus street parking."],
  ["House rules", "No smoking, no pets, and no parties. Maximum 6 guests."],
  ["Beach gear", "Beach chairs, beach towels, and a cooler are provided."],
  ["Minimum stay", "Stays booked on VRBO have a 4-night minimum. The minimum for a direct stay is confirmed when you inquire."],
  ["Fees", "The listing says prices include all fees, with no hidden fees. Any taxes or charges that apply to a direct stay are confirmed with your quote."],
];

export function OpalPage() {
  return (
    <div className="page">
      <a className="skip" href="#home">
        Skip to the home
      </a>
      <Header />

      <section id="top" className="hero">
        <div className="hero-photo">
          <Photo
            name="hero"
            alt="Peach villa with an arched entry, palms, and a blue sky"
            sizes="100vw"
            priority
          />
        </div>
        <div className="wrap hero-copy">
          <p className="hero-kicker">Noord, Aruba · Private villa</p>
          <h1>Rooftop ocean views, a private pool, and the beach a short walk away</h1>
          <p className="hero-lead">
            Wake up to ocean views from your own rooftop terrace, then walk about 4 minutes to the Ritz-Carlton and
            Marriott beaches.
          </p>
          <div className="hero-actions">
            <a className="btn btn-light" href="#inquire">
              Check availability
            </a>
            <a className="btn btn-ghost" href={VRBO_URL} target="_blank" rel="noopener noreferrer">
              Book on VRBO
            </a>
            <p className="hero-meta">From $350/night · 3 bedrooms · sleeps 6</p>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="wrap highlight-grid">
          {highlights.map(([title, detail]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="home" className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The home</p>
            <h2>A 3-bedroom villa for up to 6 guests</h2>
            <p>
              This 3-bedroom villa sleeps 6, with a private fenced pool, and sits at the end of a quiet cul-de-sac in
              Noord. It has 2 full bathrooms and a half bath.
            </p>
            <p>
              The master suite has its own bathroom, an oversized walk-in spa shower, and sliding doors to the outside.
              The open living room has a 20 ft cathedral ceiling in wood and a palm-leaf fan.
            </p>
            <div className="amenity-grid">
              {amenities.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </div>
          <div className="media-frame">
            <Photo
              name="living-wide"
              alt="Living and dining room with tropical curtains and a wood cathedral ceiling"
              sizes="(max-width: 800px) 100vw, 520px"
            />
          </div>
        </div>
      </section>

      <section id="gallery" className="section section-tight-top">
        <div className="wrap">
          <p className="eyebrow">Gallery</p>
          <h2>Inside Opal</h2>
          <p className="lede">The house, the living spaces under the cathedral ceiling, the kitchen, and the bedrooms.</p>
          <Gallery />
        </div>
      </section>

      <section id="location" className="section section-white">
        <div className="wrap split">
          <div className="media-frame">
            <Photo name="path" alt="Front path and arched entry of the villa, framed by palms" sizes="(max-width: 800px) 100vw, 520px" />
          </div>
          <div>
            <p className="eyebrow">Location</p>
            <h2>Quiet cul-de-sac, close to the beaches</h2>
            <p>
              Opal sits at the end of a quiet cul-de-sac in Noord, near Palm Beach and Eagle Beach. Walking times are
              from the listing and have not been re-measured.
            </p>
            <div className="nearby">
              {nearby.map(([place, dist]) => (
                <div key={place}>
                  <span>{place}</span>
                  <span>{dist}</span>
                </div>
              ))}
            </div>
            <p className="note">The property also looks out toward the Salina. Nearby dining, nightlife, and shopping are close by.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Guest reviews</p>
          <h2>Rated 10.0 out of 10</h2>
          <p>From 31 reviews. Top 1% of homes.</p>
          <div className="review-grid">
            {reviews.map(([quote, who]) => (
              <blockquote key={who}>
                <div className="stars" aria-hidden="true">
                  ★★★★★
                </div>
                <p>“{quote}”</p>
                <footer>{who} · 10/10</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="rates" className="section section-ocean">
        <div className="wrap">
          <p className="eyebrow eyebrow-gold">Rates</p>
          <h2>From $350/night</h2>
          <p className="lede">
            2027 nightly rates from the owner calendar. Low season is about $350–$450. Holidays go up to $650–$900.
            Friday and Saturday nights are priced 10% higher. Exact dates and totals are confirmed when you inquire.
          </p>
          <div className="rate-grid">
            {rates.map(([title, price, detail]) => (
              <div key={title}>
                <p className="rate-label">{title}</p>
                <p className="rate-price">{price}</p>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Book direct</p>
          <h2>Book direct and save</h2>
          <div className="card-grid">
            {direct.map(([title, detail]) => (
              <div className="info-card" key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section section-white">
        <div className="wrap">
          <p className="eyebrow">FAQ</p>
          <h2>Good to know before you arrive</h2>
          <div className="faq-grid">
            {faqs.map(([question, answer]) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquire" className="section section-inquire">
        <div className="wrap split inquire-split">
          <div>
            <p className="eyebrow">Inquire</p>
            <h2>Check availability</h2>
            <p>
              Tell us your dates and how many guests are coming. The form opens an email to the owner with your details
              filled in. This site does not take payment.
            </p>
            <p className="note">Hosted by Barbara, who speaks English and Polish.</p>
            <a className="btn btn-secondary" href={VRBO_URL} target="_blank" rel="noopener noreferrer">
              Book on VRBO
            </a>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <p className="footer-brand">Aruba Rentals — Opal</p>
            <p>Noord, Aruba · 3 bedrooms · sleeps 6</p>
          </div>
          <a href={VRBO_URL} target="_blank" rel="noopener noreferrer">
            View on VRBO
          </a>
        </div>
      </footer>
    </div>
  );
}
