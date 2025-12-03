function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col px-4 py-6 md:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/40">
              <span className="text-lg font-semibold text-emerald-400">₹</span>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">
                MoneyLens
              </div>
              <div className="text-xs text-slate-500">
                Personal finance, simplified.
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-10 border-t border-slate-800 pt-4 text-xs text-slate-500">
          Built with React & Tailwind. Customize it and make it yours ✨
        </footer>
      </div>
    </div>
  );
}

export default Layout;
