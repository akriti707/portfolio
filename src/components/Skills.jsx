import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js (Basic)", "Next.js"],
  },
  {
    title: "CMS Platforms",
    skills: ["WordPress", "Elementor", "HubSpot CMS", "Sanity CMS"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Google Cloud Console (GCP)", "Jira"],
  },
  {
    title: "Other Skills",
    skills: [
      "Responsive Web Design",
      "SEO Basics",
      "Website Performance Optimization",
      "Cross-Browser Compatibility",
      "API Integration",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-100 px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">What I Work With</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              My Skills
            </h2>

            <p className="mt-4 text-gray-600">
              Technologies and tools I have worked with.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <Reveal key={group.title} direction="up" delay={skillGroups.indexOf(group) * 120}>
                <div
                  key={group.title}
                  className="rounded-xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="mb-5 text-xl font-semibold text-gray-800">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
