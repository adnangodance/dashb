import { useRef } from "react";
import anastrozole from "../../assets/landing-reference/anastrozole-mg.png";
import estradiol from "../../assets/landing-reference/estradiol-mg.png";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b-mg.png";
import triMix from "../../assets/landing-reference/tri-mix-503b-mg.png";
import { VialBurst, useCurrentDesign } from "./VialBurst";
import "./InjectionFeatures.css";

export function InjectionFeatures() {
  // On the Current design every vial is the 3D one that bursts into its card (VialBurst), each with
  // its own contents, and the 503B vials swap places: the Tri-Mix vial stands at the
  // back, the Testosterone Cypionate vial in front.
  const practiceRef = useRef<HTMLElement>(null);
  const current = useCurrentDesign(practiceRef);
  return (
    <section className="injection-features" aria-label="Explore 503A and 503B products">
      <div className="injection-feature-grid">
        <article className="injection-feature-card injection-feature-catalog" aria-labelledby="injection-503a-title">
          <span className="injection-feature-category">503A</span>
          <h3 id="injection-503a-title">Personalized prescriptions<span>for individual patients</span></h3>
          <p className="injection-feature-description">Compounded medications tailored to each patient’s prescription.</p>
          <div className="injection-feature-vials">
            {current
              ? <VialBurst className="injection-feature-vial injection-feature-vial-back" vial="anastrozole" />
              : <img className="injection-feature-vial injection-feature-vial-back" src={anastrozole} alt="Anastrozole vial" loading="lazy" decoding="async" width="480" height="640" />}
            {current
              ? <VialBurst className="injection-feature-vial injection-feature-vial-front" vial="estradiol" />
              : <img className="injection-feature-vial injection-feature-vial-front" src={estradiol} alt="Estradiol vial" loading="lazy" decoding="async" width="960" height="1280" />}
          </div>
        </article>
        <article ref={practiceRef} className="injection-feature-card injection-feature-practice" aria-labelledby="injection-503b-title">
          <span className="injection-feature-category">503B</span>
          <h3 id="injection-503b-title">Office-use products<span>for your practice</span></h3>
          <p className="injection-feature-description">Source medications for in-office care through our pharmacy network.</p>
          <div className="injection-feature-vials injection-feature-practice-vials">
            {current
              ? <VialBurst className="injection-feature-vial injection-feature-vial-back" vial="tri-mix" />
              : <img className="injection-feature-vial injection-feature-vial-back" src={testosteroneCypionate} alt="Testosterone Cypionate vial" loading="lazy" decoding="async" width="1084" height="1429" />}
          </div>
          <div className="injection-card-model injection-practice-vial-main">
            {current ? <VialBurst className="injection-practice-vial-image" vial="testosterone-cypionate" /> : <img className="injection-practice-vial-image" src={triMix} alt="Tri-Mix vial" loading="lazy" decoding="async" width="423" height="581" />}
          </div>
        </article>
      </div>
    </section>
  );
}
