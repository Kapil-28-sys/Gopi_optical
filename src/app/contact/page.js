"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const topics = ["Home trial", "Lenses", "Fitting or repair", "Something else"];

export default function ContactPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const items = document.querySelectorAll(".contact-intro, .contact-main, .contact-faq, .contact-visit");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("contact-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("contact-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="contact-page">
      <section className="contact-intro">
        <span className="contact-kicker">Gopi Opticals · Here to help</span>
        <h1>Come say hello.</h1>
        <p>Questions about frames, lenses or a home trial? We’re listening.</p>
        <div className="contact-banner-gallery">
          <figure className="contact-banner-photo contact-banner-woman"><Image src="/images/contact-woman-new.jpg" alt="Woman wearing tortoiseshell eyeglasses in a studio portrait" fill sizes="(max-width: 700px) 42vw, 30vw" /></figure>
          <figure className="contact-banner-photo contact-banner-man"><Image src="/images/contact-banner-man.jpg" alt="Man wearing eyeglasses in a studio portrait" fill sizes="(max-width: 700px) 42vw, 30vw" /></figure>
        </div>
      </section>
      <section className="contact-main">
        <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
          <span className="contact-kicker">A note to our team</span><h2>What do you need?</h2>
          <fieldset className="contact-topics"><legend className="sr-only">Choose a topic</legend>{topics.map((item) => <label className={topic === item ? "selected" : ""} key={item}><input type="radio" name="topic" value={item} checked={topic === item} onChange={() => setTopic(item)} /><span>{item}</span></label>)}</fieldset>
          <div className="contact-fields"><label>Your name<input name="name" autoComplete="name" placeholder="Name" required /></label><label>Phone or email<input name="contact" autoComplete="email" placeholder="How can we reach you?" required /></label></div>
          <label className="contact-message">Message<textarea name="message" placeholder="Tell us a little about what you need…" rows="3" required /></label>
          <button className="contact-submit" type="submit">{submitted ? "Message noted" : "Send message"}<span aria-hidden="true">↗</span></button>
          {submitted && <p className="contact-success" role="status">Demo enquiry received. Thanks for reaching out!</p>}
        </form>
        <aside className="contact-details">
          <div className="contact-side-photo"><Image src="/images/contact-woman-new.jpg" alt="Woman wearing tortoiseshell eyeglasses in a studio portrait" fill sizes="(max-width: 760px) 72vw, 30vw" /></div>
          <div className="contact-detail-block"><span className="contact-kicker">Demo details · Come by</span><h3>Visit our store</h3><p>12 Example Street<br />Your City, India</p></div>
          <div className="contact-detail-block"><span className="contact-kicker">Demo details · Whenever you need us</span><h3>Opening hours</h3><p>Monday – Saturday<br />10:00 am – 7:00 pm</p></div>
          <div className="contact-detail-block"><span className="contact-kicker">Demo details · A conversation away</span><h3>Call or email</h3><p>+91 00000 00000<br />hello@example.com</p></div>
        </aside>
      </section>

      <section className="contact-faq">
        <h2>Good to know</h2>
        <div className="contact-faq-list">
          <details><summary>Do I need a prescription?</summary><p>Bring your latest prescription if you have one. Our team can help you understand the next steps.</p></details>
          <details><summary>How long do lenses take?</summary><p>Timing depends on the lens and prescription. We’ll share an estimate when you choose your lenses.</p></details>
          <details><summary>Can I get help with fitting?</summary><p>Yes. Visit the store and our team can help adjust your frames for a comfortable fit.</p></details>
        </div>
      </section>

      <section className="contact-visit"><div className="contact-glasses" aria-hidden="true"><i /><i /><b /></div><h2>Come see for yourself.</h2><a href="#contact-form">Send us a message <span aria-hidden="true">↗</span></a></section>
    </main>
  );
}
