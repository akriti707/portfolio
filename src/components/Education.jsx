import Reveal from "./Reveal";

const education = [
  {
    title: "Bachelor of Engineering in Computer Science",
    institution: "O. P. Jindal University",
    period: "Aug 2017 – July 2021",
    location: "Raigarh, Chhattisgarh",
    points: ["Graduation in Computer Science Engineering."],
  },
  {
    title: "10th & 12th CBSE Board",
    institution: "Kendriya Vidyalaya Raigarh",
    period: "Aug 2015 – July 2017",
    location: "Raigarh, Chhattisgarh",
    points: ["Class 12 completed in 2017.", "Class 10 completed in 2015."],
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-white px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">
              My Academic Background
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Education
            </h2>
          </div>

          <div className="space-y-8">
            {education.map((item) => (
              <Reveal
                key={item.title}
                direction="up"
                delay={education.indexOf(item) * 120}
              >
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-1 font-medium text-blue-600">
                        {item.institution}
                      </p>
                    </div>

                    <div className="text-sm text-gray-500 sm:text-right">
                      <p>{item.period}</p>
                      <p>{item.location}</p>
                    </div>
                  </div>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-gray-600">
                    {item.points.map((point, index) => (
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
