"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaCode, FaRocket } from "react-icons/fa";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "FundusNext",
      tagline: "Real-Time Glaucoma Detection using ConvNeXtTiny",
      description:
        "Real-Time Glaucoma Detection using ConvNeXtTiny trained on EYEPA CS dataset. Achieved 89.61% accuracy and AUC 0.9692. Built with PyTorch and deployed using Streamlit for real-time inference.",
      techStack: [
        "Python",
        "PyTorch",
        "Streamlit",
        "Torchvision",
        "Computer Vision",
      ],
      liveDemo: "https://fundusnext101.streamlit.app/",
      githubRepo: "https://github.com/Whitedevil71/FundusNext",
      color: "#ff6b6b",
      category: "AI/ML",
    },
    {
      title: "Kube Credential Microservices",
      tagline:
        "Credential verification platform with microservices architecture",
      description:
        "Credential verification platform built with a microservices architecture using Docker and Kubernetes. Features secure authentication, scalable deployment, and efficient credential management.",
      techStack: ["Node.js", "TypeScript", "MongoDB", "Docker", "Kubernetes"],
      liveDemo: "https://kube-credential-microservices.vercel.app",
      githubRepo:
        "https://github.com/Whitedevil71/kube-credential-microservices",
      color: "#feca57",
      category: "DevOps",
    },
    {
      title: "GroveChat",
      tagline: "Real-time chat application with MERN stack",
      description:
        "Real-time chat application featuring private and group chats, built on the MERN stack with Socket.io for live communication. Includes user authentication, message history, and responsive design.",
      techStack: ["React", "Node.js", "MongoDB", "Socket.io", "Express"],
      liveDemo: "https://grovechat.netlify.app",
      githubRepo: "https://github.com/Whitedevil71/Grove-Chat",
      color: "#ff9ff3",
      category: "Full Stack",
    },
    {
      title: "Brain Tumor Detection using YOLO",
      tagline: "Deep learning model for tumor detection in medical scans",
      description:
        "Deep learning model for tumor detection in MRI/CT scans using YOLOv8, complete with a visualization and inference pipeline. Provides accurate detection and localization of brain tumors.",
      techStack: ["Python", "YOLOv8", "OpenCV", "PyTorch", "Computer Vision"],
      liveDemo: "",
      githubRepo:
        "https://github.com/Whitedevil71/Brain-Tumor-Detection-using-YOLO",
      color: "#54a0ff",
      category: "AI/ML",
    },
    {
      title: "Smile Please",
      tagline: "AI-based application for positive emotion tracking",
      description:
        "AI-based application for positive emotion tracking and user engagement through photos. Uses computer vision to detect and analyze facial expressions for emotional wellness tracking.",
      techStack: [
        "MERN",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Computer Vision",
      ],
      liveDemo: "https://smile-please.onrender.com",
      githubRepo: "https://github.com/Whitedevil71/Smile-Please",
      color: "#5f27cd",
      category: "AI/ML",
    },
    {
      title: "Payments App",
      tagline: "Secure peer-to-peer payments application",
      description:
        "Secure peer-to-peer payments application for real-time money transfer, built with JWT for authentication. Features secure transactions, user management, and transaction history.",
      techStack: ["Node.js", "Express", "MongoDB", "React", "JWT"],
      liveDemo: "",
      githubRepo: "https://github.com/Whitedevil71/PaymentsApp-Advanced-main",
      color: "#48dbfb",
      category: "Full Stack",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <motion.div
          className="inline-flex items-center gap-3 mb-6 px-6 py-3 glass-warm rounded-full border border-warm-primary border-opacity-30"
          whileHover={{ scale: 1.05 }}
        >
          <FaCode className="text-warm-primary text-xl" />
          <span className="text-warm-secondary font-semibold">
            Featured Work
          </span>
        </motion.div>
        <h2 className="text-5xl md:text-7xl font-bold text-gradient-warm mb-6">
          Projects
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Crafting digital experiences that blend innovation with functionality
        </p>
      </motion.div>

      {/* Modern Timeline Layout */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-warm-primary via-warm-secondary to-warm-accent transform md:-translate-x-1/2"></div>

        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative mb-20 ${
              index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-8"
            }`}
          >
            {/* Timeline Node */}
            <motion.div
              className="absolute left-6 md:left-1/2 w-6 h-6 rounded-full border-4 border-white transform md:-translate-x-1/2 z-10"
              style={{ backgroundColor: project.color }}
              whileHover={{ scale: 1.5 }}
              transition={{ type: "spring", stiffness: 300 }}
            />

            {/* Project Content */}
            <div className="ml-20 md:ml-0">
              {/* Category Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                style={{
                  backgroundColor: `${project.color}20`,
                  color: project.color,
                  border: `1px solid ${project.color}40`,
                }}
                whileHover={{ scale: 1.05 }}
              >
                <FaRocket className="text-xs" />
                {project.category}
              </motion.div>

              {/* Project Info */}
              <motion.div
                className="glass-warm p-8 rounded-3xl border border-opacity-20 hover:scale-105 transition-all duration-500"
                style={{ borderColor: project.color }}
                whileHover={{
                  boxShadow: `0 20px 40px ${project.color}30`,
                }}
              >
                <h3
                  className="text-3xl font-bold mb-3"
                  style={{ color: project.color }}
                >
                  {project.title}
                </h3>
                <p className="text-lg text-warm-secondary mb-4 font-medium">
                  {project.tagline}
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full glass-warm border border-opacity-20"
                      style={{
                        borderColor: project.color,
                        color: project.color,
                      }}
                      whileHover={{ scale: 1.1 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: techIndex * 0.1 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {project.liveDemo && (
                    <motion.a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
                      style={{
                        backgroundColor: project.color,
                        color: "#fff",
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </motion.a>
                  )}
                  <motion.a
                    href={project.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold glass-warm border border-opacity-30 transition-all duration-300"
                    style={{
                      borderColor: project.color,
                      color: project.color,
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub />
                    Code
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-20"
      >
        <div className="glass-warm p-10 rounded-3xl border border-warm-primary border-opacity-20 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gradient-warm mb-4">
            More Innovations Coming Soon
          </h3>
          <p className="text-gray-300 mb-6">
            Currently architecting next-generation solutions in AI, blockchain,
            and cloud-native applications.
          </p>
          <motion.a
            href="https://github.com/Whitedevil71"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 btn-primary rounded-2xl font-bold"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub className="text-xl" />
            Explore All Projects
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
