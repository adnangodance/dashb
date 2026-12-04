import { HeroDashboard } from "./HeroDashboard";
import { InjectionFeatures } from "./InjectionFeatures";
import { partnerCount } from "./LandingInteractions";
import { StripeRibbon } from "./StripeRibbon";

// Version 1 hero: a two-tone headline beside the silk ribbon, then a product shot of the dashboard.
export function StripeHero() {
  return <section className="sp-hero" aria-labelledby="injection-title">
    <div className="sp-hero-top">
      <StripeRibbon className="sp-ribbon" />
      <div className="sp-hero-copy">
        <p className="sp-eyebrow">5,000+ formulations from {partnerCount} licensed partner pharmacies</p>
        <h1 id="injection-title">
          <span className="sp-ink">Your compounding network, all in one platform.</span>{" "}
          Order 503A and 503B medications from licensed pharmacies with one catalog, one checkout and one dashboard.
        </h1>
        <div className="sp-actions">
          <a className="sp-button" href="?view=register">Get started</a>
          <a className="sp-button sp-button-quiet" href="?view=sales-catalog">Explore the catalog</a>
        </div>
      </div>
    </div>
    <HeroDashboard />
  </section>;
}

// The 503A / 503B cards, given their own section under the partner logos as a two-card bento.
export function StripeProducts() {
  return <section className="sp-products" aria-labelledby="sp-products-title">
    <h2 id="sp-products-title" className="sp-heading">
      <span className="sp-ink">Two ways to source.</span>{" "}
      Patient-specific prescriptions and office-use stock, from the same pharmacy network.
    </h2>
    <InjectionFeatures />
  </section>;
}
