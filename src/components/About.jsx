import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-950 text-gray-200 px-6 py-24"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          About Me
        </motion.h2>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-gray-400 text-lg leading-relaxed space-y-6"
        >
          <p>
            Backend Engineer with experience building and optimizing
            large-scale, distributed Java systems in production environments.
          </p>

          <p>
            Specialized in Spring Boot microservices, concurrency,
            async workflows, and performance tuning, with a strong focus
            on reliability and fault-tolerant system design.
          </p>

          <p>
            Proven track record of improving system throughput by 25–40%,
            reducing query latency by up to 60%, and stabilizing platforms
            serving 3M+ smart-meter devices.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
