import { navItems } from '../../data/portfolio';
import { useState } from 'react';

export default function TopNav() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="fixed left-4 right-4 top-4 z-40 md:left-8 md:right-8 md:top-7">
      <nav className="relative mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 rounded-[18px] border border-black/10 bg-white/62 px-4 backdrop-blur-xl md:px-7">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label="回到首页">
          <span className="relative grid h-9 w-12 place-items-center">
            <span className="absolute h-6 w-6 rounded-full border-2 border-black bg-white shadow-[inset_-7px_-3px_0_#050505]" />
            <span className="absolute h-3 w-12 rounded-[50%] border-2 border-black transition-transform group-hover:-rotate-12" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-sm font-black tracking-tight">LIXIAKUN</span>
            <span className="block font-display text-sm font-black tracking-tight">PORTFOLIO</span>
          </span>
        </a>

        <div className="hidden flex-1 items-center justify-center gap-2 lg:flex">
          {navItems.slice(0, 6).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative px-4 py-2 text-sm font-bold text-black/82 transition-colors hover:text-black"
            >
              {item.label}
              <span className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-black transition-transform group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <a
          href="#works"
          onClick={closeMenu}
          className="group relative overflow-hidden rounded-lg bg-black px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-0.5 md:px-5"
        >
          <span className="relative z-10 whitespace-nowrap">查看作品 ↗</span>
          <span className="absolute inset-y-0 -left-12 w-8 skew-x-[-18deg] bg-white/45 transition-transform duration-700 group-hover:translate-x-44" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center border border-black bg-white font-mono text-lg font-black lg:hidden"
          aria-label="打开导航菜单"
          aria-expanded={open}
        >
          {open ? '×' : '≡'}
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-[calc(100%+10px)] grid gap-1 rounded-xl border border-black/12 bg-white/92 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-black/10 px-3 py-3 last:border-b-0"
              >
                <span className="font-display text-base font-black">{item.label}</span>
                <span className="font-mono text-xs font-bold text-black/45">{item.number}</span>
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
