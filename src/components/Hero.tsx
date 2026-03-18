import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-6xl mx-auto flex flex-col justify-center min-h-[90vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <h2 className="text-emerald-500 font-medium tracking-wide uppercase text-sm mb-4">
          Hi, my name is
        </h2>
        <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight mb-6">
          Abiy Shita.
          <br />
          <span className="text-zinc-500">I'm a Developer.</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl leading-relaxed">
          I build things that are simple, useful, and easy to use.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors"
          >
            View My Work <ArrowRight size={18} />
          </a>
          <div className="flex items-center gap-4 ml-4">
            <a
              href="https://github.com/abiy-71"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <Github size={24} />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/abiy-shita"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <Linkedin size={24} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="abiyshita4@gmail.com"
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <Mail size={24} />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
