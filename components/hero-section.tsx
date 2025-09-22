"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  const [typedCode, setTypedCode] = useState("")
  const [isTypingComplete, setIsTypingComplete] = useState(false)

  const codeToType = `const developer = {
  name: 'Zainab Rai',
  skills: ['React','TypeScript','Node.js','Express.js','MongoDB',],
  experience: '4+ years',
  passion: 'Building amazing web experiences'
}`

  // Typing effect
  useEffect(() => {
    if (typedCode.length < codeToType.length) {
      const timeout = setTimeout(
        () => {
          setTypedCode(codeToType.slice(0, typedCode.length + 1))
        },
        Math.random() * 50 + 30,
      ) // Random typing speed for realism

      return () => clearTimeout(timeout)
    } else if (!isTypingComplete) {
      setIsTypingComplete(true)
    }
  }, [typedCode, codeToType, isTypingComplete])

  // Function to add syntax highlighting to the typed code
  const formatCode = (code: string) => {
    // Replace keywords with styled spans
    const formattedCode = code
      .replace(/(const|let|var)/g, '<span class="text-[#0a9db8]">$1</span>')
      .replace(/(['"].*?['"])/g, '<span class="text-yellow-300">$1</span>')
      .replace(/(\{|\}|\[|\]|$$|$$|,|:)/g, '<span class="text-gray-300">$1</span>')

    return formattedCode
  }

  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#0c1220] opacity-90"></div>
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#0a9db8]/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0c1220] to-transparent"></div>

        {/* Abstract background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#0a9db8]/10 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#0a9db8]/5 blur-3xl"></div>

        {/* Vector Graphics - Code Brackets */}
        <div className="absolute top-20 left-10 text-[#0a9db8]/10 hidden lg:block">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M9 22L3 12L9 2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 2L21 12L15 22"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Vector Graphics - Circuit Pattern */}
        <div className="absolute bottom-20 right-10 text-[#0a9db8]/10 hidden lg:block">
          <svg width="150" height="150" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1" />
            <path d="M12 5V3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M12 21V19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M5 12H3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M21 12H19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M16.95 7.05L18.36 5.64" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M5.64 18.36L7.05 16.95" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M16.95 16.95L18.36 18.36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M5.64 5.64L7.05 7.05" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Vector Graphics - Dots Grid Pattern */}
        <div className="absolute top-40 right-40 hidden lg:block">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g className="text-[#0a9db8]/10">
              {[...Array(6)].map((_, row) =>
                [...Array(6)].map((_, col) => (
                  <circle key={`${row}-${col}`} cx={col * 40 + 20} cy={row * 40 + 20} r="3" fill="currentColor" />
                )),
              )}
            </g>
          </svg>
        </div>

        {/* Vector Graphics - Curved Lines */}
        <div className="absolute bottom-40 left-40 text-[#0a9db8]/10 hidden lg:block">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M20 100C20 55.8172 55.8172 20 100 20C144.183 20 180 55.8172 180 100"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M40 100C40 66.8629 66.8629 40 100 40C133.137 40 160 66.8629 160 100"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M60 100C60 77.9086 77.9086 60 100 60C122.091 60 140 77.9086 140 100"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M80 100C80 88.9543 88.9543 80 100 80C111.046 80 120 88.9543 120 100"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-block bg-[#0a9db8] text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
              Full-Stack Web Developer
            </div>
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Hi, I'm <span className="text-[#0a9db8]">Zainab</span>
            </h1>
            

            {/* Code Block Vector Graphic with Typing Effect */}
            <motion.div
              className="mb-8 p-4 bg-[#131c2e] h-[300px] rounded-lg border border-[#0a9db8]/20 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <pre className="text-xs md:text-sm font-mono">
                <code
                  className="text-gray-300"
                  dangerouslySetInnerHTML={{
                    __html: formatCode(typedCode),
                  }}
                />
                <motion.span
                  className="inline-block h-4 w-2 bg-white/70 align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                />
              </pre>

              {/* Decorative elements */}
              <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#0a9db8]/10 rounded-full blur-xl"></div>
            </motion.div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="https://www.upwork.com/freelancers/~0117860ebf64382878?mp_source=share"
                target="_blank"
                className="bg-[#0a9db8] hover:bg-[#0a9db8]/90 text-white px-6 py-3 rounded-md font-medium inline-flex items-center transition-colors"
              >
                Start a Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href="/portfolio"
                className="bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 rounded-md font-medium inline-flex items-center transition-colors"
              >
                View My Work 
              </a>
            </div>
          </motion.div>

          <div className="hidden lg:block relative">
            {/* 3D Isometric Code Blocks Vector */}
            <svg
              width="500"
              height="500"
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
            >
              {/* Background glow */}
              <circle cx="250" cy="250" r="150" fill="url(#radialGradient)" />

              {/* Isometric Cube */}
              <g>
                <path d="M150 200L250 150L350 200L250 250L150 200Z" fill="#131c2e" stroke="#0a9db8" strokeWidth="2" />
                <path d="M150 200L150 300L250 350L250 250L150 200Z" fill="#0c1220" stroke="#0a9db8" strokeWidth="2" />
                <path d="M250 250L250 350L350 300L350 200L250 250Z" fill="#101628" stroke="#0a9db8" strokeWidth="2" />

                {/* Code symbols */}
                <text x="190" y="200" fill="#0a9db8" fontFamily="monospace" fontSize="20">
                  &lt;/&gt;
                </text>
                <text x="190" y="320" fill="#0a9db8" fontFamily="monospace" fontSize="20">
                  {"{}"}
                </text>
                <text x="290" y="270" fill="#0a9db8" fontFamily="monospace" fontSize="20">
                  ()
                </text>
              </g>

              {/* Floating elements */}
              <circle cx="150" cy="150" r="15" fill="#0a9db8" fillOpacity="0.2" stroke="#0a9db8" strokeWidth="2" />

              <circle cx="350" cy="150" r="10" fill="#0a9db8" fillOpacity="0.2" stroke="#0a9db8" strokeWidth="2" />

              <circle cx="250" cy="380" r="12" fill="#0a9db8" fillOpacity="0.2" stroke="#0a9db8" strokeWidth="2" />

              {/* Connecting lines */}
              <path d="M150 150L250 250" stroke="#0a9db8" strokeWidth="1" strokeDasharray="5,5" />

              <path d="M350 150L250 250" stroke="#0a9db8" strokeWidth="1" strokeDasharray="5,5" />

              <path d="M250 380L250 250" stroke="#0a9db8" strokeWidth="1" strokeDasharray="5,5" />

              {/* Radial gradient definition */}
              <defs>
                <radialGradient id="radialGradient" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
                  <stop offset="0%" stopColor="#0a9db8" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#0a9db8" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>

            {/* Floating skill badges */}
            {/* <div className="absolute -top-4 -right-4 bg-[#131c2e] px-3 py-1.5 rounded-full text-sm font-medium border border-[#0a9db8]/20">
              React
            </div>
            <div className="absolute top-1/4 -left-6 bg-[#131c2e] px-3 py-1.5 rounded-full text-sm font-medium border border-[#0a9db8]/20">
              Next.js
            </div>
            <div className="absolute bottom-1/4 -right-6 bg-[#131c2e] px-3 py-1.5 rounded-full text-sm font-medium border border-[#0a9db8]/20">
              TypeScript
            </div>
            <div className="absolute -bottom-4 left-1/3 bg-[#131c2e] px-3 py-1.5 rounded-full text-sm font-medium border border-[#0a9db8]/20">
              Node.js
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
