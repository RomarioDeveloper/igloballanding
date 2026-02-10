"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Target,
  Eye,
  Award,
  Users,
  TrendingUp,
  Lightbulb,
  Heart,
  Rocket,
  CheckCircle2,
} from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Инновации",
      description: "Постоянный поиск новых технологий и подходов.",
    },
    {
      icon: Heart,
      title: "Качество",
      description: "Безупречный код и внимание к деталям.",
    },
    {
      icon: Users,
      title: "Команда",
      description: "Сила в единстве и профессионализме.",
    },
    {
      icon: Rocket,
      title: "Эффективность",
      description: "Результат, превосходящий ожидания.",
    },
  ]

  const milestones = [
    { year: "2019", title: "Основание", description: "Начало пути в IT-индустрии." },
    { year: "2021", title: "Astanahub", description: "Получение статуса резидента." },
    { year: "2023", title: "Глобализация", description: "Выход на международный рынок." },
    { year: "2024", title: "50+ Проектов", description: "Масштабирование и рост." },
  ]

  return (
    <div className="min-h-screen pt-20 pb-20 overflow-hidden bg-background text-foreground selection:bg-primary/20">
      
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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">О компании</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Мы — архитекторы цифрового будущего. Наша миссия — создавать технологии, которые меняют мир к лучшему.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm"
          >
            <Target className="w-12 h-12 text-primary mb-6" />
            <h2 className="text-2xl font-bold mb-4">Миссия</h2>
            <p className="text-muted-foreground leading-relaxed">
              Помогать бизнесу достигать новых высот через инновационные технологические решения. 
              Мы строим мосты между идеями и их воплощением в цифровой реальности.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm"
          >
            <Eye className="w-12 h-12 text-primary mb-6" />
            <h2 className="text-2xl font-bold mb-4">Видение</h2>
            <p className="text-muted-foreground leading-relaxed">
              Стать глобальным лидером в разработке программного обеспечения, задавая новые стандарты качества и инноваций в индустрии.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-tight">Ценности</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl border border-border/30 hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline - Minimalist */}
        <div className="max-w-4xl mx-auto mb-32">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center tracking-tight">История Успеха</h2>
          <div className="relative border-l border-border/50 ml-4 md:ml-0 md:pl-8 space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="absolute -left-[5px] md:-left-[37px] top-2 w-3 h-3 rounded-full bg-primary border-4 border-background" />
                <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-baseline">
                  <span className="text-2xl font-bold text-primary w-24">{milestone.year}</span>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Astanahub Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-primary/5 border border-primary/10 p-8 md:p-12 text-center"
        >
          <Award className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Резидент Astanahub</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Мы гордимся быть частью крупнейшего технопарка IT-стартапов в Центральной Азии. 
            Это подтверждение нашей надежности и инновационного потенциала.
          </p>
          <div className="flex justify-center gap-8 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Инновации</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Поддержка</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Развитие</span>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
