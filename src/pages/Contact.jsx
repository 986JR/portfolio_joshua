import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { Icon } from "../utils/icons.jsx";
import profile from "../data/profile.json";
import socials from "../data/socials.json";

export default function Contact() {
  const contact = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "Mail" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone}`, icon: "Phone" },
    { label: "Location", value: profile.location, href: null, icon: "MapPin" },
    { label: "WhatsApp", value: "Message Joshua", href: profile.whatsapp, icon: "MessageCircle" },
    { label: "Instagram", value: "@j.___r9", href: profile.instagram, icon: "Instagram" },
    { label: "TikTok", value: "@smerck9", href: profile.tiktok, icon: "Music2" }
  ];

  return (
    <PageTransition>
      <SectionHeader eyebrow="Contact" title="Let's Build Useful Software" description="Available for internship conversations, collaborations, and software project discussions." />
      <section className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="neo-card space-y-4">
          {contact.map((item) => {
            const content = (
              <>
                <div className="icon-tile"><Icon name={item.icon} /></div>
                <span>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </span>
              </>
            );
            return item.href ? (
              <a className="contact-row" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" key={item.label}>{content}</a>
            ) : (
              <div className="contact-row" key={item.label}>{content}</div>
            );
          })}
        </div>
        <div className="neo-card">
          <h2 className="card-title">Social Links</h2>
          <p className="card-copy mt-3">Use any channel below to reach Joshua or review the public work behind this portfolio.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {socials.map((social) => (
              <a className="social-card" href={social.url} target="_blank" rel="noopener noreferrer" key={social.label}>
                <Icon name={social.icon} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
