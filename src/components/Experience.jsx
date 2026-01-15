import { motion } from "framer-motion";

const experiences = [
  {
    role: "Software Engineer",
    company: "Landis+Gyr",
    duration: "Aug 2023 – Present",
    points: [
      "Improved smart-meter command processing capacity by 30% through backend optimization and asynchronous workflow enhancements.",
      "Reduced SQL and PL/SQL query latency by 40–60% via stored procedure refactoring and efficient indexing strategies.",
      "Debugged and resolved critical distributed system failures impacting 3M+ connected smart-meter devices.",
      "Enhanced API throughput by 25% using optimized thread-pool management and non-blocking communication patterns.",
      "Implemented efficient JSON serialization for raw byte packets, improving parsing accuracy and overall processing performance.",
      "Automated deployments using Jenkins CI/CD pipelines and containerized backend services with Docker and Kubernetes.",
      "Resolved 140+ production and QA issues, significantly improving platform stability and reducing recurring defects."
    ]
  }
];


const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-slate-950 text-gray-200 px-6 py-24"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Experience
        </motion.h2>

        {/* Timeline */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="border-l-2 border-slate-800 pl-6"
            >
              <h3 className="text-xl font-semibold text-gray-100">
                {exp.role}
              </h3>
              <p className="text-gray-400 mt-1">
                {exp.company} • {exp.duration}
              </p>

              <ul className="mt-4 space-y-2 text-gray-400 list-disc list-inside">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
