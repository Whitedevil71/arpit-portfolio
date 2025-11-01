"use client";

import { motion } from "framer-motion";
import StatsDashboard from "../../components/StatsDashboard";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-20 px-4 md:px-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient text-center">
          About Me
        </h2>
        <div className="card-enhanced p-10 text-lg md:text-xl text-muted leading-relaxed shadow-2xl rounded-3xl">
          I&apos;m <span className="font-bold text-primary">Arpit Sharma</span>,
          a B.Tech Computer Science and Engineering student at{" "}
          <span className="font-bold text-secondary">IIEST Shibpur</span>,
          passionate about building impactful solutions.
          <br />
          <br />
          My expertise lies in the{" "}
          <span className="font-bold text-primary">MERN stack</span> for
          full-stack web development, but I&apos;m also deeply enthusiastic
          about{" "}
          <span className="font-bold text-secondary">
            Artificial Intelligence and Computer Vision
          </span>
          . I love the challenge of creating deep learning models that can solve
          complex, real-world problems.
          <br />
          <br />
          Currently, I&apos;m diving deeper into scalable AI deployments and
          exploring the world of{" "}
          <span className="font-bold text-primary">
            Kubernetes-based microservices
          </span>
          . I&apos;m always open to collaborating on Full Stack and AI projects
          — I thrive on learning, building, and innovating!
          <br />
          <br />
          <span className="italic text-primary text-xl font-medium">
            &ldquo;I believe in creating technology that makes a meaningful
            difference in people&apos;s lives.&rdquo;
          </span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-8"
      >
        <StatsDashboard />
      </motion.div>
    </section>
  );
}
