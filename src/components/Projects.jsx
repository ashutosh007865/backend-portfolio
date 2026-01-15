import { motion } from "framer-motion";

const projects = [
  {
    title: "Meter Data Processing Service",
    description: [
      "Designed and maintained a backend service to process high-volume meter data.",
      "Handled XML to JSON transformations and validated incoming payloads.",
      "Improved processing reliability by adding structured error handling and logging."
    ],
    tech: ["C#", "REST APIs", "XML", "JSON", "Oracle"],
    links: {
      github: "#",
      details: "#"
    }
  },
  {
    title: "Integration Message Handler",
    description: [
      "Built a message handling system to integrate multiple upstream and downstream services.",
      "Implemented serialization and deserialization for complex payloads.",
      "Debugged and fixed production issues related to data inconsistencies."
    ],
    tech: ["C#", "Message Processing", "Logging", "System Integration"],
    links: {
      github: "#",
      details: "#"
    }
  },
  {
    title: "Backend API for Configuration Management",
    description: [
      "Developed REST APIs to manage and retrieve configuration data.",
      "Ensured API stability with proper validation and error responses.",
      "Worked closely with consumers to improve API usability."
    ],
    tech: ["REST APIs", "C#", "SQL", "Postman"],
    links: {
      github: "#",
      details: "#"
    }
  }
];

const Projects = () => {
  return (
    <section
      id="projects"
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
          Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-100">
                  {project.title}
                </h3>

                <ul className="text-gray-400 space-y-2 mb-6 list-disc list-inside">
                  {project.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-slate-800 text-gray-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-4">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href={project.links.details}
                  className="text-cyan-400 hover:underline"
                >
                  Details
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
