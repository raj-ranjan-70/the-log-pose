import { memo } from "react";

const GithubIcon = ({ size = 16, ...props }) => (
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

const LinkedinIcon = ({ size = 16, ...props }) => (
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

const MailIcon = ({ size = 16, ...props }) => (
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
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Footer = memo(function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-transparent border-t border-slate-100/30 text-center select-none">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Trademark */}
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-widest text-slate-800 text-sm font-sans uppercase">
            RR<span className="text-[#00FA9A]">.</span>
          </span>
          <span className="text-xs text-slate-400 font-sans">
            © {currentYear} All rights reserved.
          </span>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/raj-ranjan-70"
            target="_blank"
            rel="noreferrer"
            className="p-2 border border-slate-100 text-slate-400 hover:text-slate-700 hover:border-slate-200 rounded-xl transition-all cursor-pointer focus:outline-none"
            title="GitHub Profile"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/rajranjan70/"
            target="_blank"
            rel="noreferrer"
            className="p-2 border border-slate-100 text-slate-400 hover:text-blue-600 hover:border-blue-100 rounded-xl transition-all cursor-pointer focus:outline-none"
            title="LinkedIn Profile"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href="mailto:rajranjan707077@gmail.com"
            className="p-2 border border-slate-100 text-slate-400 hover:text-emerald-600 hover:border-emerald-100 rounded-xl transition-all cursor-pointer focus:outline-none"
            title="Send Email"
          >
            <MailIcon size={16} />
          </a>
        </div>

        {/* Technical Stack Description */}
        <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-sm md:text-right">
          Built with <span className="text-slate-600 font-medium">React</span>, <span className="text-slate-600 font-medium">Tailwind CSS</span>, <span className="text-slate-600 font-medium">Cloudflare Workers</span>, <span className="text-slate-600 font-medium">Cloudflare R2</span> and <span className="text-slate-600 font-medium">Cloudflare Pages</span>.
        </p>
        
      </div>
    </footer>
  );
});

export default Footer;
