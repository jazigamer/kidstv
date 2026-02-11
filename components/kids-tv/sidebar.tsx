"use client"

import { Star, Baby, Church, BookOpen, Library, Music, Heart, Palette, GraduationCap, X } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Category } from "@/lib/videos-data"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Star,
  Baby,
  Church,
  BookOpen,
  Library,
  Music,
  Heart,
  Palette,
  GraduationCap,
}

interface SidebarProps {
  categories: Category[]
  activeCategory: string
  onCategoryChange: (id: string) => void
  videoCounts: Record<string, number>
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({
  categories,
  activeCategory,
  onCategoryChange,
  videoCounts,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="button"
          tabIndex={0}
          aria-label="Fechar menu"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-72 bg-card border-r border-border flex flex-col transition-transform duration-300 lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] lg:translate-x-0 lg:z-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border lg:hidden">
          <span className="font-display text-base font-bold text-foreground">
            Categorias
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted hover:bg-destructive/20 hover:text-destructive transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category list */}
        <nav
          className="flex-1 overflow-y-auto p-3 flex flex-col gap-1"
          aria-label="Categorias de videos"
        >
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Star
            const isActive = activeCategory === category.id
            const count = videoCounts[category.id] ?? 0

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  onCategoryChange(category.id)
                  onClose()
                }}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all group w-full",
                  isActive
                    ? "bg-primary/15 text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-9 h-9 rounded-lg transition-colors shrink-0",
                    isActive ? "bg-primary/20" : "bg-muted group-hover:bg-muted"
                  )}
                  style={
                    isActive
                      ? { backgroundColor: `${category.color}20` }
                      : undefined
                  }
                >
                  <Icon
                    className="w-[18px] h-[18px]"
                    style={isActive ? { color: category.color } : undefined}
                  />
                </div>

                <span className="flex-1 text-sm font-semibold truncate">
                  {category.name}
                </span>

                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full shrink-0",
                    isActive
                      ? "text-accent-foreground bg-accent"
                      : "text-muted-foreground bg-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom info */}
        <div className="p-4 border-t border-border">
          <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
            Conteudo 100% seguro e educativo para criancas
          </p>
        </div>
      </aside>
    </>
  )
}
