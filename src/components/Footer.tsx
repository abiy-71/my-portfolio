import { Github, Linkedin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 py-8 border-t border-zinc-200">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Designed & Built by Abiy Shita.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <Github size={20} />
          </a>
          <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <Linkedin size={20} />
          </a>
          {/* <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <Instagram size={20} />
          </a> */}
          {/* <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <Facebook size={20} />
          </a> */}
          {/* <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="opacity-80">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a> */}
        </div>
      </div>
    </footer>
  );
}
