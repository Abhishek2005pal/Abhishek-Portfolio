'use client';

import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaCheckCircle, FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaPhone, FaTwitter } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { personalInfo, socialLinks } from '../../data/constants';
import { ContactForm } from '../../types';

export const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30 
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const itemTransition = {
    duration: 0.6,
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // EmailJS configuration
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'abhishek_pal28';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_41kna04';
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '8s-Q9I0zhorHMRGI1';

      // Initialize EmailJS with your public key
      emailjs.init(publicKey);

      // Template parameters that will be sent to your email template
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: personalInfo.email, // Your email where you want to receive messages
        reply_to: formData.email,
      };

      // Send email using EmailJS
      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams
      );

      console.log('Email sent successfully:', response);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
    } catch (err) {
      console.error('Failed to send email:', err);
      setError('Failed to send message. Please try again or contact me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper function to get the correct icon component
  const getSocialIcon = (socialName: string) => {
    const name = socialName.toLowerCase();
    if (name.includes('instagram')) return FaInstagram;
    if (name.includes('github')) return FaGithub;
    if (name.includes('linkedin')) return FaLinkedin;
    if (name.includes('twitter')) return FaTwitter;
    if (name.includes('email') || name.includes('mail')) return FaEnvelope;
    return FaEnvelope; // Default fallback
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: personalInfo.location,
      href: undefined
    }
  ];

  if (isSubmitted) {
    return (
      <section id="contact" className="ambient-background relative grid min-h-[65vh] place-items-center overflow-hidden bg-slate-950 px-4 py-20 sm:px-6">
        <div className="relative mx-auto w-full max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-2xl rounded-3xl border border-emerald-300/15 bg-slate-900/80 p-8 text-center shadow-2xl shadow-black/20 sm:p-12"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10">
              <FaCheckCircle className="h-8 w-8 text-emerald-300" />
            </div>
            <h2 className="mb-4 text-3xl font-bold text-white">
              Message Sent Successfully!
            </h2>
            <p className="mb-8 leading-7 text-slate-400">
              Thank you for reaching out. I&apos;ll get back to you as soon as possible.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="rounded-xl bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Send Another Message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="ambient-background relative overflow-hidden bg-slate-950 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center lg:mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Get in touch
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s <span className="text-cyan-300">Connect</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Have an opportunity, a project idea, or a question? I&apos;d be glad to hear from you.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} transition={itemTransition} className="space-y-6">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Open to software engineering opportunities
              </div>
              <h3 className="text-2xl font-bold text-white">
                Let&apos;s build something meaningful.
              </h3>
              <p className="mt-3 leading-7 text-slate-400">
                I&apos;m open to discussing software engineering roles, interesting projects, or ideas around technology.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.label}
                  variants={itemVariants}
                  transition={itemTransition}
                >
                  {(() => {
                    const content = (
                      <>
                        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07]">
                          <info.icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">{info.label}</span>
                          <span className="mt-1 block break-words text-sm font-medium text-slate-200">{info.value}</span>
                        </span>
                      </>
                    );
                    const cardClassName = "flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-cyan-300/25 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

                    return info.href ? (
                      <a href={info.href} className={cardClassName}>
                        {content}
                      </a>
                    ) : (
                      <div className={cardClassName}>{content}</div>
                    );
                  })()}
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div variants={itemVariants} transition={itemTransition} className="border-t border-slate-800 pt-5">
              <h4 className="mb-3 text-sm font-semibold text-white">
                Find me online
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = getSocialIcon(social.name);
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${social.name} profile`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-400 transition-colors hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-200"
                      title={social.name}
                    >
                      <IconComponent 
                        className="h-4 w-4"
                      />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} transition={itemTransition}>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20 sm:p-8">
              <h3 className="mb-2 text-2xl font-bold text-white">
                Send Message
              </h3>
              <p className="mb-6 text-sm text-slate-400">I&apos;ll get back to you as soon as I can.</p>

              {error && (
                <div role="alert" className="mb-4 rounded-xl border border-red-400/20 bg-red-400/10 p-4">
                  <p className="text-sm text-red-200">{error}</p>
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/15"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/15"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/15"
                    placeholder="Tell me about your project or just say hello..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex w-full items-center justify-center rounded-xl px-6 py-3.5 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${
                    isSubmitting
                      ? 'cursor-not-allowed bg-slate-700 text-slate-400'
                      : 'bg-cyan-300 text-slate-950 hover:bg-cyan-200'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};