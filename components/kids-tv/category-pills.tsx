"use client"

import { Star, Baby, Church, BookOpen, Library, Music, Heart, Palette, GraduationCap } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Category } from "@/lib/videos-data"
import { cn } from "@/lib/utils"
import { useRef } from "react"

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

interface CategoryPillsProps {
  categories: Category[]
  activeCategory: string
  onCategoryChange: (id: string) => void
}

export function CategoryPills({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryPillsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div className="lg:hidden overflow-hidden">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide"
        style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
      >
        {categories.map((category) => {
          const Icon = iconMap[category.icon] || Star
          const isActive = activeCategory === category.id

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "flex items-center gap-2 px-3.5 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-all shrink-0 border",
                isActive
                  ? "border-primary/30 text-foreground"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground/30"
              )}
              style={
                isActive
                  ? {
                      backgroundColor: `${category.color}15`,
                      borderColor: `${category.color}40`,
                      color: category.color,
                    }
                  : undefined
              }
            >
              <Icon className="w-4 h-4" />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
