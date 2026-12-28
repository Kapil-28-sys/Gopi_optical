export default function ProductEngineeringIllustration() {
  return (
    <svg className="engineering-diagram" viewBox="0 0 1200 500" role="img" aria-labelledby="engineering-svg-title engineering-svg-description">
      <title id="engineering-svg-title">Exploded engineering view of Gopi Opticals eyewear</title>
      <desc id="engineering-svg-description">A technical illustration showing two lenses, a titanium bridge and frame, hinges, nose pads, and ultra-light temples separated into their components.</desc>
      <defs>
        <radialGradient id="engineering-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d7b778" stopOpacity=".19" />
          <stop offset=".48" stopColor="#9b7640" stopOpacity=".08" />
          <stop offset="1" stopColor="#11110f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="engineering-titanium" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9d2a0" />
          <stop offset=".38" stopColor="#987c4d" />
          <stop offset=".7" stopColor="#f0d8a6" />
          <stop offset="1" stopColor="#735a36" />
        </linearGradient>
        <linearGradient id="engineering-lens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e9e7" stopOpacity=".17" />
          <stop offset=".46" stopColor="#e7ebec" stopOpacity=".04" />
          <stop offset="1" stopColor="#aabcc0" stopOpacity=".14" />
        </linearGradient>
        <filter id="engineering-blur" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id="engineering-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="600" cy="245" rx="340" ry="190" fill="url(#engineering-halo)" filter="url(#engineering-blur)" />
      <path className="engineering-orbit" d="M282 266C350 105 810 88 919 238" fill="none" stroke="#d3b16d" strokeOpacity=".17" strokeWidth="1" />
      <path className="engineering-orbit" d="M318 303C432 421 767 398 874 291" fill="none" stroke="#d3b16d" strokeOpacity=".13" strokeWidth="1" />
      <path d="M322 250h556" fill="none" stroke="#d9c18e" strokeOpacity=".09" strokeDasharray="2 9" />

      <g className="engineering-temple engineering-temple-left" fill="none" stroke="url(#engineering-titanium)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M410 207C365 198 324 177 272 171C252 169 239 179 229 199L207 245C201 257 208 267 221 264L244 259" strokeWidth="5" />
        <path d="M408 214C365 205 323 185 274 180" stroke="#fff0c9" strokeOpacity=".55" strokeWidth="1" />
        <path d="M227 199l-20-4m13 18-21-5m16 20-18-4" strokeWidth="2" />
      </g>
      <g className="engineering-temple engineering-temple-right" fill="none" stroke="url(#engineering-titanium)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M790 208C837 199 878 178 930 171C950 169 963 179 973 199L995 245C1001 257 994 267 981 264L958 259" strokeWidth="5" />
        <path d="M792 215C837 206 879 186 928 180" stroke="#fff0c9" strokeOpacity=".55" strokeWidth="1" />
        <path d="M973 199l20-4m-13 18 21-5m-16 20 18-4" strokeWidth="2" />
      </g>

      <g className="engineering-lens engineering-lens-left">
        <path d="M419 194C426 155 464 135 507 140C551 145 575 179 568 222C561 266 535 294 497 296C457 298 428 269 420 232C417 220 416 206 419 194Z" fill="url(#engineering-lens)" stroke="#d7dedc" strokeWidth="2.5" />
        <path d="M429 184C442 158 466 148 493 148" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
        <path d="M438 249C450 276 470 287 492 286" fill="none" stroke="#dbe4e2" strokeOpacity=".36" strokeWidth="1" />
        <path d="M430 196C436 162 467 145 505 149" fill="none" stroke="url(#engineering-titanium)" strokeOpacity=".78" strokeWidth="1.2" />
      </g>
      <g className="engineering-lens engineering-lens-right">
        <path d="M781 194C774 155 736 135 693 140C649 145 625 179 632 222C639 266 665 294 703 296C743 298 772 269 780 232C783 220 784 206 781 194Z" fill="url(#engineering-lens)" stroke="#d7dedc" strokeWidth="2.5" />
        <path d="M771 184C758 158 734 148 707 148" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
        <path d="M762 249C750 276 730 287 708 286" fill="none" stroke="#dbe4e2" strokeOpacity=".36" strokeWidth="1" />
        <path d="M770 196C764 162 733 145 695 149" fill="none" stroke="url(#engineering-titanium)" strokeOpacity=".78" strokeWidth="1.2" />
      </g>

      <g className="engineering-bridge" fill="none" stroke="url(#engineering-titanium)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M569 195C580 180 589 177 600 183C611 177 620 180 631 195" strokeWidth="4" />
        <path d="M573 201C584 193 590 192 600 197C610 192 616 193 627 201" stroke="#f4dfb6" strokeOpacity=".72" strokeWidth="1.2" />
      </g>

      <g className="engineering-hinge engineering-hinge-left" transform="translate(407 205)">
        <rect x="-8" y="-10" width="18" height="22" rx="5" fill="#b99c64" stroke="#e6d4ad" strokeWidth="1" />
        <circle cx="1" cy="-4" r="2" fill="#292720" stroke="#f0d9a5" strokeWidth=".8" />
        <circle cx="1" cy="6" r="2" fill="#292720" stroke="#f0d9a5" strokeWidth=".8" />
      </g>
      <g className="engineering-hinge engineering-hinge-right" transform="translate(793 205)">
        <rect x="-10" y="-10" width="18" height="22" rx="5" fill="#b99c64" stroke="#e6d4ad" strokeWidth="1" />
        <circle cx="-1" cy="-4" r="2" fill="#292720" stroke="#f0d9a5" strokeWidth=".8" />
        <circle cx="-1" cy="6" r="2" fill="#292720" stroke="#f0d9a5" strokeWidth=".8" />
      </g>

      <g className="engineering-nosepad engineering-nosepad-left" stroke="url(#engineering-titanium)" fill="none" strokeLinecap="round">
        <path d="M575 208C565 224 561 250 557 276" strokeWidth="2.5" />
        <path d="M557 276C540 280 534 296 539 309C544 321 558 323 566 313C574 303 570 286 557 276Z" fill="#d9e0dd" fillOpacity=".25" strokeWidth="2" />
        <path d="M548 299C550 292 555 289 561 291" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
      </g>
      <g className="engineering-nosepad engineering-nosepad-right" stroke="url(#engineering-titanium)" fill="none" strokeLinecap="round">
        <path d="M625 208C635 224 639 250 643 276" strokeWidth="2.5" />
        <path d="M643 276C660 280 666 296 661 309C656 321 642 323 634 313C626 303 630 286 643 276Z" fill="#d9e0dd" fillOpacity=".25" strokeWidth="2" />
        <path d="M652 299C650 292 645 289 639 291" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
      </g>

      <g className="engineering-callout engineering-callout-left">
        <path d="M270 126H348L421 169" fill="none" stroke="#d0b474" strokeOpacity=".7" strokeWidth="1" />
        <circle cx="421" cy="169" r="3" fill="#d4b66f" filter="url(#engineering-glow)" />
        <text x="270" y="108" className="engineering-label-kicker">01 / OPTICS</text>
        <text x="270" y="146" className="engineering-label-main">Precision lenses</text>
        <text x="270" y="164" className="engineering-label-sub">Clear vision, carefully formed</text>
      </g>
      <g className="engineering-callout engineering-callout-right">
        <path d="M891 124H835L795 184" fill="none" stroke="#d0b474" strokeOpacity=".7" strokeWidth="1" />
        <circle cx="795" cy="184" r="3" fill="#d4b66f" filter="url(#engineering-glow)" />
        <text x="891" y="106" className="engineering-label-kicker">02 / STRUCTURE</text>
        <text x="891" y="144" className="engineering-label-main">Titanium frame</text>
        <text x="891" y="162" className="engineering-label-sub">Precision in every detail</text>
      </g>
      <g className="engineering-callout engineering-callout-bottom-left">
        <path d="M290 366H438L548 306" fill="none" stroke="#d0b474" strokeOpacity=".65" strokeWidth="1" />
        <circle cx="548" cy="306" r="3" fill="#d4b66f" filter="url(#engineering-glow)" />
        <text x="290" y="390" className="engineering-label-kicker">03 / COMFORT</text>
        <text x="290" y="416" className="engineering-label-main">Soft-touch nose pads</text>
      </g>
      <g className="engineering-callout engineering-callout-bottom-right">
        <path d="M884 365H1000L962 245" fill="none" stroke="#d0b474" strokeOpacity=".65" strokeWidth="1" />
        <circle cx="962" cy="245" r="3" fill="#d4b66f" filter="url(#engineering-glow)" />
        <text x="884" y="390" className="engineering-label-kicker">04 / BALANCE</text>
        <text x="884" y="416" className="engineering-label-main">Ultra-light temples</text>
      </g>
    </svg>
  );
}
