import type { ElementType } from 'react'
import {
  BarChart3,
  Braces,
  Code2,
  Database,
  FileText,
  Kanban,
  LayoutGrid,
  Palette,
  Server,
  Sparkles,
  StickyNote,
  Terminal,
} from 'lucide-react'
import {
  FigmaIcon,
  GitHubIcon,
} from '@/components/BrandIcons'

const glyphs: Record<string, ElementType> = {
  jira: Kanban,
  trello: LayoutGrid,
  notion: FileText,
  figma: FigmaIcon,
  figjam: StickyNote,
  html: Code2,
  css: Palette,
  javascript: Braces,
  php: Server,
  mysql: Database,
  github: GitHubIcon,
  'vs code': Terminal,
  tableau: BarChart3,
  kanban: Kanban,
  'layout-grid': LayoutGrid,
  'file-text': FileText,
  'sticky-note': StickyNote,
  'code-2': Code2,
  palette: Palette,
  braces: Braces,
  server: Server,
  database: Database,
  terminal: Terminal,
  chart: BarChart3,
}

export function ToolGlyph({
  name,
  className = 'h-4 w-4',
}: {
  name: string
  className?: string
}) {
  const Icon = glyphs[name.toLowerCase()] ?? Sparkles
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />
}
