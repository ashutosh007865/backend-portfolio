import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen pt-24 flex items-center justify-center bg-slate-950 text-gray-200 px-6">
      <div className="max-w-4xl text-center">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold tracking-tight"
        >
          Ashutosh Yadav
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-xl md:text-2xl text-cyan-400"
        >
          Backend Engineer | Distributed Systems | Java
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-lg text-gray-400 leading-relaxed"
        >
          I build and optimize large-scale backend systems,
specializing in Spring Boot microservices,
concurrency, and performance-critical APIs
serving millions of devices.
        </motion.p>

      </div>
    </section>
  );
};

export default Hero;
