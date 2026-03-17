import { motion } from 'motion/react';

interface NavbarProps {
  currentPage: 'home' | 'generate' | 'about';
  setCurrentPage: (page: 'home' | 'generate' | 'about') => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  return (
    <nav className="flex items-center justify-between px-8 py-6 bg-transparent">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
        <div className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center font-serif font-bold text-lg text-stone-900">
          VA
        </div>
        <div>
          <h1 className="font-serif font-bold text-xl leading-tight tracking-wide">Virtual Architecture</h1>
          <p className="text-[10px] uppercase tracking-widest text-stone-500">Design Studio</p>
        </div>
      </div>
      
      <div className="hidden md:flex items-center gap-10">
        <button 
          onClick={() => setCurrentPage('home')}
          className={`text-sm font-medium tracking-wide transition-colors ${currentPage === 'home' ? 'text-stone-900 border-b border-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentPage('about')}
          className={`text-sm font-medium tracking-wide transition-colors ${currentPage === 'about' ? 'text-stone-900 border-b border-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
        >
          About Us
        </button>
        <button 
          onClick={() => setCurrentPage('generate')}
          className={`text-sm font-medium tracking-wide transition-colors ${currentPage === 'generate' ? 'text-stone-900 border-b border-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
        >
          Design Generator
        </button>
      </div>

      <button 
        onClick={() => setCurrentPage('generate')}
        className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium rounded-full transition-colors tracking-wide"
      >
        Start Designing
      </button>
    </nav>
  );
}
