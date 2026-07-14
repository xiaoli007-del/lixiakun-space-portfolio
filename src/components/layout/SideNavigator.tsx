import { navItems } from '../../data/portfolio';

export default function SideNavigator() {
  return (
    <aside className="fixed left-8 top-1/2 z-30 hidden w-44 -translate-y-1/2 2xl:block">
      <div className="hud-card p-4">
        <div className="space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-3 border-b border-black/10 px-2 py-4 last:border-b-0 hover:bg-black hover:text-white"
            >
              <span className="font-mono text-sm">{item.number}</span>
              <span>
                <span className="block text-sm font-black leading-tight">{item.label}</span>
                <span className="block font-mono text-[10px] uppercase text-black/55 group-hover:text-white/65">
                  {item.english}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
