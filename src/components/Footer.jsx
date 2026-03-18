export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-base font-semibold tracking-[0.25em] text-white">HEXITE</p>
          <p className="mt-1">Launching 2026</p>
        </div>

        <div className="flex gap-4 text-white/60">
          <a href="#" className="transition hover:text-cyan-200">X</a>
          <a href="#" className="transition hover:text-cyan-200">LinkedIn</a>
          <a href="#" className="transition hover:text-cyan-200">Instagram</a>
        </div>

        <a href="mailto:hexite8@gmail.com" className="transition hover:text-cyan-200">
          hexite8@gmail.com
        </a>
      </div>
    </footer>
  );
}
