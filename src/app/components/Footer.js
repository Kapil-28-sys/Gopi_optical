import Image from "next/image";

const groups = [
  { title: "Shop", links: ["Eyeglasses", "Sunglasses", "Contact Lenses", "Special Powers", "Store Locator"] },
  { title: "Help", links: ["FAQs", "Buying Guide", "Frame Size", "Card EMI", "Contact Us"] },
  { title: "Company", links: ["About Us", "Careers", "Refer & Earn", "Partner with Us"] },
];

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div><a className="brand image-brand footer-brand" href="/" aria-label="Gopi Opticals home"><Image src="/images/gopi_logo.jpg" alt="Gopi Opticals" width={170} height={52} /></a><p>See life clearly.</p></div>
      {groups.map((group) => <section key={group.title}><h2>{group.title}</h2>{group.links.map((link) => <a key={link} href="#footer">{link}</a>)}</section>)}
      <section><h2>Stay in the loop</h2><p>Get updates on new collections and offers.</p><a href="#app">Discover our latest frames</a></section>
    </div><div className="footer-bottom"><span>© 2026 Gopi Opticals</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms &amp; Conditions</a></div></div>
  </footer>;
}

