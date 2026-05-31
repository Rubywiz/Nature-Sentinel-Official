"use client"

import { useEffect, useRef, useState } from "react"

interface BotswanaMapProps {
  className?: string
}

// Botswana district coordinates (approximate centers)
const districts = [
  { name: "Ghanzi", lat: -21.7, lng: 21.7, active: true },
  { name: "Kgalagadi", lat: -24.5, lng: 21.5, active: true },
  { name: "Kweneng", lat: -23.8, lng: 25.0, active: true },
  { name: "Central", lat: -22.0, lng: 27.5, active: true },
  { name: "Southern", lat: -24.5, lng: 25.5, active: false },
  { name: "North-West", lat: -19.5, lng: 25.0, active: false },
  { name: "Chobe", lat: -18.5, lng: 25.0, active: false },
  { name: "North-East", lat: -20.5, lng: 27.5, active: false },
  { name: "South-East", lat: -24.8, lng: 25.9, active: false },
  { name: "Kgatleng", lat: -24.2, lng: 26.5, active: false },
]

export function BotswanaMap({ className }: BotswanaMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null)

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width } = containerRef.current.getBoundingClientRect()
        const height = Math.min(width * 0.75, 600)
        setDimensions({ width, height })
      }
    }
    updateDimensions()
    window.addEventListener("resize", updateDimensions)
    return () => window.removeEventListener("resize", updateDimensions)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { width, height } = dimensions
    const dpr = window.devicePixelRatio || 1
    
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Map bounds for Botswana and surroundings
    const mapBounds = {
      minLat: -27,
      maxLat: -17,
      minLng: 19,
      maxLng: 30,
    }

    // Convert lat/lng to canvas coordinates
    const toCanvas = (lat: number, lng: number): [number, number] => {
      const x = ((lng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * width
      const y = ((mapBounds.maxLat - lat) / (mapBounds.maxLat - mapBounds.minLat)) * height
      return [x, y]
    }

    // Botswana approximate outline points
    const botswanaOutline = [
      [-18.0, 21.0], [-18.0, 25.5], [-18.5, 25.5], [-19.0, 25.2],
      [-19.5, 25.5], [-20.0, 25.3], [-20.5, 25.5], [-21.0, 25.0],
      [-21.5, 27.5], [-22.0, 27.5], [-22.5, 27.2], [-22.5, 28.0],
      [-23.0, 28.5], [-23.5, 28.2], [-24.0, 28.0], [-24.5, 27.5],
      [-25.0, 27.0], [-25.5, 26.5], [-26.0, 25.5], [-26.5, 25.0],
      [-26.0, 24.5], [-25.5, 24.0], [-25.0, 23.0], [-24.5, 22.0],
      [-24.0, 21.5], [-23.5, 21.0], [-23.0, 20.5], [-22.5, 20.0],
      [-22.0, 20.5], [-21.5, 20.2], [-21.0, 20.0], [-20.5, 20.5],
      [-20.0, 21.0], [-19.5, 21.2], [-19.0, 21.0], [-18.5, 21.2],
      [-18.0, 21.0]
    ]

    // Draw surrounding countries as faint dots
    const surroundingPoints: [number, number][] = []
    for (let lat = mapBounds.maxLat; lat >= mapBounds.minLat; lat -= 0.3) {
      for (let lng = mapBounds.minLng; lng <= mapBounds.maxLng; lng += 0.3) {
        // Check if point is outside Botswana (rough check)
        const inBotswana = lat > -27 && lat < -17 && lng > 19.5 && lng < 29 &&
          !(lat > -18.5 && lng < 21) && // Cut out north-west corner
          !(lat < -25.5 && lng < 22) && // Cut out south-west corner
          !(lat < -25 && lng > 27.5) // Cut out south-east corner
        
        if (!inBotswana) {
          surroundingPoints.push([lat, lng])
        }
      }
    }

    // Draw surrounding areas as very faint dots
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)"
    surroundingPoints.forEach(([lat, lng]) => {
      const [x, y] = toCanvas(lat, lng)
      ctx.beginPath()
      ctx.arc(x, y, 1.5, 0, Math.PI * 2)
      ctx.fill()
    })

    // Draw Botswana with dots
    const botswanaDots: { x: number; y: number; active: boolean }[] = []
    
    for (let lat = -17.5; lat >= -26.5; lat -= 0.25) {
      for (let lng = 19.5; lng <= 29; lng += 0.25) {
        // Simple point-in-polygon check for Botswana shape
        const isInBotswana = isPointInPolygon(lat, lng, botswanaOutline)
        
        if (isInBotswana) {
          const [x, y] = toCanvas(lat, lng)
          
          // Check if in active district
          const isActive = districts.some(d => {
            if (!d.active) return false
            const dist = Math.sqrt(Math.pow(lat - d.lat, 2) + Math.pow(lng - d.lng, 2))
            return dist < 2.5 // Active region radius
          })
          
          botswanaDots.push({ x, y, active: isActive })
        }
      }
    }

    // Draw inactive Botswana dots
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)"
    botswanaDots.filter(d => !d.active).forEach(({ x, y }) => {
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    })

    // Draw active Botswana dots (highlighted regions)
    botswanaDots.filter(d => d.active).forEach(({ x, y }) => {
      // Glow effect
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 4)
      gradient.addColorStop(0, "rgba(34, 197, 94, 0.8)")
      gradient.addColorStop(0.5, "rgba(34, 197, 94, 0.4)")
      gradient.addColorStop(1, "rgba(34, 197, 94, 0)")
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()

      // Core dot
      ctx.fillStyle = "#22c55e"
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    })

    // Draw district labels for active districts
    ctx.font = "11px system-ui, sans-serif"
    ctx.textAlign = "center"
    districts.filter(d => d.active).forEach(d => {
      const [x, y] = toCanvas(d.lat, d.lng)
      ctx.fillStyle = "rgba(34, 197, 94, 0.9)"
      ctx.fillText(d.name, x, y - 12)
    })

  }, [dimensions])

  // Simple point-in-polygon algorithm
  function isPointInPolygon(lat: number, lng: number, polygon: number[][]): boolean {
    let inside = false
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [yi, xi] = polygon[i]
      const [yj, xj] = polygon[j]
      
      if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
        inside = !inside
      }
    }
    return inside
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-auto"
      />
      <div className="absolute bottom-4 left-4 flex items-center gap-6 text-xs text-[#A7ABB3]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>Active / Target Areas</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span>Botswana</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span>Surrounding Region</span>
        </div>
      </div>
    </div>
  )
}
