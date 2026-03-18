import { motion } from 'motion/react';
import { Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12">Contact</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href="mailto:abiyshita4@gmail.com" 
              className="flex items-center gap-3 px-8 py-4 bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-2xl font-medium hover:bg-zinc-100 transition-colors text-lg w-full md:w-auto justify-center"
            >
              <Mail className="text-emerald-500" size={24} /> 
              abiyshita4@gmail.com
            </a>
            <a 
              href="tel:+251962083426" 
              className="flex items-center gap-3 px-8 py-4 bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-2xl font-medium hover:bg-zinc-100 transition-colors text-lg w-full md:w-auto justify-center"
            >
              <Phone className="text-emerald-500" size={24} /> 
              +251962083426
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
