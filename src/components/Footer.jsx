import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2">
          <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">DE_PORTFOLIO</span>
          <p className="font-sans text-xs uppercase tracking-widest text-slate-400">
            © 2024 Data Engineer Intern | Built for Technical Precision
          </p>
        </div>
        <div className="flex gap-8 font-sans text-xs uppercase tracking-widest text-slate-400">
          <a href="#" className="hover:text-teal-500 transition-colors hover:underline decoration-teal-500 underline-offset-4">LinkedIn</a>
          <a href="#" className="hover:text-teal-500 transition-colors hover:underline decoration-teal-500 underline-offset-4">GitHub</a>
          <a href="#" className="hover:text-teal-500 transition-colors hover:underline decoration-teal-500 underline-offset-4">Documentation</a>
          <a href="#" className="hover:text-teal-500 transition-colors hover:underline decoration-teal-500 underline-offset-4">Contact</a>
        </div>
      </div>
    </footer>
  );
}
