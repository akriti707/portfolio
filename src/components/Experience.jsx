import Reveal from "./Reveal";

const experiences = [
  {
    role: "Freelance Frontend Developer",
    company: "Freelance",
    period: "Aug 2025 – Apr 2026",
    location: "Remote",
    points: [
      "Developed responsive website interfaces using Next.js.",
      "Integrated Sanity CMS for dynamic content management.",
      "Customized website pages and modules using HubSpot CMS.",
      "Worked on UI improvements, responsive layouts and bug fixes.",
    ],
  },
  {
    role: "Web Developer",
    company: "Abhay Education Pvt. Ltd.",
    period: "Mar 2023 – Mar 2024",
    location: "Remote",
    points: [
      "Developed responsive web pages using HTML, CSS and JavaScript.",
      "Worked on frontend implementation and responsive layouts.",
      "Converted design references into production-ready interfaces.",
      "Collaborated with team members to deliver website updates.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Programmics Technology",
    period: "Oct 2021 – Mar 2023",
    location: "Raipur",
    points: [
      "Built and maintained websites using HTML, CSS, PHP and WordPress.",
      "Developed responsive layouts using Bootstrap and Tailwind CSS.",
      "Worked on website improvements and frontend bug fixes.",
      "Used Jira to manage tasks and track development work.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">
              My Professional Journey
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Work Experience
            </h2>
          </div>

          <div className="space-y-8">
            {experiences.map((experience) => (
              <Reveal
                key={experience.company}
                direction="up"
                delay={experiences.indexOf(experience) * 150}
              >
                <div
                  key={experience.company}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {experience.role}
                      </h3>

                      <p className="mt-1 font-medium text-blue-600">
                        {experience.company}
                      </p>
                    </div>

                    <div className="text-sm text-gray-500 sm:text-right">
                      <p>{experience.period}</p>
                      <p>{experience.location}</p>
                    </div>
                  </div>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-gray-600">
                    {experience.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
