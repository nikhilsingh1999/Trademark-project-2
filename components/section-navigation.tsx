"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

type Section = { title: string; id: string }
interface SectionNavigationProps {
  sections: Section[]
}

export default function SectionNavigation({ sections }: SectionNavigationProps) {
  const [activeSection, setActiveSection] = useState("")
  const observer = useRef<IntersectionObserver | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0
  }, [])

  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: "-50% 0px -50% 0px" }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.current?.observe(el)
    })

    return () => observer.current?.disconnect()
  }, [sections])

  // Scroll the nav item into view when active section changes
  useEffect(() => {
    if (activeSection && itemRefs.current[activeSection]) {
      itemRefs.current[activeSection]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      })
    }
  }, [activeSection])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
      setActiveSection(id)
    }
  }

  return (
    <nav className="sticky top-16 z-40 bg-light-orange dark:bg-deep-blue border border-brand-orange dark:border-purple-800 rounded-xl shadow-md">
      <div
        ref={scrollerRef}
        className="w-full px-4 overflow-x-auto whitespace-nowrap
                   [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <ul className="inline-flex min-w-max items-center justify-center gap-16 text-lg font-medium text-gray-700 dark:text-gray-300">
          {sections.map((section) => (
            <li key={section.id}>
              <Link href={`#${section.id}`} legacyBehavior>
                <a
                  ref={(el) => (itemRefs.current[section.id] = el)}
                  onClick={(e) => handleClick(e, section.id)}
                  className={cn(
                    "block py-2 px-4 rounded-lg transition-colors duration-200",
                    activeSection === section.id
                      ? "bg-brand-orange dark:bg-purple-800 text-deep-blue dark:text-white font-bold"
                      : "hover:bg-brand-orange/20 dark:hover:bg-purple-800/20 hover:text-deep-blue dark:hover:text-brand-orange"
                  )}
                >
                  {section.title}
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
