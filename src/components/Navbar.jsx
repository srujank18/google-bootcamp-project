import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const current = location.pathname;

  const linkClass = (path) =>
    current === path
      ? 'text-teal-600 border-b-2 border-teal-600 pb-1'
      : 'text-slate-500 hover:text-slate-900 transition-colors';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold tracking-tighter text-slate-900">
          DE_PORTFOLIO
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={`font-sans text-sm font-medium tracking-tight ${linkClass('/')}`}>
            Home
          </Link>
          <Link to="/projects" className={`font-sans text-sm font-medium tracking-tight ${linkClass('/projects')}`}>
            Projects
          </Link>
          <Link to="/playground" className={`font-sans text-sm font-medium tracking-tight ${linkClass('/playground')}`}>
            Playground
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-on-surface-variant cursor-pointer p-2 hover:bg-slate-50 rounded-md transition-all duration-200">
            terminal
          </span>
          <button className="bg-primary text-on-primary px-5 py-2 rounded-lg text-label-sm hover:opacity-90 active:scale-95 transition-all">
            Resume
          </button>
        </div>
      </div>
    </nav>
  );
}
