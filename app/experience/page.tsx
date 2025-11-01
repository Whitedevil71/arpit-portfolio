"use client";

import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "B.Tech Computer Science & Engineering",
      company: "IIEST Shibpur",
      duration: "2022 - Present",
      description:
        "Currently pursuing Bachelor of Technology in Computer Science and Engineering, focusing on MERN stack development, AI, and Computer Vision.",
      achievements: [
        "Specialized in MERN stack development",
        "Deep learning and Computer Vision projects",
        "Kubernetes and microservices architecture",
        "Active in competitive programming",
      ],
      color: "warm-primary",
    },
  ];

  const achievements = [
    {
      title: "AI & Computer Vision",
      description:
        "Developed multiple AI projects including glaucoma detection and brain tumor detection systems.",
      icon: "🤖",
      color: "from-warm-accent to-warm-primary",
    },
    {
      title: "Full Stack Development",
      description:
        "Built scalable web applications using MERN stack with modern deployment practices.",
      icon: "🚀",
      color: "from-warm-secondary to-warm-accent",
    },
    {
      title: "Problem Solving",
      description:
        "Strong algorithmic thinking and problem-solving skills through competitive programming.",
      icon: "🧠",
      color: "from-warm-primary to-warm-secondary",
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-warm">
          Education & Experience
        </h2>
      </motion.div>

      {/* Education Timeline */}
      <div className="mb-20">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-warm-primary mb-8 text-center"
        >
          Education
        </motion.h3>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-warm-primary to-warm-accent" />

          <div className="space-y-10 pl-12 md:pl-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline node */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="absolute -left-8 md:-left-10 top-3 w-4 h-4 rounded-full ring-4 ring-white/10 bg-warm-primary"
                />

                {/* Card */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="card-enhanced p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h4 className="text-xl font-bold text-warm-secondary">
                      {exp.role}
                    </h4>
                    <p className="text-gray-400 text-sm">{exp.duration}</p>
                  </div>
                  <h5 className="text-lg font-semibold text-warm-accent mb-3">
                    {exp.company}
                  </h5>
                  <p className="text-gray-300 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <motion.li
                        key={achIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + achIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="text-sm text-gray-300 flex items-start"
                      >
                        <span className="mt-1 mr-2 w-1.5 h-1.5 rounded-full bg-warm-primary" />
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills & Interests Grid */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h3 className="text-2xl font-bold text-warm-secondary mb-8 text-center">
          Skills & Interests
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="text-center"
            >
              <div className="glass-warm rounded-3xl p-8 hover:scale-105 transition-all duration-500 shadow-2xl border border-warm-primary border-opacity-20">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center text-2xl mx-auto mb-4`}
                >
                  {achievement.icon}
                </motion.div>
                <h4 className="text-lg font-bold text-warm-primary mb-2">
                  {achievement.title}
                </h4>
                <p className="text-gray-300 text-sm">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
