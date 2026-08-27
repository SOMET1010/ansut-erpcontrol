import { Search, Sparkles } from 'lucide-react'

export function Topbar() {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-slate-200 bg-white/80 px-6 py-3 backdrop-blur">
      <div className="relative flex-1 max-w-xl">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Rechercher un projet, KPI, bénéficiaire, activité, document, décision..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-16 text-sm outline-none transition focus:border-ansut-blue focus:bg-white focus:ring-2 focus:ring-ansut-blue/20"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
          Ctrl K
        </kbd>
      </div>
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-ansut-orange to-ansut-blue px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
      >
        <Sparkles size={16} />
        Assistant IA
      </button>
      <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ansut-blue text-sm font-semibold text-white">
          AD
        </div>
        <div className="hidden text-sm leading-tight sm:block">
          <div className="font-semibold text-slate-800">Admin</div>
          <div className="text-xs text-slate-500">Direction Générale</div>
        </div>
      </div>
    </header>
  )
}
