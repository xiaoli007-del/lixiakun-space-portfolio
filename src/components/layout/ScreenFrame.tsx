export default function ScreenFrame() {
  return (
    <div className="pointer-events-none fixed inset-2 z-50 rounded-[30px] border-[10px] border-black sm:inset-4 md:inset-6 md:rounded-[42px] md:border-[18px]">
      <span className="absolute left-7 top-7 h-1.5 w-1.5 rounded-full bg-black" />
      <span className="absolute right-7 top-7 h-1.5 w-1.5 rounded-full bg-black" />
      <span className="absolute bottom-7 left-7 h-1.5 w-1.5 rounded-full bg-black" />
      <span className="absolute bottom-7 right-7 h-1.5 w-1.5 rounded-full bg-black" />
    </div>
  );
}
