"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"

const navLinks = [
  { href: "home", labelKey: "nav.home" },
  { href: "about", labelKey: "nav.about" },
  { href: "rooms", labelKey: "nav.rooms" },
  { href: "amenities", labelKey: "nav.amenities" },
  { href: "contact", labelKey: "nav.contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollToSection("home")}
            className="font-serif text-2xl font-semibold tracking-tight text-foreground cursor-pointer"
          >
            Seaview
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {t(link.labelKey)}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Button 
              variant="default" 
              size="sm" 
              className="cursor-pointer"
              onClick={() => scrollToSection("contact")}
            >
              {t("nav.book")}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left cursor-pointer"
                >
                  {t(link.labelKey)}
                </button>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <LanguageSwitcher />
                <Button 
                  variant="default" 
                  size="sm" 
                  className="w-fit cursor-pointer"
                  onClick={() => scrollToSection("contact")}
                >
                  {t("nav.book")}
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
