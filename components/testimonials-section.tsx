"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronRight, ChevronLeft } from "lucide-react"

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      quote:
        "Zainab transformed our outdated website into a modern, user-friendly platform that perfectly represents our brand. His technical expertise and eye for design exceeded our expectations.",
      author: "Sarah Johnson",
      position: "CMO, Positivus",
      image: "/client (1).jpg",
      rating: 5,
    },
    {
      quote:
        "Working with Zainab was a game-changer for our startup. He delivered a stunning website that not only looks great but also converts visitors into customers. His attention to detail is remarkable.",
      author: "Michael Chen",
      position: "Founder, Kroolo AI",
       image: "/client (3).jpg",
      rating: 5,
    },
    {
      quote:
      "Zainab's ability to translate our complex requirements into an intuitive user interface was impressive. He's not just a developer but a strategic partner who understands business goals.",
      author: "Emily Rodriguez",
      position: "Product Manager, ShipIntel",
      image: "/client (5).jpg",
      rating: 5,
    },
    {
  quote:
    "Working with Zainab was a game-changer for our digital presence. He transformed our outdated site into a high-performing platform that not only looks amazing but converts visitors into customers.",
  author: "Nathan Brooks",
  position: "Marketing Director, Bloom & Co.",
  image: "/client (4).jpg",
  rating: 5,
},
{
  quote:
    "Zainab brought clarity and structure to a very complex project. His ability to break down technical challenges and deliver clean, scalable code made him an indispensable part of our team.",
  author: "James Whitman",
  position: "CTO, Finlytics",
  image: "/client (2).jpg",
  rating: 5,
},
{
  quote:
    "Zainab doesn’t just write code—he solves business problems. His insight into user experience and commitment to quality helped us ship faster and with more confidence.",
  author: "Anita Deshmukh",
  position: "Founder, LaunchSpace",
  image: "/anita.jpg",
  rating: 5,
},
{
  quote:
    "From our first call, Zainab impressed us with his professionalism and attention to detail. Communication was seamless, deadlines were always met, and the final product exceeded expectations.",
  author: "Andre Keller",
  position: "CEO, Artisan Grid",
  image: "/client (6).jpg",
  rating: 5,
},

  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  return (
    <section id="testimonials" className="py-20 px-4 md:px-6 lg:px-8 bg-[#0c1220] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-[#0a9db8]/5 blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-[#0a9db8]/5 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center bg-[#131c2e] text-[#0a9db8] text-sm font-medium px-4 py-2 rounded-full mb-4">
            <Star className="mr-2 h-4 w-4" /> Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            What My <span className="text-[#0a9db8]">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Don't just take my word for it. Here's what my clients have to say about working with me.
          </p>
        </motion.div>

        <div className="relative">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-[#131c2e] rounded-2xl p-8 md:p-10 border border-[#0a9db8]/10 relative"
              >
                {/* Quote mark */}
                <div className="absolute -top-6 left-10 text-[#0a9db8] text-7xl font-serif">"</div>

                {/* Rating */}
                <div className="flex mb-6 justify-center">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-[#0a9db8] fill-[#0a9db8]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl text-center text-gray-200 mb-8 relative z-10">
                  {testimonials[currentTestimonial].quote}
                </p>

                {/* Author */}
                <div className="flex items-center justify-center">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#0a9db8]/20 mr-4">
                    <Image
                      src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                      alt={testimonials[currentTestimonial].author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonials[currentTestimonial].author}</div>
                    <div className="text-sm text-gray-400">{testimonials[currentTestimonial].position}</div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-[#0a9db8]/10 rounded-full blur-xl"></div>
                <div className="absolute top-1/2 -left-3 w-16 h-16 bg-[#0a9db8]/10 rounded-full blur-xl"></div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-center mt-8 gap-4">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-[#131c2e] hover:bg-[#0a9db8]/20 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      currentTestimonial === index ? "bg-[#0a9db8] w-6" : "bg-[#131c2e]"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  ></button>
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-[#131c2e] hover:bg-[#0a9db8]/20 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
