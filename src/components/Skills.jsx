import { motion } from "framer-motion";

const skills = [
  {
    title: "Languages",
    items: ["Java", "SQL", "PL/SQL"]
  },
  {
    title: "Backend & Frameworks",
    items: [
      "Spring Boot",
      "Spring MVC",
      "REST API Design",
      "Spring Security"
    ]
  },
  {
    title: "Distributed Systems",
    items: [
      "Concurrency & Thread Pools",
      "Async Pipelines",
      "Fault Tolerance",
      "High-throughput Backend Design",
      "Event-driven Workflows"
    ]
  },
  {
    title: "Data & Serialization",
    items: [
      "JSON Serialization",
      "Byte Packet Translation",
      "Data Validation",
      "Schema Optimization"
    ]
  },
  {
    title: "Databases",
    items: [
      "Oracle (Query Optimization)",
      "MongoDB",
      "Indexing & Stored Procedures"
    ]
  },
  {
    title: "DevOps & Platform",
    items: [
      "Jenkins CI/CD",
      "Docker",
      "Kubernetes",
      "Git"
    ]
  },
  {
    title: "Performance Engineering",
    items: [
      "JVM Tuning",
      "Latency Reduction",
      "Bottleneck Analysis",
      "Throughput Optimization"
    ]
  }
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-gray-200 px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Skills
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-gray-100">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-slate-800 text-gray-300 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
