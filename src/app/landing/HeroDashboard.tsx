import { useLayoutEffect, useRef } from "react";
import {
  CircleCheck, ClipboardList, Ellipsis, FlaskConical, Heart, History, Info, MessageSquare, MoreVertical, Package, PanelLeft, Plus,
  ChevronDown, ChevronsUpDown, Search, ShoppingCart, SlidersHorizontal, Snowflake, UsersRound, BadgeCheck, ArrowUpRight,
} from "lucide-react";
import { landingAsset } from "./assets";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import testosteroneCypionatePropionate from "../../assets/landing-reference/testosterone-cypionate-propionate-503b.png";
import glutathione from "../../assets/landing-reference/Product-image-6.png";
import triMix from "../../assets/landing-reference/Product-image-2.png";
import firstChoice from "../../assets/pharmacies/first-choice.png";
import dca from "../../assets/pharmacies/dca.png";
import optimalBalance from "../../assets/pharmacies/optimal-balance.png";
import thesis from "../../assets/pharmacies/thesis.png";
import rush from "../../assets/pharmacies/rush.png";
import "./HeroDashboard.css";

// A product shot of the ordering dashboard, drawn in HTML to look like the dashboard itself (the
// user asked for that on 2026-12-11): the warm sidebar with New Order, the main menu, support and
// the account, and the Products catalog in its white panel; the phone beside it shows the mobile
// Catalog with its tab bar. It is laid out at a fixed design size and scaled to fit; narrow screens
// show the phone alone. Names, counts and prices are illustrative.

const FULL = { width: 1120, height: 672 };
const PHONE = { width: 290, height: 600 };

type Product = { name: string; strength: string; image: string; partners: string[] };
const products: Product[] = [
  { name: "Testosterone Cypionate", strength: "200mg/mL", image: testosteroneCypionate, partners: [firstChoice, dca] },
  { name: "Glutathione", strength: "200mg/mL", image: glutathione, partners: [optimalBalance, firstChoice, dca] },
  { name: "Tri-Mix", strength: "1mg/mL", image: triMix, partners: [dca, firstChoice, thesis, rush] },
  { name: "Testosterone Cypionate/Propionate", strength: "200mg/mL", image: testosteroneCypionatePropionate, partners: [thesis, firstChoice, dca] },
  { name: "Testosterone Cypionate/Propionate", strength: "100mg/mL", image: testosteroneCypionatePropionate, partners: [rush, dca] },
  { name: "Tri-Mix Forte", strength: "2mg/mL", image: triMix, partners: [firstChoice] },
  { name: "Glutathione Plus", strength: "400mg/mL", image: glutathione, partners: [dca, thesis] },
  { name: "Testosterone Cypionate", strength: "100mg/mL", image: testosteroneCypionate, partners: [rush] },
];
const pharmacies = [["All Pharmacies", 200], ["1st Choice Compounding Pharmacy", 37], ["Optimal Balance Pharmacy", 59], ["DCA Pharmacy", 51], ["Thesis Pharmacy", 53]] as const;

function Card({ product, compact }: { product: Product; compact?: boolean }) {
  return <li className="hd-card">
    <span className="hd-cold"><Snowflake size={compact ? 10 : 11} /></span>
    {compact && <Heart size={14} className="hd-heart" />}
    <img className="hd-vial" src={product.image} alt="" />
    <span className="hd-partners">{product.partners.map((logo, index) => <img key={index} src={logo} alt="" />)}</span>
    <strong>{product.name}</strong>
    <span className="hd-price">$35.88</span>
    <small>{compact ? product.strength : "1 (5mL) Vial"} <i>·</i> Injection</small>
  </li>;
}

