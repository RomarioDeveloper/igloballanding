"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Проверка на мобильные устройства
    if (typeof window !== "undefined") {
      setIsMobile(window.matchMedia("(hover: none) and (pointer: coarse)").matches)
    }
    
    if (isMobile) return

    const canvas = canvasRef.current
    const cursor = cursorRef.current
    if (!canvas || !cursor) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    
    let mouseX = -100
    let mouseY = -100

    // Цвета для частиц (Blue, Purple, Pink, White)
    const particleColors = ["#60A5FA", "#A78BFA", "#F472B6", "#FFFFFF"]

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      life: number

      constructor(x: number, y: number) {
        this.x = x
        this.y = y
        this.size = Math.random() * 4 + 1 // Размер от 1 до 5px
        
        // Случайный угол разлета
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 1.5 // Скорость разлета
        
        this.speedX = Math.cos(angle) * speed
        this.speedY = Math.sin(angle) * speed
        
        this.color = particleColors[Math.floor(Math.random() * particleColors.length)]
        this.life = 1.0 // Жизнь от 1.0 до 0.0
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.life -= 0.02 // Скорость угасания
        this.size *= 0.96 // Скорость уменьшения
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color
        ctx.globalAlpha = Math.max(0, this.life)
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      
      // Обновляем позицию DOM курсора (мгновенно)
      if (cursor) {
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      // Спавним частицы (2-3 штуки за движение)
      for (let i = 0; i < 2; i++) {
        particles.push(new Particle(mouseX, mouseY))
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Обновляем и рисуем частицы
      for (let i = 0; i < particles.length; i++) {
        particles[i].update()
        particles[i].draw(ctx)
        
        // Удаляем мертвые частицы
        if (particles[i].life <= 0 || particles[i].size < 0.1) {
          particles.splice(i, 1)
          i--
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", onMouseMove)
    
    resizeCanvas()
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", onMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <style jsx global>{`
        /* Скрываем системный курсор на десктопе */
        @media (hover: hover) and (pointer: fine) {
          body, a, button, input, textarea, label, [role="button"] {
            cursor: none !important;
          }
        }
      `}</style>
      
      <div className="custom-cursor-container fixed inset-0 pointer-events-none z-[9999]">
        {/* Canvas для частиц (шлейф) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
        
        {/* Основной курсор (точка) */}
        <div 
          ref={cursorRef}
          className="absolute top-0 left-0 w-3 h-3 bg-white rounded-full mix-blend-difference shadow-[0_0_10px_rgba(255,255,255,0.8)] will-change-transform"
        />
      </div>
    </>
  )
}
