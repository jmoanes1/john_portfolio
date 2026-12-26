import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (currentScroll / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      // Track active section
      const sections = ['home', 'projects', 'about', 'contact'];
      const scrollPosition = currentScroll + 120;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-4 transition-all duration-500 ease-out sm:px-8 ${
        scrolled ? 'py-2 sm:py-3' : 'py-4 sm:py-6'
      }`}
    >
      {/* Subtle sticky scroll-progress indicator */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 transition-[width,opacity] duration-200 ease-out"
          style={{
            width: `${scrollProgress}%`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </div>

      <nav
        className={`mx-auto flex items-center justify-between rounded-full transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-3xl border border-slate-800/90 bg-slate-950/85 px-4 py-2 shadow-xl shadow-black/50 ring-1 ring-white/5 backdrop-blur-xl sm:px-5 sm:py-2.5'
            : 'max-w-5xl border border-transparent bg-slate-900/30 px-5 py-2.5 backdrop-blur-sm sm:px-6 sm:py-3'
        }`}
      >
        {/* Brand / Logo */}
        <a
          href="#home"
          className="group flex items-center gap-1.5 text-lg font-bold tracking-tight text-white"
        >
          <span
            className={`flex items-center justify-center rounded-lg bg-blue-500/10 text-xs font-black text-blue-400 ring-1 ring-blue-500/30 transition-all duration-300 group-hover:scale-105 ${
              scrolled ? 'h-6 w-6' : 'h-7 w-7'
            }`}
          >
            JM
          </span>
          <span className="text-sm font-semibold tracking-wide text-slate-200 transition-colors group-hover:text-white sm:text-base">
            John Jay
          </span>
        </a>

        {/* Desktop Nav Links (Pill Style) */}
        <ul className="hidden items-center gap-1 sm:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-slate-800/90 text-white shadow-sm ring-1 ring-slate-700/60'
                      : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:text-white sm:hidden"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        className={`mx-auto max-w-sm overflow-hidden transition-all duration-300 ease-out sm:hidden ${
          mobileMenuOpen
            ? 'mt-2 max-h-64 translate-y-0 opacity-100'
            : 'pointer-events-none max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-slate-800 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-800 font-semibold text-white'
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
