import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-gray-200 px-6 py-24"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Get In Touch
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-gray-400 text-lg mb-10"
        >
          Interested in backend roles, system design discussions,
          or collaboration opportunities?  
          Feel free to reach out.
        </motion.p>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          {/* Email */}
          <a
            href="mailto:ashu23april@gmail.com"
            className="text-cyan-400 text-lg hover:underline"
          >
            ashu23april@gmail.com
          </a>

          {/* Social Links */}
          <div className="flex gap-8 text-gray-400">
            <a
              href="https://www.linkedin.com/in/ashutosh-yadav-183b8118b"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              GitHub
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
