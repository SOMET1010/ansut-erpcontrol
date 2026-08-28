import type { LucideIcon } from 'lucide-react'
import { EmptyState } from '../../ui/EmptyState'

export function PlaceholderTab({ icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return <EmptyState icon={icon} title={title} description={description} />
}
