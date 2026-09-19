"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import Image from "next/image"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Our Work", href: "/our-work" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  } 

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-xl border-b border-border shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8 ">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <Image
                src="/ED-Logo.png"
                alt="Exista Digital Logo"
                width={130}
                height={80}
                priority
                className="inline-block w-auto h-auto py-2"
              />
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex lg:gap-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive(item.href)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
            >
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Hamburger */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="relative -m-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full p-2.5 text-foreground transition-colors hover:bg-secondary"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open main menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          style={{ animation: "fadeIn 0.2s ease" }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer */}
          <div
            className="absolute right-0 top-0 h-full w-[min(320px,85vw)] bg-background border-l border-border shadow-2xl flex flex-col"
            style={{ animation: "slideIn 0.25s cubic-bezier(0.32, 0.72, 0, 1)" }}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <Image
                  src="/ED-Logo.png"
                  alt="Exista Digital Logo"
                  width={120}
                  height={64}
                  className="inline-block w-auto h-auto"
                />
              </Link>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col gap-1 px-4 py-6 flex-1">
              {navigation.map((item, i) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ animationDelay: `${i * 40 + 60}ms` }}
                  className={`group flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-150
                    ${
                      isActive(item.href)
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-secondary"
                    }`}
                >
                  <span>{item.name}</span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-150 ${
                      isActive(item.href)
                        ? "text-primary opacity-100"
                        : "opacity-0 group-hover:opacity-50 group-hover:translate-x-0.5"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="px-4 pb-8 pt-2 border-t border-border">
              <Button
                asChild
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 h-11 text-base"
              >
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}