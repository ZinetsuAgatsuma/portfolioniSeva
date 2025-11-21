"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface DataTableProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function DataTable({ children, className, ...props }: DataTableProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      {/* Mobile: Horizontal scroll with indicators */}
      <div className="md:hidden">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="min-w-full">{children}</div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <p className="text-xs text-muted-foreground mt-2 text-center">Swipe left/right to view more columns</p>
      </div>

      {/* Desktop: Normal table */}
      <div className="hidden md:block">{children}</div>
    </div>
  )
}

interface ResponsiveTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode
}

export function ResponsiveTable({ children, className, ...props }: ResponsiveTableProps) {
  return (
    <table className={cn("w-full caption-bottom text-sm", className)} {...props}>
      {children}
    </table>
  )
}
