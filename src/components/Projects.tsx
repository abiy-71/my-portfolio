import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import NetflixImg from "../assets/images/netflix.jpg";
import AmazonClone from '../assets/images/amazon.jpg'

const projects = [
  {
    title: "Netflix-Clone",
    description:
      "A Netflix-style clone that showcases a simple interface with movie trailers. This is a practice project and does not stream full movies.",
    image: NetflixImg,
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe"],
    github: "https://github.com",
    live: "https://abiy-71.github.io/Netflix-Clone-2024/",
  },
  {
    title: "Amazon-Clone",
    description:
  "An Amazon-clone built for practice that mimics the layout, product browsing, and checkout experience. It’s a demo site — no real orders or payments are processed.",
    image:
      AmazonClone,
    tags: ["React", "Firebase", "Stripe"],
    github: "https://github.com",
    live: "https://amazon-clone-2628.netlify.app/",
  },
  
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12">
            Featured Projects
          </h2>

          <div className="space-y-24">
            {projects.map((project, idx) => (
              <div
                key={project.title}
                className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                    <div className="absolute inset-0 bg-emerald-500/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-zinc-900 mb-4">
                    {project.title}
                  </h3>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100 mb-8 relative z-20">
                    <p className="text-zinc-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Github size={20} /> Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-2 font-medium"
                    >
                      <ExternalLink size={20} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
