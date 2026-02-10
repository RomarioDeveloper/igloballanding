"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Code2,
  Smartphone,
  Cloud,
  Shield,
  Database,
  Palette,
  Globe,
  Bot,
  Cpu,
  BarChart,
  Settings,
  Headphones,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

export default function ServicesPage() {
  const mainServices = [
    {
      id: "web",
      icon: Code2,
      title: "Веб-разработка",
      description: "Создание современных веб-приложений и сайтов любой сложности.",
      features: [
        "Single Page Applications (SPA)",
        "Progressive Web Apps (PWA)",
        "E-commerce платформы",
        "Корпоративные порталы",
      ],
      technologies: ["React", "Next.js", "Vue.js", "Node.js", "TypeScript"],
    },
    {
      id: "mobile",
      icon: Smartphone,
      title: "Мобильная разработка",
      description: "Кроссплатформенные и нативные мобильные приложения.",
      features: [
        "iOS и Android приложения",
        "Кроссплатформенная разработка",
        "UI/UX дизайн",
        "Публикация в сторах",
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
    },
    {
      id: "cloud",
      icon: Cloud,
      title: "Облачные решения",
      description: "Масштабируемая инфраструктура и DevOps.",
      features: [
        "Миграция в облако",
        "Настройка CI/CD",
        "Контейнеризация",
        "Мониторинг 24/7",
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
    },
    {
      id: "security",
      icon: Shield,
      title: "Информационная безопасность",
      description: "Защита данных и соответствие стандартам.",
      features: [
        "Аудит безопасности",
        "Penetration testing",
        "Защита от DDoS",
        "SSL/TLS сертификаты",
      ],
      technologies: ["OAuth", "JWT", "WAF", "Firewall"],
    },
  ]

  const additionalServices = [
    { icon: Database, title: "Базы данных", description: "Проектирование и оптимизация." },
    { icon: Palette, title: "UI/UX дизайн", description: "Интерфейсы, которые продают." },
    { icon: Globe, title: "SEO", description: "Продвижение в поисковиках." },
    { icon: Bot, title: "AI & ML", description: "Искусственный интеллект." },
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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Услуги</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Комплексные IT-решения для трансформации вашего бизнеса. 
            Мы берем на себя техническую часть, чтобы вы могли сосредоточиться на росте.
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="space-y-24 mb-32">
          {mainServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 space-y-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{service.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-secondary/50 border border-border text-xs font-medium text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/80 to-secondary/20 border border-white/10 shadow-2xl">
                  {/* Abstract visualization placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <service.icon className="w-32 h-32 text-muted-foreground" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mb-32">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-tight">Дополнительно</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <service.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-primary text-primary-foreground p-12 text-center relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Начнем работу?</h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Свяжитесь с нами для бесплатной консультации. Мы подберем оптимальное решение для вашей задачи.
            </p>
            <Button size="lg" variant="secondary" className="rounded-full px-8 h-12 text-base font-semibold hover:scale-105 transition-transform">
              Обсудить проект
            </Button>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
        </motion.div>

      </div>
    </div>
  )
}
