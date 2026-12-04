import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUp, Building2, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, ClipboardList,
  Copy, FileText, MessageCircle, MoreHorizontal, Package, PanelLeft, Plus, Printer, RefreshCw, Send, Settings, ShieldCheck, SquarePen,
  ThumbsUp, Truck,
} from "lucide-react";
import "./HeroDashboard.css";

// Version 1 hero: a product shot of the ordering dashboard, drawn in HTML. A desktop window in a glass
// frame shows one order's activity, and a phone beside it shows the same order being tracked. It is laid
// out at a fixed design size and scaled to fit; narrow screens show the phone alone. All names and
// values are fictional.

const FULL = { width: 1120, height: 672 };
const PHONE = { width: 290, height: 600 };

function Avatar({ tone, children }: { tone: "amber" | "violet" | "green" | "blue" | "rose"; children: ReactNode }) {
  return <b className={`hd-tag hd-tag-${tone}`}>{children}</b>;
}

function Toggle({ on, children }: { on?: boolean; children: ReactNode }) {
  return <span className="hd-toggle" data-on={on ? "true" : undefined}><i />{children}</span>;
}

function Desktop() {
  return <div className="hd-frame">
    <div className="hd-window">
      <aside className="hd-side">
        <div className="hd-chrome"><i /><i /><i /><span><ArrowLeft size={14} /><ArrowRight size={14} /><PanelLeft size={14} /></span></div>
        <div className="hd-menu">
          <span><SquarePen size={15} />New order</span>
          <span><ClipboardList size={15} />Orders</span>
          <span><RefreshCw size={15} />Refills</span>
        </div>
        <ul className="hd-list">
          <li className="is-active"><div><strong>Testosterone Cyp. 200 mg/mL</strong><small><Avatar tone="amber">AM</Avatar>Alex M.</small></div><span className="hd-meta"><i className="hd-spin" /><time>4m</time></span></li>
          <li><div><strong>Semaglutide / B12 · 2.5 mg</strong><small><Avatar tone="violet">JR</Avatar>Jordan R.</small></div><span className="hd-meta"><CheckCircle2 size={12} className="hd-ok" /><time>3h</time></span></li>
          <li><div><strong>NAD+ injection · 10 mL</strong><small><Avatar tone="green">SK</Avatar>Sam K.</small></div><span className="hd-meta"><CheckCircle2 size={12} className="hd-ok" /><time>6h</time></span></li>
        </ul>
        <p className="hd-group">In transit <span>2</span></p>
        <ul className="hd-list hd-list-quiet">
          <li><div><strong>Tri-Mix · 5 mL vial</strong><small><Avatar tone="blue">LP</Avatar>Lee P.</small></div><span className="hd-meta"><Truck size={12} /><time>12m</time></span></li>
          <li><div><strong>Glutathione 200 mg/mL</strong><small><Avatar tone="rose">DW</Avatar>Dana W.</small></div><span className="hd-meta"><Truck size={12} /><time>18m</time></span></li>
        </ul>
        <p className="hd-group">Delivered</p>
        <div className="hd-user"><span className="hd-avatar">CL</span><div><strong>Dr. Casey Lee</strong><small>Northside Clinic</small></div><ChevronsUpDown size={14} /><Settings size={15} /></div>
      </aside>

      <section className="hd-main">
        <header className="hd-bar"><i className="hd-spin" /><strong>Testosterone Cypionate 200 mg/mL</strong><span className="hd-chip"><MessageCircle size={13} />Activity</span><MoreHorizontal size={16} className="hd-push" /></header>
        <div className="hd-feed">
          <p className="hd-faint"><FileText size={13} />Prescription received</p>
          <p>Alex needs <code>200 mg/mL</code> in grapeseed oil. It isn't stocked locally, so we checked the network for a pharmacy that can compound it.</p>
          <p className="hd-fold"><MoreHorizontal size={14} />Checked 16 pharmacies, 3 matches<ChevronDown size={13} /></p>
          <ul className="hd-steps">
            <li><ShieldCheck size={13} />Verified prescriber <code>NPI</code> <code>DEA</code></li>
            <li><Building2 size={13} />Matched 3 partners <em>+3</em> <s>−13</s></li>
            <li><Send size={13} />Sent via EPCS to <code>503A · TX</code></li>
            <li><Truck size={13} />Ship to patient · 2-day</li>
          </ul>
          <p>Order placed. Compounding starts today, and the batch is checked for sterility and sourcing before it ships. Estimated delivery <strong>Thursday</strong>.</p>
          <p>Refills set to <code>every 28 days</code>. Order <strong><Package size={13} /> #4821</strong>.</p>
          <div className="hd-acts"><Copy size={13} /><ThumbsUp size={13} /><Printer size={13} /></div>
        </div>
        <div className="hd-composer">
          <span>Add a note for the pharmacy…</span>
          <div><Plus size={15} /><span className="hd-select"><Truck size={13} />2-day shipping</span><i className="hd-spin hd-push" /><b className="hd-send"><ArrowUp size={14} /></b></div>
        </div>
      </section>

      <aside className="hd-detail">
        <header className="hd-bar"><span className="hd-chip hd-chip-green"><Package size={13} />#4821</span><Plus size={15} /></header>
        <div className="hd-detail-body">
          <h4>Testosterone Cypionate 200 mg/mL</h4>
          <p className="hd-by"><Avatar tone="amber">AM</Avatar><strong>Alex M.</strong>ordered 4m ago</p>
          <p className="hd-route">10 mL vial <ArrowRight size={12} /> 503A partner · TX</p>
          <div className="hd-seg"><span className="is-on">Summary</span><span>Shipping <em>2-day</em></span></div>
          <div className="hd-row"><small>Quality checks <ChevronRight size={12} /></small><div className="hd-bars">{Array.from({ length: 10 }, (_, i) => <i key={i} data-done={i < 8 || undefined} />)}</div></div>
          <div className="hd-row"><small>Pharmacy</small><p>Confirmed, compounding</p></div>
          <div className="hd-row"><small>Refills</small><p>2 remaining</p></div>
        </div>
        <footer className="hd-foot">
          <div className="hd-toggles"><Toggle on>Auto-refill</Toggle><Toggle>Ship to clinic</Toggle></div>
          <div className="hd-cta"><span><Send size={14} />Approve and send</span><ChevronDown size={14} /></div>
        </footer>
      </aside>
    </div>
  </div>;
}

