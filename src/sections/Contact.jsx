import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";

// Custom brand icons since Lucide v1+ has deprecated brand icons
const GithubIcon = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = memo(function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "rajranjan707077@gmail.com"; // Updated email address

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactLinks = [
    {
      name: "GitHub",
      url: "https://github.com/raj-ranjan-70",
      icon: <GithubIcon size={24} />,
      label: "@raj-ranjan-70",
      color: "hover:border-slate-800 hover:text-slate-800",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rajranjan70/", // Updated LinkedIn URL
      icon: <LinkedinIcon size={24} />,
      label: "@rajranjan70",
      color: "hover:border-blue-600 hover:text-blue-600",
    },
  ];

  return (
    <section id="contact" className="w-full py-16 px-6 md:px-12 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase font-sans">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 font-sans tracking-tight">
            Let's Collaborate
          </h2>
          <div className="h-1 w-16 bg-[#00FA9A] mt-4 rounded-full mx-auto" />
          <p className="text-slate-500 mt-4 text-sm font-sans max-w-sm mx-auto">
            Have a project in mind or looking to hire? Drop me a message or find me online.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card (Premium with Copy action) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col p-8 border border-emerald-100/30 rounded-3xl bg-white shadow-sm hover:shadow-md hover:border-[#00FA9A]/40 transition-all duration-300 relative group md:col-span-1"
          >
            <div className="p-3 bg-[#E8FFF5] text-emerald-800 rounded-2xl w-fit mb-8">
              <Mail size={24} />
            </div>
            
            <span className="text-sm font-semibold text-slate-400 uppercase font-sans mb-1 text-[10px]">
              Direct Mail
            </span>
            <h3 className="text-lg font-bold text-slate-900 font-sans tracking-tight mb-4">
              Email
            </h3>
            
            <div className="mt-auto flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <a
                href={`mailto:${emailAddress}`}
                className="text-xs font-semibold text-slate-600 font-mono truncate hover:text-[#00FA9A] transition-colors cursor-pointer"
                title="Click to send email"
              >
                {emailAddress}
              </a>
              
              <button
                onClick={handleCopyEmail}
                className="p-2 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-xl border border-slate-200 transition-colors relative cursor-pointer"
                aria-label="Copy email to clipboard"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-emerald-500"
                    >
                      <Check size={16} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Copy size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </motion.div>

          {/* Social Links Cards */}
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index + 1) * 0.1, ease: "easeOut" }}
              className={`flex flex-col p-8 border border-emerald-100/30 rounded-3xl bg-white shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer ${link.color}`}
            >
              <div className="p-3 bg-slate-50 group-hover:bg-[#E8FFF5]/70 group-hover:text-emerald-800 text-slate-500 rounded-2xl w-fit mb-8 transition-colors duration-300">
                {link.icon}
              </div>
              
              <span className="text-sm font-semibold text-slate-400 uppercase font-sans mb-1 text-[10px]">
                Networking
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-sans tracking-tight mb-1 group-hover:text-inherit">
                {link.name}
              </h3>
              <p className="text-slate-500 text-sm font-sans mb-6">
                {link.label}
              </p>
              
              <div className="mt-auto flex items-center justify-between text-xs font-bold font-sans tracking-wider uppercase text-slate-400 group-hover:text-[#00FA9A] transition-colors">
                <span>Visit Profile</span>
                <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Contact;
