import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateAppointment } from "./hooks/useQueries";

const PHONE = "+91 084452 56491";
const TEL = "tel:+918445256491";
const WA = "https://wa.me/918445256491";
const MAPS_URL =
  "https://www.google.com/maps/search/Jeevan+Sahara+Hospital+Bareilly+Pilibhit+Road";
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3496.0!2d79.42!3d28.36!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIxJzM2LjAiTiA3OcKwMjUnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
];

const departments = [
  "General Medicine",
  "Emergency Care",
  "Diagnostics",
  "Surgery",
  "Pediatrics",
  "Gynecology",
  "Orthopedics",
  "Cardiology",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    department: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync: createAppointment, isPending } = useCreateAppointment();

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAppointment({
        name: formData.name,
        phone: formData.phone,
        date: formData.date,
        message: `Department: ${formData.department}. ${formData.message}`,
      });
      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        date: "",
        department: "",
        message: "",
      });
      toast.success(
        "Appointment requested successfully! We will contact you shortly.",
      );
    } catch {
      toast.error("Failed to submit. Please call us directly.");
    }
  };

  return (
    <div
      className="min-h-screen font-sans"
      style={{ background: "var(--hospital-bg)" }}
    >
      <Toaster />

      {/* Emergency Banner */}
      <div
        className="w-full text-white text-sm py-2 px-4 text-center font-semibold"
        style={{ background: "var(--hospital-red)" }}
        data-ocid="emergency.panel"
      >
        🚨 24/7 Emergency:{" "}
        <a
          href={TEL}
          className="underline font-bold hover:opacity-80"
          data-ocid="emergency.link"
        >
          {PHONE}
        </a>{" "}
        | Ambulance Available
      </div>

      {/* Sticky Navbar */}
      <header
        className="sticky top-0 z-50 bg-white shadow-xs border-b border-border"
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToSection("#home")}
            className="flex items-center gap-2 font-bold text-lg flex-shrink-0 cursor-pointer"
            style={{
              color: "var(--hospital-blue)",
              background: "none",
              border: "none",
            }}
            data-ocid="nav.link"
          >
            <span className="text-2xl">🏥</span>
            <span className="hidden sm:block">Jeevan Sahara Hospital</span>
            <span className="block sm:hidden text-base">JSH</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:opacity-70 transition-colors"
                style={{ color: "var(--hospital-text-heading)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection("#appointment")}
              className="hidden sm:inline-flex hospital-btn-primary text-sm py-2 px-4"
              data-ocid="nav.primary_button"
            >
              Book Appointment
            </button>
            {/* Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-md hover:bg-muted"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-border"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="py-2 px-3 rounded-md text-sm font-medium hover:bg-muted transition-colors text-left"
                    style={{ color: "var(--hospital-text-heading)" }}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToSection("#appointment")}
                  className="mt-2 hospital-btn-primary text-sm justify-center"
                  data-ocid="nav.primary_button"
                >
                  Book Appointment
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[88vh] flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.28 0.1 230) 0%, oklch(0.42 0.1 230) 50%, oklch(0.5 0.07 220) 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center w-full relative z-10">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
            >
              Trusted Healthcare Since 2009
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Caring for Life,
              <br />
              <span style={{ color: "oklch(0.85 0.1 145)" }}>Every Moment</span>
            </h1>
            <p className="text-white/80 text-lg mb-8 max-w-lg leading-relaxed">
              Your health is our priority. Trusted care for you and your family
              in Bareilly. Expert doctors, modern facilities, compassionate
              service.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("#appointment")}
                className="bg-white font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition-all duration-200 inline-flex items-center gap-2 shadow-hero"
                style={{ color: "var(--hospital-blue)" }}
                data-ocid="hero.primary_button"
              >
                📅 Book Appointment
              </button>
              <a
                href={TEL}
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-200 inline-flex items-center gap-2"
                data-ocid="hero.secondary_button"
              >
                📞 Call Now
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 inline-flex items-center gap-2"
                style={{ background: "#25D366", color: "white" }}
                data-ocid="hero.secondary_button"
              >
                💬 WhatsApp Now
              </a>
            </div>
          </motion.div>

          {/* Right: Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <h3 className="text-white font-bold text-xl mb-6 text-center">
                Jeevan Sahara Hospital
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "10,000+", label: "Patients Served" },
                  { value: "20+", label: "Expert Doctors" },
                  { value: "15+", label: "Years of Care" },
                  { value: "24/7", label: "Emergency" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                  >
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div
                className="mt-6 p-4 rounded-xl text-center"
                style={{
                  background: "rgba(37,211,102,0.2)",
                  border: "1px solid rgba(37,211,102,0.3)",
                }}
              >
                <span className="text-white font-semibold text-sm">
                  🏥 NABH Accredited · ISO 9001:2015 Certified
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <title>Wave divider</title>
            <path
              d="M0 60L1440 60L1440 20C1200 60 720 0 0 40L0 60Z"
              fill="oklch(0.97 0.005 240)"
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 max-w-7xl mx-auto px-4"
        data-ocid="about.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">About Jeevan Sahara Hospital</h2>
          <p className="section-subheading max-w-xl mx-auto">
            A beacon of hope and healing in the heart of Bareilly.
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Text */}
            <div>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "var(--hospital-text-body)" }}
              >
                Jeevan Sahara Hospital is a premier multi-specialty hospital
                located in Bareilly, Uttar Pradesh. Established over 15 years
                ago, we have been delivering high-quality, compassionate
                healthcare to patients from Bareilly and surrounding districts.
                Our state-of-the-art facilities, experienced medical staff, and
                patient-first approach make us the most trusted healthcare
                destination in the region.
              </p>
              <div
                className="p-5 rounded-xl mb-6"
                style={{
                  background: "oklch(0.96 0.04 230 / 0.3)",
                  borderLeft: "4px solid var(--hospital-blue)",
                }}
              >
                <h3
                  className="font-bold text-base mb-2"
                  style={{ color: "var(--hospital-blue)" }}
                >
                  Our Mission
                </h3>
                <p style={{ color: "var(--hospital-text-body)" }}>
                  To provide compassionate, accessible, and high-quality
                  healthcare to every patient, regardless of their background or
                  circumstances.
                </p>
              </div>
              <h3
                className="font-bold text-base mb-3"
                style={{ color: "var(--hospital-text-heading)" }}
              >
                Our Core Values
              </h3>
              <ul className="space-y-2">
                {[
                  {
                    icon: "🤝",
                    value: "Integrity",
                    desc: "Honest and transparent in all our actions",
                  },
                  {
                    icon: "💙",
                    value: "Compassion",
                    desc: "Caring for every patient with empathy",
                  },
                  {
                    icon: "⭐",
                    value: "Excellence",
                    desc: "Striving for the highest medical standards",
                  },
                  {
                    icon: "💡",
                    value: "Innovation",
                    desc: "Embracing modern medicine and technology",
                  },
                ].map((v) => (
                  <li key={v.value} className="flex items-start gap-3">
                    <span className="text-xl mt-0.5">{v.icon}</span>
                    <div>
                      <span
                        className="font-semibold"
                        style={{ color: "var(--hospital-text-heading)" }}
                      >
                        {v.value}
                      </span>
                      <span style={{ color: "var(--hospital-text-body)" }}>
                        {" "}
                        — {v.desc}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Trust badges */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "🏥",
                  title: "Multi-Specialty",
                  desc: "8+ departments under one roof",
                },
                {
                  icon: "👨‍⚕️",
                  title: "Expert Doctors",
                  desc: "20+ qualified specialists",
                },
                {
                  icon: "🔬",
                  title: "Modern Labs",
                  desc: "Advanced diagnostic equipment",
                },
                {
                  icon: "🚑",
                  title: "24/7 Emergency",
                  desc: "Always ready when you need us",
                },
                {
                  icon: "🏆",
                  title: "ISO Certified",
                  desc: "ISO 9001:2015 accredited",
                },
                {
                  icon: "❤️",
                  title: "Patient First",
                  desc: "10,000+ satisfied patients",
                },
              ].map((badge) => (
                <div
                  key={badge.title}
                  className="bg-white rounded-xl p-4 shadow-card text-center"
                >
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <div
                    className="font-bold text-sm mb-1"
                    style={{ color: "var(--hospital-text-heading)" }}
                  >
                    {badge.title}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--hospital-text-body)" }}
                  >
                    {badge.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Appointment Section */}
      <section
        id="appointment"
        className="py-20 bg-white"
        data-ocid="appointment.section"
      >
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">Book an Appointment</h2>
            <p className="section-subheading">
              Fill in your details and we'll confirm your appointment shortly
            </p>

            <div className="bg-white rounded-2xl shadow-hero border border-border p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                    data-ocid="appointment.success_state"
                  >
                    <div className="text-6xl mb-4">✅</div>
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{ color: "var(--hospital-text-heading)" }}
                    >
                      Appointment Requested!
                    </h3>
                    <p style={{ color: "var(--hospital-text-body)" }}>
                      We will contact you at your provided number to confirm.
                    </p>
                    <Button
                      type="button"
                      className="mt-6"
                      onClick={() => setSubmitted(false)}
                      style={{
                        background: "var(--hospital-blue)",
                        color: "white",
                      }}
                    >
                      Book Another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <Label htmlFor="appt-name">Full Name *</Label>
                        <Input
                          id="appt-name"
                          placeholder="Your full name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          data-ocid="appointment.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="appt-phone">Phone Number *</Label>
                        <Input
                          id="appt-phone"
                          placeholder="+91 XXXXX XXXXX"
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                          data-ocid="appointment.input"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <Label htmlFor="appt-date">Preferred Date *</Label>
                        <Input
                          id="appt-date"
                          type="date"
                          required
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.date}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, date: e.target.value }))
                          }
                          data-ocid="appointment.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Department</Label>
                        <Select
                          value={formData.department}
                          onValueChange={(v) =>
                            setFormData((p) => ({ ...p, department: v }))
                          }
                        >
                          <SelectTrigger data-ocid="appointment.select">
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((d) => (
                              <SelectItem key={d} value={d}>
                                {d}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="appt-message">Message (optional)</Label>
                      <Textarea
                        id="appt-message"
                        placeholder="Describe your symptoms or any specific request..."
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        data-ocid="appointment.textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full py-3 text-base font-semibold"
                      disabled={isPending}
                      style={{
                        background: "var(--hospital-blue)",
                        color: "white",
                      }}
                      data-ocid="appointment.submit_button"
                    >
                      {isPending ? "Submitting..." : "📅 Request Appointment"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20"
        style={{ background: "var(--hospital-mint)" }}
        data-ocid="contact.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">Contact Us</h2>
            <p className="section-subheading">We are here for you — always</p>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Google Maps */}
              <div className="rounded-2xl overflow-hidden shadow-card">
                <iframe
                  src={MAPS_EMBED}
                  width="100%"
                  height="380"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Jeevan Sahara Hospital Location"
                />
                <div className="bg-white px-4 py-3 flex items-center justify-between">
                  <p
                    className="text-sm"
                    style={{ color: "var(--hospital-text-body)" }}
                  >
                    Pilibhit Road, Bareilly, UP
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:opacity-80 transition-opacity inline-flex items-center gap-1"
                    style={{ color: "var(--hospital-blue)" }}
                    data-ocid="contact.link"
                  >
                    View on Google Maps ↗
                  </a>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-5">
                {[
                  {
                    icon: "📍",
                    title: "Address",
                    content: (
                      <p style={{ color: "var(--hospital-text-body)" }}>
                        Opposite Passport Office, Pilibhit Road,
                        <br />
                        Faiq Enclave Road, Pawan Vihar,
                        <br />
                        Bareilly, Uttar Pradesh 243006, India
                      </p>
                    ),
                  },
                  {
                    icon: "📞",
                    title: "Phone (Click to Call)",
                    content: (
                      <a
                        href={TEL}
                        className="text-lg font-bold hover:opacity-80 transition-opacity"
                        style={{ color: "var(--hospital-blue)" }}
                        data-ocid="contact.link"
                      >
                        {PHONE}
                      </a>
                    ),
                  },
                  {
                    icon: "💬",
                    title: "WhatsApp",
                    content: (
                      <a
                        href={WA}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ background: "#25D366" }}
                        data-ocid="contact.link"
                      >
                        💬 Chat on WhatsApp
                      </a>
                    ),
                  },
                  {
                    icon: "🕐",
                    title: "Working Hours",
                    content: (
                      <div style={{ color: "var(--hospital-text-body)" }}>
                        <p>Mon – Sat: 8:00 AM – 8:00 PM</p>
                        <p
                          className="font-semibold mt-1"
                          style={{ color: "oklch(0.42 0.2 22)" }}
                        >
                          🚨 Emergency: 24/7
                        </p>
                      </div>
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-xl p-5 shadow-xs flex gap-4"
                  >
                    <div className="text-2xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3
                        className="font-bold text-sm mb-1"
                        style={{ color: "var(--hospital-text-heading)" }}
                      >
                        {item.title}
                      </h3>
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12"
        style={{
          background: "var(--hospital-blue-dark)",
          color: "rgba(255,255,255,0.85)",
        }}
        data-ocid="footer.panel"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10 mb-8">
            {/* Col 1: Hospital Info */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🏥</span>
                <span className="font-bold text-white text-lg">
                  Jeevan Sahara Hospital
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-3"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                Caring for Life, Every Moment. Trusted multi-specialty
                healthcare in Bareilly, UP.
              </p>
              <p
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                Opposite Passport Office, Pilibhit Road,
                <br />
                Pawan Vihar, Bareilly, UP 243006
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-white transition-colors"
                      style={{ color: "rgba(255,255,255,0.7)" }}
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact + Social */}
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <div
                className="space-y-2 text-sm"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                <p>
                  📞{" "}
                  <a
                    href={TEL}
                    className="hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {PHONE}
                  </a>
                </p>
                <p>
                  💬{" "}
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    WhatsApp Chat
                  </a>
                </p>
              </div>
              <div className="mt-5">
                <h5 className="text-white font-semibold text-sm mb-3">
                  Follow Us
                </h5>
                <div className="flex gap-3">
                  {[
                    {
                      label: "Facebook",
                      icon: "f",
                      href: "https://facebook.com",
                    },
                    {
                      label: "Twitter",
                      icon: "𝕏",
                      href: "https://twitter.com",
                    },
                    {
                      label: "Instagram",
                      icon: "📸",
                      href: "https://instagram.com",
                    },
                    {
                      label: "YouTube",
                      icon: "▶",
                      href: "https://youtube.com",
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors hover:bg-white/20"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        color: "white",
                      }}
                      data-ocid="footer.link"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{
              borderColor: "rgba(255,255,255,0.15)",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            <p>
              © {new Date().getFullYear()} Jeevan Sahara Hospital. All rights
              reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl text-white shadow-hero hover:scale-110 transition-transform duration-200"
        style={{ background: "#25D366" }}
        data-ocid="contact.link"
      >
        💬
      </a>
    </div>
  );
}
