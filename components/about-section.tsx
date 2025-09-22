"use client"

import { motion } from "framer-motion"
import { User, Download } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 md:px-6 lg:px-8 bg-[#0c1220]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center bg-[#131c2e] text-[#0a9db8] text-sm font-medium px-4 py-2 rounded-full mb-4">
            <User className="mr-2 h-4 w-4" /> About Me
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Crafting <span className="text-[#0a9db8]">Digital Experiences</span> with Passion
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            I'm a full-stack developer with over 4 years of experience building modern web applications that deliver
            exceptional user experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            
            <p className="text-gray-300 text-xl leading-relaxed">
  With hands-on experience across diverse industries, I bring not just technical expertise—but a strategic mindset that aligns clean code and accessible design with real business outcomes.
</p>
<p className="text-gray-300 text-xl leading-relaxed">
  Beyond development, I stay ahead of the curve by exploring emerging technologies and contributing to open-source initiatives. Whether leading from the front or collaborating as part of a team,
  <span className="font-bold">I’m committed to delivering work that’s not only beautifully built, but built to perform.</span> 
</p>


           
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#131c2e] rounded-xl p-6 border border-[#0a9db8]/10">
              <h3 className="text-xl font-bold mb-6">Technical Skills</h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Frontend Development</span>
                    <span className="text-sm text-[#0a9db8]">95%</span>
                  </div>
                  <div className="w-full bg-[#0c1220] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#0a9db8] to-[#0a9db8]/70 h-2 rounded-full"
                      style={{ width: "95%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Backend Development</span>
                    <span className="text-sm text-[#0a9db8]">90%</span>
                  </div>
                  <div className="w-full bg-[#0c1220] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#0a9db8] to-[#0a9db8]/70 h-2 rounded-full"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">UI/UX Design</span>
                    <span className="text-sm text-[#0a9db8]">85%</span>
                  </div>
                  <div className="w-full bg-[#0c1220] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#0a9db8] to-[#0a9db8]/70 h-2 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">DevOps</span>
                    <span className="text-sm text-[#0a9db8]">80%</span>
                  </div>
                  <div className="w-full bg-[#0c1220] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#0a9db8] to-[#0a9db8]/70 h-2 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Technologies I Work With</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Node.js",
                    "Express",
                    "MongoDB",
                    "PostgreSQL",
                    "GraphQL",
                    "Tailwind CSS",
                    "Framer Motion",
                    "AWS",
                    "Docker",
                  ].map((tech) => (
                    <span key={tech} className="bg-[#0c1220] text-gray-300 px-3 py-1 rounded-md text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
