export default function SpaceOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[5%] top-[18%] h-20 w-20 rounded-full border border-black/25 bg-white/60 shadow-[inset_-18px_-8px_0_#050505] md:h-28 md:w-28">
        <span className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-black/35" />
      </div>

      <div className="absolute right-[7%] top-[18%] h-44 w-44 rounded-full bg-black md:h-72 md:w-72">
        <div className="absolute -right-5 -top-4 h-24 w-24 rounded-full border-2 border-black bg-white shadow-[inset_-16px_-8px_0_#d7d7d1] md:h-36 md:w-36" />
        <div className="orbit-ring absolute -right-12 top-10 h-20 w-48 rounded-[50%] md:h-28 md:w-64" />
      </div>

      <div className="absolute right-[28%] top-[21%] hidden rotate-[18deg] md:block">
        <div className="h-4 w-28 border border-black bg-white" />
        <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-white" />
        <div className="absolute left-[-32px] top-[-10px] h-8 w-8 border border-black bg-white" />
        <div className="absolute right-[-32px] top-[-10px] h-8 w-8 border border-black bg-white" />
      </div>

      <div className="absolute bottom-[3%] left-[-10%] h-56 w-[48rem] rounded-[50%] border-t-2 border-black/80 moon-surface md:h-72" />
      <div className="absolute bottom-[-5%] right-[-4%] h-44 w-[34rem] rounded-[50%] border-t-2 border-black/70 moon-surface md:h-64" />

      <div className="absolute bottom-[24%] left-[47%] hidden md:block">
        <div className="relative h-20 w-40">
          <div className="absolute left-1/2 top-4 h-12 w-24 -translate-x-1/2 rounded-[50%] border-2 border-black bg-white shadow-[inset_-18px_-6px_0_#cfcfca]" />
          <div className="absolute left-0 top-8 h-6 w-40 rounded-[50%] border-2 border-black bg-white" />
          <div className="absolute left-1/2 top-14 h-28 w-20 -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(5,5,5,0.18),transparent_70%)]" />
        </div>
      </div>
    </div>
  );
}
