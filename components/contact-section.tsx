"use client"

import { motion } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 md:px-6 lg:px-8 bg-[#131c2e]">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-block bg-[#0a9db8] text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
            Let's Work Together
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your <span className="text-[#0a9db8]">Next Project</span>?
          </h2>
          <p className="text-gray-300 mb-8">
            I'm currently available for freelance work. If you have a project that needs some creative touch, I'd love
            to hear about it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.upwork.com/freelancers/~0117860ebf64382878?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0a9db8] hover:bg-[#0a9db8]/90 text-white px-6 py-3 rounded-md font-medium inline-flex items-center justify-center transition-colors"
            >
              Start a Project <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~0117860ebf64382878?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 text-white border border-white/20 px-6 py-3 rounded-md font-medium inline-flex items-center justify-center transition-colors"
            >
              Book a Call <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
