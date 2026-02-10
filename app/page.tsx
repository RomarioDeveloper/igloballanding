"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  Code2,
  Smartphone,
  Cloud,
  Shield,
  Zap,
  Users,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Globe,
  MonitorCheck,
  Cpu,
} from "lucide-react"

// Staggered Animations Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 20,
    },
  },
}

export default function HomePage() {
  const services = [
    {
      icon: Code2,
      title: "Веб-разработка",
      description: "Создаем масштабируемые и производительные веб-приложения, используя передовые технологии React и Next.js.",
    },
    {
      icon: Smartphone,
      title: "Мобильные приложения",
      description: "Разрабатываем интуитивные и быстрые мобильные приложения для iOS и Android с нативным качеством.",
    },
    {
      icon: Cloud,
      title: "Облачная инфраструктура",
      description: "Проектируем надежные облачные решения на AWS, Azure и Google Cloud для максимальной доступности.",
    },
    {
      icon: Shield,
      title: "Кибербезопасность",
      description: "Обеспечиваем защиту данных и инфраструктуры, следуя строгим международным стандартам безопасности.",
    },
  ]

  const features = [
    {
      icon: Zap,
      title: "Скорость и Производительность",
      description: "Оптимизированный код и современные архитектуры.",
    },
    {
      icon: Users,
      title: "Команда Экспертов",
      description: "Специалисты с опытом работы в ведущих IT-компаниях.",
    },
    {
      icon: Globe,
      title: "Глобальный Охват",
      description: "Проекты, работающие по всему миру без сбоев.",
    },
    {
      icon: MonitorCheck,
      title: "Адаптивный Дизайн",
      description: "Идеальное отображение на любых устройствах.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/20">
      
      {/* Background Grid - Minimalist & Techy */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border backdrop-blur-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-medium tracking-wide uppercase text-muted-foreground">Резидент Astanahub</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
            >
              Создаем <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">Будущее</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/50">Цифровых Решений</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed"
            >
              Мы превращаем сложные идеи в элегантные, масштабируемые продукты. 
              Инновации, качество и стиль в каждой строчке кода.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/contact">
                <Button size="lg" className="h-12 px-8 text-base rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 text-primary-foreground">
                  Начать проект
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="ghost" size="lg" className="h-12 px-8 text-base rounded-full hover:bg-secondary/50 text-foreground border border-transparent hover:border-border transition-all duration-300">
                  Наши работы
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section - Clean Cards */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Наши Компетенции</h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Полный цикл разработки цифровых продуктов: от идеи до запуска и масштабирования.
              </p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="rounded-full border-primary/20 hover:bg-primary/10 hover:text-primary group">
                Все услуги
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="group h-full p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Minimalist List */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Почему I-Global?</h2>
              <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
                Мы не просто пишем код. Мы создаем экосистемы, которые работают на ваш бизнес. 
                Наш подход основан на данных, дизайне и передовых технологиях.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <motion.div 
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="mt-1">
                      <div className="p-2 rounded-lg bg-primary/5 text-primary">
                        <feature.icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent rounded-[2rem] blur-3xl -z-10"></div>
              <div className="relative bg-card/30 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-12 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                  <Cpu className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <div className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-4">
                    50+
                  </div>
                  <div className="text-xl text-primary font-medium mb-8">Успешных проектов</div>
                  
                  <div className="space-y-4">
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "95%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-primary"
                      />
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Удовлетворенность клиентов</span>
                      <span>98%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats / Numbers - Clean Grid */}
      <section className="py-20 border-y border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "3+", label: "Года опыта" },
              { value: "20+", label: "Экспертов" },
              { value: "100%", label: "Соблюдение сроков" },
              { value: "24/7", label: "Поддержка" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalist */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-primary/10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
              Готовы начать?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Давайте обсудим ваш проект. Мы поможем выбрать правильные технологии и стратегию для вашего успеха.
            </p>
            <Link href="/contact">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-2xl shadow-primary/20 bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105">
                Обсудить проект
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
