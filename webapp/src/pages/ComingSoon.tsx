import type { LucideIcon } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

export function ComingSoon({ title, icon, description }: { title: string; icon: LucideIcon; description: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">Module planifié dans une prochaine itération.</p>
      </div>
      <EmptyState icon={icon} title="Bientôt disponible" description={description} />
    </div>
  )
}
