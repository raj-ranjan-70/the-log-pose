export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-white border-t border-slate-100 text-center">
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

        {/* Technical Stack Description */}
        <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-md md:text-right">
          Built with <span className="text-slate-600 font-medium">React</span>, <span className="text-slate-600 font-medium">Tailwind CSS</span>, <span className="text-slate-600 font-medium">Cloudflare Workers</span>, <span className="text-slate-600 font-medium">Cloudflare R2</span> and <span className="text-slate-600 font-medium">Cloudflare Pages</span>.
        </p>
        
      </div>
    </footer>
  );
}
