import { profileCards } from '../../data/portfolio';

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="section-shell relative z-10 grid items-center gap-10 px-6 py-28 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16 2xl:px-64"
    >
      <div>
        <p className="font-mono text-sm font-bold">ABOUT ME</p>
        <h2 className="mt-3 font-display text-5xl font-black md:text-7xl">个人信息</h2>
        <p className="mt-6 max-w-md text-base font-semibold leading-8 text-black/66">
          探索我的宇宙，了解真实的我。这里是一张可交互身份星图，信息以太空 HUD 面板的方式展开。
        </p>
        <a
          href="#works"
          className="mt-8 inline-flex items-center gap-4 border border-black bg-white px-6 py-3 font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-black hover:text-white"
        >
          Download CV ↓
        </a>
      </div>

      <div className="relative min-h-[520px]">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/12" />
        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/18" />
        <div className="absolute left-1/2 top-1/2 h-64 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[44%] border-[5px] border-black bg-white shadow-[inset_-18px_-10px_0_#dadad3]">
          <div className="absolute left-1/2 top-7 h-28 w-32 -translate-x-1/2 rounded-full border-[5px] border-black bg-white">
            <div className="absolute inset-5 rounded-[50%] bg-black" />
          </div>
          <div className="absolute bottom-12 left-8 right-8 h-20 border-2 border-black" />
        </div>

        {profileCards.map((card, index) => {
          const positions = [
            'left-0 top-4',
            'left-10 top-40',
            'right-0 top-20',
            'left-2 bottom-24',
            'right-8 bottom-24',
            'left-1/2 bottom-0 -translate-x-1/2',
          ];
          return (
            <article key={card.label} className={`hud-card absolute ${positions[index]} w-56 px-5 py-4`}>
              <p className="font-display text-lg font-black">{card.label}</p>
              <p className="mt-1 text-xl font-black">{card.value}</p>
              <p className="mt-1 font-mono text-[10px] font-bold text-black/55">{card.meta}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
