import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  MessageCircleHeart,
} from "lucide-react";

interface FormDataShape {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormDataShape>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yumnaataba33@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:yumnaataba33@gmail.com";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    const mailtoLink = `mailto:yumnaataba33@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.open(mailtoLink);

    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3200);
  };

  const socialLinks = [
    {
      label: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/yumna-ataba-b263802aa",
    },
    {
      label: "GitHub",
      icon: Github,
      url: "https://github.com/YumnaAtaba3",
    },
    {
      label: "Email",
      icon: Mail,
      url: "mailto:yumnaataba33@gmail.com",
    },
  ];

  const inputClasses =
    "w-full px-4 py-2.5 text-sm bg-[#FFFBFD] dark:bg-background border border-[#F3D2DF] dark:border-border rounded-xl text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-[#E68AA8] focus:ring-2 focus:ring-[#E68AA8]/20 transition-all";

  return (
    <section
      id="contact"
      className="py-16 lg:py-20 bg-surface/60 dark:bg-surface relative overflow-hidden"
    >
      <div className="section-container max-w-5xl relative z-10">
        {/* Compact Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FCE7F0] dark:bg-pink-500/15 text-[#B54D72] dark:text-pink-200 text-xs font-semibold tracking-wider uppercase mb-3">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Let&apos;s Work <span className="text-primary">Together</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Have a project, collaboration, or opportunity in mind? Drop a
            message and I&apos;ll get back to you promptly.
          </p>
        </motion.div>

        {/* Unified Split Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl overflow-hidden bg-white dark:bg-card border border-[#F3D2DF] dark:border-border shadow-[0_18px_42px_-16px_rgba(230,138,168,0.22)] grid lg:grid-cols-12"
        >
          {/* Left Panel: Contact Info & Socials */}
          <div className="lg:col-span-5 bg-[#FFF5F9] dark:bg-pink-500/10 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#F5D6E2]/80 dark:border-border">
            <div className="space-y-6">
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/20 border border-[#F3C5D8] dark:border-pink-400/30 text-xs font-semibold text-[#B54D72] dark:text-pink-200 tracking-wide">
                <MessageCircleHeart className="w-3.5 h-3.5 text-[#D46A8E]" />
                <span>Open to Collaborations</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Get in Touch
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Currently working at{" "}
                  <a
                    href="https://reemlink.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline underline-offset-4"
                  >
                    Reem Link Software
                  </a>
                  , and always happy to connect on exciting ideas and
                  collaborations.
                </p>
              </div>

              {/* Clean Direct Contact Rows */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white dark:bg-card border border-[#F5D6E2]/80 dark:border-border">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#E68AA8] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-muted-foreground">Email</p>
                      <a
                        href="mailto:yumnaataba33@gmail.com"
                        className="text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors block truncate"
                      >
                        yumnaataba33@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email"
                    aria-label="Copy email address"
                    className="w-8 h-8 rounded-lg bg-[#FCE7F0] dark:bg-pink-500/15 text-[#B54D72] dark:text-pink-200 hover:bg-[#E68AA8] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-card border border-[#F5D6E2]/80 dark:border-border">
                  <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      Location
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-foreground">
                      Damascus, Syria
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-7 mt-7 border-t border-[#F5D6E2]/80 dark:border-border">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Connect Online
              </p>
              <div className="grid grid-cols-3 gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-white dark:bg-card border border-[#F5D6E2] dark:border-border text-[11px] sm:text-xs font-semibold text-[#5C3A48] dark:text-foreground hover:bg-[#E68AA8] hover:text-white hover:border-[#E68AA8] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <social.icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Clean Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FCE7F0] text-[#C76485] mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-1.5">
                  Message Ready!
                </h4>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  Thank you for reaching out. Your email client should open
                  shortly — I typically respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-foreground mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-foreground mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project inquiry, collaboration, etc."
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell me about your project or idea..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full bg-[#E68AA8] hover:bg-[#DC7A9A] text-white py-3 rounded-full text-sm font-semibold tracking-wide shadow-[0_10px_24px_-6px_rgba(230,138,168,0.5)] hover:shadow-[0_14px_28px_-6px_rgba(220,122,154,0.65)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