function Desktop() {
  return <div className="hd-frame">
    <div className="hd-window">
      <aside className="hd-side">
        <div className="hd-brand"><img src={landingAsset("new_logo.svg")} alt="" /><strong>Scriptlinkrx</strong><PanelLeft size={13} /></div>
        <div className="hd-new"><Plus size={14} /><strong>New Order</strong><kbd>⌘</kbd><kbd>K</kbd></div>
        <p className="hd-label">Main menu</p>
        <ul className="hd-nav">
          <li className="is-active"><FlaskConical size={14} />Catalog<b>503A</b></li>
          <li><Package size={14} />Catalog<b>503B</b></li>
          <li><ClipboardList size={14} />Orders<em>4</em></li>
          <li><History size={14} />Order History</li>
          <li><CircleCheck size={14} />Pending Approvals</li>
          <li><ShoppingCart size={14} />Cart</li>
        </ul>
        <p className="hd-label hd-label-line">Customer support</p>
        <ul className="hd-support">
          <li><span className="hd-face hd-face-a">S</span><div><strong>Shayne <small>917-555-0148</small></strong><small>Head Operator</small></div></li>
          <li><span className="hd-face hd-face-b">Z</span><div><strong>Zee <small>(646) 555-0181</small></strong><small>CEO</small></div></li>
        </ul>
        <div className="hd-account"><div><strong>Northside Clinic <em>2</em></strong><small>Switch account</small></div><ChevronsUpDown size={13} /></div>
        <div className="hd-alert"><strong>EPCS sync required</strong><p>Complete and verify your profile before syncing to DoseSpot.</p><span>Review profile <ArrowUpRight size={11} /></span></div>
        <div className="hd-user"><span className="hd-avatar">C</span><div><strong>Hi, Casey Lee, NP</strong><small><BadgeCheck size={11} />User Verified</small></div><MoreVertical size={14} /></div>
      </aside>

      <section className="hd-main">
        <div className="hd-panel">
          <h4>Products</h4>
          <div className="hd-tools">
            <span className="hd-search"><Search size={13} />Search stock or Orders<kbd>⌘ + F</kbd></span>
            {["Shipping State", "Area of Treatment", "Dosage"].map(label => <span key={label} className="hd-field"><small>{label}</small><span>{label}<ChevronsUpDown size={12} /></span></span>)}
            <span className="hd-field"><span><Info size={12} />Legend<ChevronDown size={12} /></span></span>
          </div>
          <div className="hd-chips">{pharmacies.map(([name, count], index) => <span key={name} className={index === 0 ? "is-on" : undefined}>{name}<em>{count}</em></span>)}</div>
          <h5>Popular Products</h5>
          <ul className="hd-grid">{products.map((product, index) => <Card key={index} product={product} />)}</ul>
        </div>
        <span className="hd-fab"><MessageSquare size={15} /></span>
      </section>
    </div>
  </div>;
}

function Phone() {
  return <div className="hd-phone">
    <div className="hd-screen">
      <div className="hd-status"><time>9:41</time><i className="hd-island" /><span><i /><i /><i /></span></div>
      <h4>Catalog</h4>
      <div className="hd-tools"><span className="hd-search"><Search size={13} />Search products</span><span className="hd-filter"><SlidersHorizontal size={14} /></span></div>
      <div className="hd-chips"><span className="is-on">All Pharmacies<em>200</em></span><span className="hd-all">See All Pharmacies <ChevronDown size={11} /></span></div>
      <h5>Popular Products</h5>
      <ul className="hd-grid">{products.slice(0, 4).map((product, index) => <Card key={index} product={product} compact />)}</ul>
      <span className="hd-fab"><MessageSquare size={14} /></span>
      <nav className="hd-tabs">
        <span className="is-on"><FlaskConical size={15} />Catalog</span>
        <span><ClipboardList size={15} /><em>4</em>Orders</span>
        <span><ShoppingCart size={15} />Cart</span>
        <span><UsersRound size={15} />Patients</span>
        <span><Ellipsis size={15} />More</span>
      </nav>
      <i className="hd-home" />
    </div>
  </div>;
}

export function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = ref.current!;
    const fit = () => {
      const phoneOnly = element.clientWidth < 640;
      const size = phoneOnly ? PHONE : FULL;
      element.dataset.mode = phoneOnly ? "phone" : "full";
      element.style.setProperty("--hd-scale", String(Math.min(1, element.clientWidth / size.width)));
      element.style.setProperty("--hd-ratio", `${size.width} / ${size.height}`);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    fit();
    return () => observer.disconnect();
  }, []);

  return <div className="sp-showcase">
    <div ref={ref} className="hd" role="img" aria-label="The ScriptLinkRx dashboard on desktop and phone, showing the product catalog from every partner pharmacy">
      <div className="hd-stage">
        <Desktop />
        <Phone />
      </div>
    </div>
  </div>;
}
