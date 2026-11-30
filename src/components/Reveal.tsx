'use client'

import { useEffect, useRef } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
}

export default function Reveal({ children, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    const mostrar = () => nodo.classList.add('is-in')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      mostrar()
      return
    }
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada?.isIntersecting) return
        mostrar()
        observer.disconnect()
      },
      { threshold: 0.16 },
    )
    observer.observe(nodo)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </div>
  )
}
