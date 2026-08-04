import { useState } from "react";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "General enquiry", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "General enquiry", message: "" });
  };

  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <section className="border-b border-ink/10 bg-bark-100/30 py-12 md:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-widest text-bark-600">Contact</p>
          <h1 className="mt-2 font-serif text-4xl font-light md:text-5xl">Get in touch</h1>
          <p className="mt-3 max-w-lg text-ink/60">
            Questions about a piece, a custom commission, or the trade program? We'd love to hear from you.
          </p>
        </div>
      </section>

      <div className="container-px mx-auto max-w-7xl py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 rounded-lg border border-ink/10 bg-bark-100/30 p-12 text-center animate-scale-in">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-moss-500 text-bark-50">
                  ✓
                </div>
                <h2 className="font-serif text-2xl">Message sent</h2>
                <p className="text-ink/60">Thank you. We'll get back to you within two business days.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink/50">Your name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field mt-1"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink/50">Email address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field mt-1"
                    placeholder="Email"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink/50">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-field mt-1"
                  >
                    <option>General enquiry</option>
                    <option>Custom commission</option>
                    <option>Trade Program</option>
                    <option>Care Guide</option>
                    <option>Returns & Warranty</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink/50">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-field mt-1 resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">Send message</button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl">Showroom</h2>
              <p className="mt-4 flex items-start gap-3 text-ink/70">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-bark-600" />
                <span>Bredgade 24, 1260 Copenhagen, Denmark</span>
              </p>
              <p className="mt-3 flex items-start gap-3 text-ink/70">
                <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-bark-600" />
                <span>Mon–Sat 10:00–18:00<br />Sun 12:00–17:00</span>
              </p>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <h2 className="font-serif text-2xl">Reach us</h2>
              <div className="mt-4 space-y-3">
                <a href="mailto:studio@wood.example" className="flex items-center gap-3 text-ink/70 transition-colors hover:text-ink">
                  <Mail className="h-5 w-5 flex-shrink-0 text-bark-600" />
                  studio@wood.example
                </a>
                <a href="tel:+4500000000" className="flex items-center gap-3 text-ink/70 transition-colors hover:text-ink">
                  <Phone className="h-5 w-5 flex-shrink-0 text-bark-600" />
                  +45 00 00 00 00
                </a>
              </div>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <h2 className="font-serif text-2xl">Trade Program</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                Designers, architects, and hospitality buyers receive trade pricing, dedicated support,
                and lead-time guarantees. Select "Trade Program" in the form above and we'll be in touch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
