import { motion } from "framer-motion";
import profileImg from "../assets/images/profile.jpg";
export default function About() {
  return (
    <section id="about" className="py-20 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-zinc-600 text-lg leading-relaxed">
              <p>
                Hi! My name is Abiy, and I’m currently studying Information
                Systems. I really enjoy building things on the internet and
                learning how software works. Even small projects excite me,
                because they help me understand coding better and make things
                people can actually use.
              </p>
              <p>
                I started getting interested in tech because I like solving
                problems and seeing ideas come to life. I like experimenting
                with different projects, trying new tools, and improving my
                skills every day. Even when a project is small, I enjoy figuring
                out how to make it work and look good.
              </p>
              <p>
                Outside of studying and coding, I spend time hanging out with my
                friends and watching football. I also enjoy exploring new
                things, whether it’s a new app, a new game, or just learning
                something random online. I like keeping busy and always trying
                to grow a little bit every day.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-200 relative z-10 shadow-lg">
              <img
                src={profileImg}
                alt="Portrait"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
