"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Briefcase } from "lucide-react"
import { projects } from "@/lib/projects"

export default function ProjectsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  }

  return (
    <section id="projects" className="py-20 px-4 md:px-6 lg:px-8 bg-[#131c2e]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center bg-[#0c1220] text-[#0a9db8] text-sm font-medium px-4 py-2 rounded-full mb-4">
            <Briefcase className="mr-2 h-4 w-4" /> Featured Projects
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Recent <span className="text-[#0a9db8]">Work</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills and expertise in web development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.slice(0, 3).map((project) => (
            <motion.div key={project.id} variants={item} className="group">
              <Link href={`/portfolio/${project.id}`} className="block">
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-5">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 bg-[#0a9db8]/70 text-white text-xs font-medium px-2 py-1 rounded-md inline-block">
                    {project.category}
                  </div>

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220]/90 via-[#0c1220]/60 to-transparent opacity-100  transition-opacity duration-300" />

                  {/* Content that appears on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-start"
                    >
                      {/* View Project Button */}
                      <div className="bg-[#0a9db8] text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center mb-4">
                        View Project <ArrowRight className="ml-2 h-4 w-4" />
                      </div>

                      {/* Project Description */}
                      <p className="text-sm text-white/90 leading-relaxed">{project.shortDescription}</p>
                    </motion.div>
                  </div>
                </div>

                {/* Project Info - Below the image */}
                <div className="relative">
                  {/* Creative Title with Underline Animation */}
                  <div className="overflow-hidden">
                    <motion.h3
                      className="text-xl font-bold mb-2 inline-block relative"
                      initial={{ y: 0 }}
                      whileHover={{ y: -2 }}
                    >
                      {project.title}
                      <motion.span
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0a9db8]"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.h3>
                  </div>

                  {/* Technologies Pills - Show first 3 */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span key={index} className="text-xs bg-[#0c1220] text-gray-300 px-2 py-0.5 rounded-full">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs bg-[#0c1220] text-gray-300 px-2 py-0.5 rounded-full">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-[#0a9db8] hover:text-[#0a9db8]/80 font-medium transition-colors"
          >
            View All Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