function Phone() {
  return <div className="hd-phone">
    <div className="hd-screen">
      <div className="hd-status"><time>9:41</time><i className="hd-island" /><span><i /><i /><i /></span></div>
      <header className="hd-phone-head"><ChevronLeft size={16} /><div><strong>Testosterone Cypionate</strong><small><i />In transit · arriving Thu</small></div></header>
      <div className="hd-seg"><span>Order</span><span className="is-on"><Truck size={12} />Tracking</span></div>
      <h4>Arriving Thursday</h4>
      <p className="hd-by"><Avatar tone="amber">AM</Avatar><strong>Alex M.</strong>shipped 2h ago</p>
      <p className="hd-route">503A partner · TX <ArrowRight size={11} /> Austin, TX</p>
      <div className="hd-file">
        <p className="hd-file-head">Batch QA report</p>
        <div className="hd-file-body">
          <p><FileText size={13} /><strong>batch-0412-qa.pdf</strong><small>2.1 MB</small></p>
          <i className="hd-file-bar" />
          <p><CheckCircle2 size={13} className="hd-ok" />Passed</p>
        </div>
      </div>
      <div className="hd-row"><small>Quality checks</small><p><CheckCircle2 size={12} className="hd-muted" />All 10 passed</p></div>
      <div className="hd-row"><small>Refills</small><p>2 remaining</p></div>
      <footer className="hd-foot">
        <div className="hd-toggles"><Toggle on>Auto-refill</Toggle><Toggle>Notify patient</Toggle></div>
        <div className="hd-cta"><span><MessageCircle size={14} />Message patient</span><ChevronDown size={14} /></div>
      </footer>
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
    <div ref={ref} className="hd" role="img" aria-label="The ScriptLinkRx ordering dashboard on desktop and phone, showing a compounded order from prescription to delivery">
      <div className="hd-stage">
        <Desktop />
        <Phone />
      </div>
    </div>
  </div>;
}
