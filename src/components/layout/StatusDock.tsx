export default function StatusDock() {
  return (
    <footer className="pointer-events-none fixed bottom-4 left-4 right-4 z-40 hidden 2xl:block">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
        <div className="hud-card pointer-events-auto flex h-16 min-w-[360px] items-center gap-5 px-6">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-black">◉</span>
          <span className="font-mono text-[11px] font-bold leading-tight">
            LOCATION
            <span className="block">EARTH · SOLAR SYSTEM</span>
          </span>
          <span className="h-8 w-px bg-black/14" />
          <span className="font-mono text-[11px] font-bold leading-tight">
            STATUS
            <span className="block">EXPLORING...</span>
          </span>
        </div>
        <div className="hud-card pointer-events-auto hidden h-14 items-center gap-3 px-7 font-mono text-xs font-bold lg:flex">
          <span>22°16&apos;N, 108.366°E</span>
        </div>
        <div className="hud-card pointer-events-auto flex h-16 min-w-[310px] items-center justify-between gap-5 px-6">
          <span className="font-mono text-[11px] font-bold">CONNECT WITH ME</span>
          <span className="flex gap-5 text-xl font-black">
            <a href="mailto:2843453420@qq.com" aria-label="Email">✉</a>
            <a href="#works" aria-label="GitHub">●</a>
            <a href="#works" aria-label="LinkedIn">in</a>
            <a href="#works" aria-label="Behance">Bē</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
