"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { PawPrint, Trees, Satellite, Menu, X, ChevronDown, Phone, Mail, Radio } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState("0")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const numericStr = value.replace(/[^0-9.]/g, "")
          const targetNum = Number.parseFloat(numericStr)
          const unit = value.replace(/[0-9.]/g, "")

          let current = 0
          const increment = targetNum / 60
          const interval = setInterval(() => {
            current += increment
            if (current >= targetNum) {
              setDisplayValue(`${targetNum}${unit}`)
              clearInterval(interval)
            } else {
              setDisplayValue(`${current.toFixed(1)}${unit}`.replace(".0", ""))
            }
          }, 16)

          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div className="text-8xl" ref={ref}>
      {displayValue}
    </div>
  )
}

export default function TerraPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [selectedFeature, setSelectedFeature] = useState(0)
  const [imageFade, setImageFade] = useState(true)
  const [autoRotationKey, setAutoRotationKey] = useState(0)
  const [dynamicWordIndex, setDynamicWordIndex] = useState(0)
  const [wordFade, setWordFade] = useState(true)
  const [dashboardScrollOffset, setDashboardScrollOffset] = useState(0)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver>(null)

  const dynamicWords = ["livestock", "herds", "animals", "cattle", "farms", "wildlife", "grazing"]

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordFade(false)
      setTimeout(() => {
        setDynamicWordIndex((prev) => (prev + 1) % dynamicWords.length)
        setWordFade(true)
      }, 300)
    }, 3000)

    return () => clearInterval(wordInterval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)

      if (dashboardRef.current) {
        const dashboardRect = dashboardRef.current.getBoundingClientRect()
        const viewportHeight = window.innerHeight

        const rotationStart = viewportHeight * 0.8
        const rotationEnd = viewportHeight * 0.2

        if (dashboardRect.top >= rotationStart) {
          setDashboardScrollOffset(0)
        } else if (dashboardRect.top <= rotationEnd) {
          setDashboardScrollOffset(15)
        } else {
          const scrollRange = rotationStart - rotationEnd
          const currentProgress = rotationStart - dashboardRect.top
          const rotationProgress = currentProgress / scrollRange
          const tiltAngle = rotationProgress * 15
          setDashboardScrollOffset(tiltAngle)
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsLoaded(true)

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  useEffect(() => {
    const featuresCount = 4

    const interval = setInterval(() => {
      setImageFade(false)
      setTimeout(() => {
        setSelectedFeature((prev) => (prev + 1) % featuresCount)
        setImageFade(true)
      }, 300)
    }, 6000)

    return () => clearInterval(interval)
  }, [autoRotationKey])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="relative min-h-screen bg-[#0B0C0F] text-[#F2F3F5] overflow-x-hidden">
      <header className="fixed top-6 left-6 md:w-auto md:right-auto right-6 z-40 border border-white/10 backdrop-blur-md bg-[#0B0C0F]/80 rounded-[16px]">
        <div className="w-full mx-auto px-6">
          <div className="flex items-center gap-6 md:h-14 h-14">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-lg md:text-xl font-semibold font-mono hover:text-green-400 transition-colors duration-300"
            >
              NATURE SENTINEL
            </button>

            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("metrics")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Impact
              </button>
              <button
                onClick={() => scrollToSection("map")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("narrative")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Technology
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Contact
              </button>
            </nav>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden ml-auto p-2 hover:bg-white/5 rounded-lg transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 bg-[#0B0C0F]/95 backdrop-blur-md z-50 flex flex-col items-start justify-end pb-20 pt-20 px-6">
          <div className="flex flex-col gap-8 items-start text-left w-full">
            <button
              onClick={() => scrollToSection("metrics")}
              className="font-serif text-5xl md:text-7xl font-light text-[#F2F3F5] hover:text-green-400 transition-colors duration-300"
            >
              Impact
            </button>
            <button
              onClick={() => scrollToSection("map")}
              className="font-serif text-5xl md:text-7xl font-light text-[#F2F3F5] hover:text-green-400 transition-colors duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("narrative")}
              className="font-serif text-5xl md:text-7xl font-light text-[#F2F3F5] hover:text-green-400 transition-colors duration-300"
            >
              Technology
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="font-serif text-5xl md:text-7xl font-light text-[#F2F3F5] hover:text-green-400 transition-colors duration-300"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="font-serif text-5xl md:text-7xl font-light text-[#F2F3F5] hover:text-green-400 transition-colors duration-300"
            >
              Contact
            </button>
          </div>
        </div>
      )}

      <section
        ref={heroRef}
        className={`relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 md:pt-32 md:pb-24 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${isLoaded ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
        style={{
          backgroundImage: `url('/hero-landscape.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            backgroundImage: `url('/hero-landscape.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/70 to-transparent pointer-events-none" />

        <div
          className="max-w-[1120px] w-full mx-auto relative z-10"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        >
          <div className="text-center mb-8 md:mb-12">
            <h1 className="font-serif text-[44px] leading-[1.1] md:text-[72px] md:leading-[1.05] font-medium mb-6 text-balance">
              <span
                className={`block stagger-reveal text-7xl font-light transition-all duration-500 md:text-8xl ${
                  wordFade ? "opacity-100 blur-0" : "opacity-0 blur-lg"
                }`}
              >
                Protect <AnimatedText key={dynamicWordIndex} text={dynamicWords[dynamicWordIndex]} delay={0} />
              </span>
              <span className="block stagger-reveal text-7xl font-light md:text-8xl" style={{ animationDelay: "90ms" }}>
                at scale
              </span>
            </h1>
            <p
              className="text-[#A7ABB3] text-base md:text-lg max-w-[520px] mx-auto mb-8 leading-relaxed stagger-reveal text-white"
              style={{ animationDelay: "180ms" }}
            >
              Smart livestock monitoring for African farmers. Real-time health data, location tracking, and early disease detection.
            </p>
            <div className="stagger-reveal flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: "270ms" }}>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="glass-button px-8 py-6 text-base rounded-full bg-green-600/80 border border-green-500/50 hover:bg-green-500/90 hover:border-green-400/70 transition-all duration-300 text-white"
              >
                Partner With Us
              </Button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="glass-button px-8 py-6 text-base rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-white"
              >
                Request a Demo
              </Button>
            </div>
          </div>

          <div className="mt-12 md:mt-20 stagger-reveal" style={{ animationDelay: "360ms" }} ref={dashboardRef}>
            <div style={{ perspective: "1200px" }}>
              <div
                className="relative aspect-[16/10] md:aspect-[16/9] rounded-[24px] overflow-hidden"
                style={{
                  transform: `rotateX(${dashboardScrollOffset}deg)`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.05s linear",
                }}
              >
                <img
                  src="/cattle-grazing-collars.png"
                  alt="Cattle with Nature Sentinel smart collars grazing at golden hour"
                  className="object-cover dashboard-image w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 border-y border-white/5 bg-[#0B0C0F] overflow-hidden md:py-8 md:pt-8 md:pb-4">
        <div className="w-full max-w-[1120px] mx-auto px-4">
          <p className="text-center text-xs md:text-sm uppercase tracking-[0.2em] text-[#A7ABB3] mb-8">
            Built in partnership with leading research and innovation institutions
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
            <div className="text-center">
              <div className="text-lg md:text-xl font-semibold text-[#F2F3F5] mb-1">BUAN</div>
              <div className="text-xs text-[#A7ABB3]">Botswana University of Agriculture<br />and Natural Resources</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-lg md:text-xl font-semibold text-[#F2F3F5] mb-1">MIT</div>
              <div className="text-xs text-[#A7ABB3]">Kuo Sharper Fellowship</div>
            </div>
          </div>
        </div>
      </section>

      <section id="metrics" className="relative py-20 md:py-32 px-4 animate-on-scroll md:pt-24 md:pb-20">
        <div className="max-w-[1120px] w-full mx-auto">
          <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 md:mb-8 text-center text-balance">
            Current{" "}
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #22c55e 0%, #86efac 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Milestones
            </span>
          </h2>

          <p className="text-[#A7ABB3] text-sm md:text-base mb-12 md:mb-16 text-center max-w-[600px] mx-auto leading-relaxed">
            Building the foundation for livestock intelligence across Southern Africa.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-[800px] mx-auto">
            {[
              { label: "PILOT PARTNER", value: "1", desc: "Commercial livestock operation, Botswana", color: "green" },
              { label: "ACADEMIC PARTNER", value: "1", desc: "Botswana University of Agriculture and Natural Resources (BUAN)", color: "green" },
              { label: "DEVELOPMENT STAGE", value: "Prototype", desc: "Hardware and firmware complete", color: "green" },
              { label: "SEEKING", value: "Active", desc: "Pilot Partners and Seed Funding", color: "green" },
            ].map((metric, i) => (
              <div
                key={i}
                className="p-6 md:p-10 text-center border border-white/10 border-t-0 border-b border-l-0 border-r-0 md:py-10 md:pb-20"
              >
                <div
                  className={`text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-4 flex items-center justify-center gap-2`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
                  {metric.label}
                </div>
                <div className="font-serif text-[48px] md:text-[72px] leading-none font-medium">
                  {metric.value}
                </div>
                <div className="text-[11px] md:text-xs text-[#A7ABB3] mt-3">{metric.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="map" className="relative py-20 md:py-32 animate-on-scroll bg-[#0B0C0F]">
        <div className="text-center mb-12 md:mb-16 px-4">
          <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            REGIONAL COVERAGE
          </div>
          <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
            Pilot Operations Across Southern Africa
          </h2>
          <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
            Starting in Botswana with confirmed partnerships, expanding across the region
          </p>
        </div>

        <div className="w-full">
          <img
            src="/world-dot-map.png"
            alt="World map showing Southern Africa coverage"
            className="w-full h-auto"
          />
        </div>
      </section>

      <section id="narrative" className="relative py-20 md:py-32 px-4 animate-on-scroll">
        <div className="max-w-[1120px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-stretch">
            <div className="max-w-[720px]">
              <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                SMART COLLAR TECHNOLOGY
              </div>
              <h2 className="font-serif text-[36px] leading-[1.15] md:text-[56px] md:leading-[1.1] font-medium mb-8 text-balance">
                Every animal{" "}
                <span
                  className="inline-block"
                  style={{
                    background: "linear-gradient(135deg, #22c55e 0%, #86efac 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  matters
                </span>
              </h2>
              <p className="text-[#A7ABB3] text-base md:text-lg leading-relaxed mb-12">
                Our smart collar continuously monitors your livestock and sends alerts before problems escalate. 
                Works across remote grazing areas using LoRa radio frequency - no internet required in the field.
              </p>

              <div className="md:hidden mb-8">
                <div className="rounded-[24px] p-1 w-full aspect-square overflow-hidden">
                  <img
                    src={
                      [
                        "/collar-hero.png",
                        "/mobile-alert.png",
                        "/cattle-grazing-collars.png",
                        "/disease-alert-card.png",
                      ][selectedFeature] || "/placeholder.svg"
                    }
                    alt="Feature preview"
                    className={`w-full h-full object-cover rounded-[20px] transition-opacity duration-300 ${
                      imageFade ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "Smart Collar Monitoring",
                    desc: "GPS tracking, health vitals, and tamper detection in one device",
                    icon: Radio,
                    image: "/collar-hero.png",
                  },
                  {
                    title: "24/7 Real-time Alerts",
                    desc: "Instant tamper detection and theft alerts sent directly to your phone",
                    icon: Satellite,
                    image: "/mobile-alert.png",
                  },
                  {
                    title: "Live Herd Tracking",
                    desc: "Track and monitor your entire herd across grazing areas",
                    icon: PawPrint,
                    image: "/cattle-grazing-collars.png",
                  },
                  {
                    title: "Disease Prevention",
                    desc: "AI-powered disease hotspot mapping and early warning",
                    icon: Trees,
                    image: "/disease-alert-card.png",
                  },
                ].map((feature, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setImageFade(false)
                      setTimeout(() => {
                        setSelectedFeature(i)
                        setImageFade(true)
                        setAutoRotationKey((prev) => prev + 1)
                      }, 300)
                    }}
                    className={`relative w-full text-left flex gap-4 items-start p-5 transition-all duration-300 rounded-xs py-4 overflow-hidden ${
                      selectedFeature === i ? "border border-white/20" : "border border-white/10"
                    }`}
                  >
                    <feature.icon
                      className={`w-6 h-6 flex-shrink-0 mt-1 transition-colors ${
                        selectedFeature === i ? "text-green-400" : "text-green-500/60"
                      }`}
                    />
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-medium mb-1">{feature.title}</h3>
                      <p className="text-sm md:text-base text-[#A7ABB3]">{feature.desc}</p>
                    </div>
                    {selectedFeature === i && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                        <div className="h-full bg-white progress-bar" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-stretch justify-center">
              <div className="relative w-full h-full min-h-[500px]">
                {[
                  {
                    title: "Smart Collar Monitoring",
                    image: "/collar-hero.png",
                  },
                  {
                    title: "24/7 Real-time Alerts",
                    image: "/mobile-alert.png",
                  },
                  {
                    title: "Live Herd Tracking",
                    image: "/cattle-grazing-collars.png",
                  },
                  {
                    title: "Disease Prevention",
                    image: "/disease-alert-card.png",
                  },
                ].map((feature, i) => {
                  const positionInStack = (i - selectedFeature + 4) % 4
                  const isActive = positionInStack === 0

                  return (
                    <div
                      key={i}
                      className="absolute inset-0 p-1 transition-all duration-600 ease-out"
                      style={{
                        zIndex: 4 - positionInStack,
                        transform: `translateX(${positionInStack * 16}px) scale(${1 - positionInStack * 0.02})`,
                        opacity: isActive ? (imageFade ? 1 : 1) : 0.6 - positionInStack * 0.15,
                      }}
                    >
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        className="w-full h-full object-cover rounded-[20px]"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="relative py-20 md:py-32 px-4 animate-on-scroll">
        <div className="max-w-[800px] w-full mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
              Got{" "}
              <span
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #22c55e 0%, #86efac 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                questions
              </span>
              ?
            </h2>
            <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
              Everything you need to know about Nature Sentinel and our livestock monitoring technology.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "How does Nature Sentinel's collar monitoring work?",
                answer:
                  "Our smart collar uses multiple sensors including GPS, temperature, heart rate, and accelerometer to continuously monitor your livestock. Data is transmitted via LoRa radio frequency to base stations, then synced to our cloud platform accessible via phone or web.",
              },
              {
                question: "What regions does Nature Sentinel currently cover?",
                answer:
                  "We are currently piloting in Botswana with confirmed commercial livestock partnerships. We are actively seeking additional pilot partners across Southern Africa including Namibia, Zimbabwe, and South Africa.",
              },
              {
                question: "How does the disease detection system work?",
                answer:
                  "Our AI analyzes temperature, heart rate, and movement patterns to detect early signs of illness before visible symptoms appear. Combined with regional disease data, we provide predictive hotspot mapping for diseases like Foot and Mouth Disease.",
              },
              {
                question: "Do I need internet access in the field?",
                answer:
                  "No. Nature Sentinel uses LoRa radio frequency technology that works across remote grazing areas without mobile internet. Data syncs when in range of a base station or when you access the dashboard on your phone.",
              },
              {
                question: "How can farmers afford this technology?",
                answer:
                  "We are working with development organizations and microfinance institutions to make Nature Sentinel accessible. Our system also enables livestock-backed collateral verification, potentially unlocking new financing options for farmers.",
              },
              {
                question: "How can investors or partners get involved?",
                answer:
                  "We welcome pilot partnerships, investment inquiries, and research collaborations. Contact us through our form below to discuss how we can work together to protect livestock and support African farmers.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/20"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-base md:text-lg font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-[#A7ABB3] transition-transform duration-300 ${
                      openFaqIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaqIndex === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-6 text-sm md:text-base text-[#A7ABB3] leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cta"
        className="relative py-24 md:py-40 px-4 animate-on-scroll overflow-hidden pt-0"
        style={{
          backgroundImage: `url('/earth-cta.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F] via-[#0B0C0F]/60 to-transparent pointer-events-none" />
        <div className="max-w-[800px] w-full mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 rounded-full mb-8 text-xs md:text-sm text-[#A7ABB3]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            For Farmers and Investors
          </div>

          <h2 className="font-serif text-[40px] leading-[1.15] md:text-[64px] md:leading-[1.1] font-medium mb-6 text-balance">
            Protect livestock, empower farmers
          </h2>
          <p className="text-[#A7ABB3] text-base md:text-lg mb-10 leading-relaxed max-w-[560px] mx-auto">
            Join us in building accessible livestock intelligence for African farmers.
          </p>

          <Button 
            onClick={() => scrollToSection("contact")}
            className="glass-button text-base rounded-full bg-green-600/80 border border-green-500/50 hover:bg-green-500/90 hover:border-green-400/70 transition-all duration-300 text-white px-8 py-6 md:text-base"
          >
            Get Involved
          </Button>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-32 px-4 animate-on-scroll bg-[#0B0C0F]">
        <div className="max-w-[1120px] w-full mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              GET IN TOUCH
            </div>
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
              Get{" "}
              <span
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #22c55e 0%, #86efac 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Involved
              </span>
            </h2>
            <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
              Whether you are a farmer, an investor, a development organization, or a research institution - we want to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-[#A7ABB3] mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-[#F2F3F5] placeholder-[#A7ABB3]/60 focus:outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="organization" className="block text-sm text-[#A7ABB3] mb-2">Organization</label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    placeholder="Your organization"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-[#F2F3F5] placeholder-[#A7ABB3]/60 focus:outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-[#A7ABB3] mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-[#F2F3F5] placeholder-[#A7ABB3]/60 focus:outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all"
                />
              </div>
              <div>
                <label htmlFor="inquiry-type" className="block text-sm text-[#A7ABB3] mb-2">Type of Inquiry</label>
                <select
                  id="inquiry-type"
                  name="inquiry-type"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-[#F2F3F5] focus:outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23A7ABB3'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 12px center",
                    backgroundSize: "20px",
                  }}
                >
                  <option value="" className="bg-[#0B0C0F]">Select an option</option>
                  <option value="pilot" className="bg-[#0B0C0F]">Pilot Partnership</option>
                  <option value="investment" className="bg-[#0B0C0F]">Investment Inquiry</option>
                  <option value="research" className="bg-[#0B0C0F]">Research Collaboration</option>
                  <option value="general" className="bg-[#0B0C0F]">General Inquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-[#A7ABB3] mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your interest in Nature Sentinel..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-[#F2F3F5] placeholder-[#A7ABB3]/60 focus:outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all resize-none"
                />
              </div>
              <Button 
                type="submit"
                className="w-full px-8 py-4 text-base rounded-lg bg-green-600/80 border border-green-500/50 hover:bg-green-500/90 hover:border-green-400/70 transition-all duration-300 text-white"
              >
                Send Message
              </Button>
            </form>

            <div className="flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium mb-4">Contact Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-[#A7ABB3]">Phone</p>
                        <a href="tel:+26775797817" className="text-[#F2F3F5] hover:text-green-400 transition-colors">+267 757 97817</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-[#A7ABB3]">Email</p>
                        <a href="mailto:naturesentinel@outlook.com" className="text-[#F2F3F5] hover:text-green-400 transition-colors">naturesentinel@outlook.com</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 border border-white/10 rounded-xl bg-white/[0.02]">
                  <h4 className="font-medium mb-3">We welcome inquiries from:</h4>
                  <ul className="space-y-2 text-sm text-[#A7ABB3]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                      Smallholder and commercial farmers
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                      Impact investors and venture capital
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                      Agricultural development organizations
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                      Research institutions and universities
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                      Government agricultural departments
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative px-4 border-t border-white/5 py-8">
        <div className="max-w-[1120px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-12">
            <div className="flex flex-col gap-4">
              <div className="text-lg font-semibold font-mono">NATURE SENTINEL</div>
              <p className="text-xs text-[#A7ABB3] leading-relaxed">
                Precision Livestock Intelligence for African Farmers.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">Quick Links</div>
              <div className="flex flex-col gap-3">
                <button onClick={() => scrollToSection("metrics")} className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors text-left">
                  Impact
                </button>
                <button onClick={() => scrollToSection("narrative")} className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors text-left">
                  Technology
                </button>
                <button onClick={() => scrollToSection("faq")} className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors text-left">
                  FAQ
                </button>
                <button onClick={() => scrollToSection("contact")} className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors text-left">
                  Contact
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">Contact</div>
              <div className="flex flex-col gap-3">
                <a href="tel:+26775797817" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">
                  +267 757 97817
                </a>
                <a href="mailto:naturesentinel@outlook.com" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">
                  naturesentinel@outlook.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#A7ABB3]">
            <div>Nature Sentinel. Precision Livestock Intelligence for African Farmers.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#F2F3F5] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#F2F3F5] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
