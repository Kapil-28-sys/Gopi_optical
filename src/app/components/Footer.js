import Image from "next/image";
import Link from "next/link";

const groups = [
  {
    number: "01",
    title: "Explore",
    links: [
      { label: "Eyeglasses", href: "/eyewearglass" },
      { label: "Sunglasses", href: "/sunglasses" },
      { label: "Contact Lenses", href: "/#contact-lenses" },
      { label: "Special Powers", href: "/#special-powers" },
      { label: "Store Locator", href: "/#store-locator" },
    ],
  },
  {
    number: "02",
    title: "Here to help",
    links: [
      { label: "FAQs", href: "/#faqs" },
      { label: "Buying Guide", href: "/#buying-guide" },
      { label: "Frame Size", href: "/#frame-size" },
      { label: "Card EMI", href: "/#card-emi" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    number: "03",
    title: "Gopi Opticals",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/#careers" },
      { label: "Refer & Earn", href: "/#refer" },
      { label: "Partner with Us", href: "/#partners" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-top">
        <div className="footer-brand-block">
          <Link className="brand image-brand footer-brand" href="/" aria-label="Gopi Opticals home">
            <Image src="/images/gopi_logo.jpg" alt="Gopi Opticals" width={170} height={52} />
          </Link>
          <p className="footer-tagline">See life clearly.</p>
          <span className="footer-brand-note">Frames for every side of you.</span>
        </div>

        {groups.map((group) => (
          <nav className="footer-link-group" key={group.title} aria-label={group.title}>
            <h2><span>{group.number}</span>{group.title}</h2>
            {group.links.map((link) => <Link key={link.label} href={link.href}>{link.label}<i aria-hidden="true">â†—</i></Link>)}
          </nav>
        ))}

        <section className="footer-feature">
          <span>THE GOPI OPTICALS EDIT</span>
          <h2>Find your<br /><em>good side.</em></h2>
          <p>A new point of view is just a frame away.</p>
          <Link href="/eyewearglass">Explore eyewear <b aria-hidden="true">â†—</b></Link>
          <span className="footer-feature-orbit" aria-hidden="true">G</span>
        </section>
      </div>

      <div className="footer-bottom">
        <span>Â© 2026 Gopi Opticals <i>Â·</i> Made to be seen.</span>
        <div><Link href="/#privacy">Privacy Policy</Link><Link href="/#terms">Terms &amp; Conditions</Link></div>
      </div>
    </footer>
  );
}

