"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, ArrowUp } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-background border-t border-border/50 text-muted-foreground font-light">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-8">
            <Link href="/" className="inline-block group">
              <span className="text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                I-Global Corp
              </span>
            </Link>
            <p className="text-lg leading-relaxed max-w-sm text-muted-foreground/80">
              Создаем цифровые продукты мирового уровня. Инновации, качество и дизайн в каждой детали.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Github, Twitter].map((Icon, i) => (
                <Link 
                  key={i} 
                  href="#" 
                  className="p-2 rounded-full border border-border/50 hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 tracking-wide">Компания</h4>
            <ul className="space-y-4">
              {["О нас", "Команда", "Карьера", "Блог"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-primary transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 tracking-wide">Услуги</h4>
            <ul className="space-y-4">
              {["Веб-разработка", "Мобильные приложения", "Дизайн", "Консалтинг"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-primary transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-border/50 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {currentYear} I-Global Corp. Все права защищены.</p>
          
          <div className="flex gap-8">
            <Link href="#" className="hover:text-foreground transition-colors">Приватность</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Условия</Link>
          </div>

          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 hover:text-foreground transition-colors"
          >
            Наверх
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  )
}
