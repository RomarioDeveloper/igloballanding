"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowUpRight } from "lucide-react"

export default function PortfolioPage() {
  const projects = [
    {
      title: "E-commerce Платформа",
      category: "Retail",
      description: "Масштабируемый маркетплейс с высокой нагрузкой. Интеграция платежных систем, умный поиск и персонализация.",
      technologies: ["Next.js", "PostgreSQL", "AWS"],
      imageGradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Корпоративный CRM",
      category: "Enterprise",
      description: "Система управления клиентами и продажами для крупного холдинга. Автоматизация 80% рутинных процессов.",
      technologies: ["React", "Python", "Redis"],
      imageGradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "EdTech Платформа",
      category: "Education",
      description: "Образовательный портал с видеоуроками, тестированием и геймификацией процесса обучения.",
      technologies: ["Vue.js", "Laravel", "MySQL"],
      imageGradient: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "FinTech Приложение",
      category: "Finance",
      description: "Мобильное приложение для инвестиций. Аналитика портфеля, графики в реальном времени и безопасность.",
      technologies: ["React Native", "FastAPI"],
      imageGradient: "from-orange-500/20 to-red-500/20",
    },
    {
      title: "Travel Booking",
      category: "Travel",
      description: "Агрегатор туров и авиабилетов. Сложная фильтрация и интеграция с глобальными системами бронирования.",
      technologies: ["Next.js", "GraphQL"],
      imageGradient: "from-indigo-500/20 to-blue-500/20",
    },
    {
      title: "IoT Dashboard",
      category: "Industry 4.0",
      description: "Панель управления промышленным оборудованием. Мониторинг датчиков и предиктивная аналитика.",
      technologies: ["Angular", "Java", "Docker"],
      imageGradient: "from-yellow-500/20 to-orange-500/20",
    },
  ]

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background text-foreground overflow-hidden">
      
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Портфолио</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Избранные проекты, демонстрирующие наш опыт и подход к решению сложных задач.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary/30 border border-border/50 mb-6">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.imageGradient} opacity-50 group-hover:opacity-70 transition-opacity duration-500`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-foreground/10 group-hover:text-foreground/20 transition-colors duration-500 select-none">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:text-primary cursor-pointer transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <Badge variant="secondary" className="font-normal text-xs">{project.category}</Badge>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs font-medium text-muted-foreground/80 bg-secondary/30 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Load More Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Button variant="outline" size="lg" className="rounded-full px-8 border-primary/20 hover:bg-primary/5 hover:text-primary">
            Показать еще проекты
          </Button>
        </motion.div>

      </div>
    </div>
  )
}
