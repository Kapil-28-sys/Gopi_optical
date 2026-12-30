"use client";

import { useEffect, useState } from "react";

const powerTypes = [
  { name: "With power", note: "Positive, negative or cylindrical", tag: "Most common", icon: "◉" },
  { name: "Zero power", note: "Blue light block for screen protection", tag: "BLU screen", icon: "◌" },
  { name: "Progressive / Bifocals", note: "Two powers in one lens", tag: "", icon: "◎" },
  { name: "Frame only", note: "Continue without lenses", tag: "", icon: "○" },
];

const lensPackages = [
  { name: "BLU Screen Lenses", price: 499, note: "Screen protection · helps minimize eyestrain", icon: "◉" },
  { name: "Everyday Clear Lenses", price: 0, note: "Clear vision for everyday wear", icon: "◌" },
  { name: "Photochromic Lenses", price: 1499, note: "Adapts to changing light", icon: "◍" },
  { name: "Premium Progressive", price: 2499, note: "Smooth vision at near and far distances", icon: "◎" },
];

const formatPrice = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

export default function LensSelectionModal({ product, onClose, onAdd }) {
  const [step, setStep] = useState(1);
  const [powerType, setPowerType] = useState("With power");
  const [lensPackage, setLensPackage] = useState(lensPackages[0]);
  const [rightPower, setRightPower] = useState("");
  const [leftPower, setLeftPower] = useState("");

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const needsPower = powerType === "With power" || powerType === "Progressive / Bifocals";
  const total = product.price + (powerType === "Frame only" ? 0 : lensPackage.price);
  const finish = () => onAdd({
    powerType,
    lensName: powerType === "Frame only" ? "Frame only" : lensPackage.name,
    lensPrice: powerType === "Frame only" ? 0 : lensPackage.price,
    rightPower: needsPower ? rightPower : "",
    leftPower: needsPower ? leftPower : "",
  });

  return (
    <div className="lens-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="lens-modal" role="dialog" aria-modal="true" aria-labelledby="lens-modal-title">
        <header className="lens-modal-header">
          <button type="button" aria-label="Go back" onClick={() => step > 1 ? setStep(step - 1) : onClose()}>←</button>
          <div><span>PERSONALIZE YOUR FRAME</span><h2 id="lens-modal-title">{step === 1 ? "Select lens type" : step === 2 ? "Choose lens package" : "Add your prescription"}</h2></div>
          <button type="button" aria-label="Close lens selection" onClick={onClose}>×</button>
        </header>
        <nav className="lens-steps" aria-label="Lens setup steps">
          {["Power type", "Lenses", "Add power"].map((label, index) => <div className={step === index + 1 ? "active" : step > index + 1 ? "complete" : ""} key={label}><b>{step > index + 1 ? "✓" : index + 1}</b><span>{label}</span></div>)}
        </nav>
        <div className="lens-modal-scroll">
          {step === 1 && <section className="lens-step-content"><div className="lens-step-heading"><h3>Select your power type</h3><span>Choose the lenses that work for you.</span></div><div className="lens-type-list">{powerTypes.map((option) => <button type="button" className={`lens-type-card${powerType === option.name ? " selected" : ""}`} key={option.name} aria-pressed={powerType === option.name} onClick={() => setPowerType(option.name)}><span className="lens-type-icon">{option.icon}</span><span className="lens-type-copy"><strong>{option.name}</strong><small>{option.note}</small></span>{option.tag && <em>{option.tag}</em>}<b className="lens-card-arrow">›</b></button>)}</div></section>}
          {step === 2 && <section className="lens-step-content"><div className="lens-step-heading"><h3>Choose your lens package</h3><span>Every pair is fitted with care.</span></div><div className="lens-package-list">{lensPackages.filter((item) => powerType !== "Progressive / Bifocals" || item.name.includes("Progressive") || item.name.includes("Clear")).map((item) => <button type="button" className={`lens-package-card${lensPackage.name === item.name ? " selected" : ""}`} key={item.name} aria-pressed={lensPackage.name === item.name} onClick={() => setLensPackage(item)}><span className="lens-package-visual">{item.icon}</span><span className="lens-package-copy"><strong>{item.name}</strong><small>{item.note}</small><em>View details <span>→</span></em></span><span className="lens-package-price">{item.price ? `+ ${formatPrice(item.price)}` : "Included"}<b>{lensPackage.name === item.name ? "✓" : "›"}</b></span></button>)}</div></section>}
          {step === 3 && <section className="lens-step-content lens-prescription"><div className="lens-step-heading"><h3>Add your lens power</h3><span>You can update these details with your optician later.</span></div><div className="lens-prescription-preview"><span>YOUR FRAME</span><strong>{product.name}</strong><small>{powerType} · {lensPackage.name}</small></div><div className="lens-power-fields"><label>Right eye (R)<input value={rightPower} onChange={(event) => setRightPower(event.target.value)} placeholder="e.g. -1.25" inputMode="decimal" /></label><label>Left eye (L)<input value={leftPower} onChange={(event) => setLeftPower(event.target.value)} placeholder="e.g. -1.00" inputMode="decimal" /></label></div><label className="lens-upload"><span className="lens-upload-plus">＋</span><span><strong>Upload prescription</strong><small>Optional · JPG, PNG or PDF</small></span><input type="file" accept="image/*,.pdf" /></label><p className="lens-demo-note">Demo flow: prescription details are saved in this browser only.</p></section>}
        </div>
        <footer className="lens-modal-footer"><div><span>Frame + lenses</span><strong>{formatPrice(total)}</strong></div>{step < 3 && !(step === 2 && !needsPower) ? <button type="button" onClick={() => setStep(step + 1)}>Continue <span>→</span></button> : <button type="button" onClick={finish}>Add to cart <span>→</span></button>}</footer>
      </section>
    </div>
  );
}
