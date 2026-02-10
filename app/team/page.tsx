"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail } from "lucide-react"

export default function TeamPage() {
  const leadership = [
    {
      name: "Алексей Иванов",
      role: "CEO & Founder",
      bio: "15+ лет в IT. Визионер, стратег.",
    },
    {
      name: "Мария Петрова",
      role: "CTO",
      bio: "Эксперт Cloud Architecture.",
    },
    {
      name: "Дмитрий Сидоров",
      role: "Head of Design",
      bio: "UI/UX евангелист.",
    },
  ]

  const departments = [
    { name: "Frontend", count: 8 },
    { name: "Backend", count: 6 },
    { name: "Mobile", count: 5 },
    { name: "QA & DevOps", count: 4 },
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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Команда</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Талантливые люди, объединенные общей целью — создавать лучшие продукты.
          </p>
        </motion.div>

        {/* Leadership */}
        <div className="grid md:grid-cols-3 gap-8 mb-32 max-w-5xl mx-auto">
          {leadership.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="w-32 h-32 mx-auto rounded-full bg-secondary mb-6 overflow-hidden border-2 border-border group-hover:border-primary transition-colors duration-300 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Placeholder for avatar */}
                <div className="flex items-center justify-center h-full text-2xl font-bold text-muted-foreground">
                  {person.name[0]}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{person.name}</h3>
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wide">{person.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{person.bio}</p>
              
              <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                <Linkedin className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                <Github className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                <Mail className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Departments Stats */}
        <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-3xl p-12 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold mb-2 text-foreground">{dept.count}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{dept.name}</div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
