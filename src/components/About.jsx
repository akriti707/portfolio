import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-6xl">
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">Get to know me</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              About Me
            </h2>
          </div>

          {/* About Content */}
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-5 text-2xl font-semibold text-gray-800">
                I&apos;m Akriti, a Frontend Developer.
              </h3>

              <p className="mb-4 leading-8 text-gray-600">
                I have professional experience in building responsive websites,
                user interfaces and CMS-based web solutions.
              </p>

              <p className="mb-4 leading-8 text-gray-600">
                I have worked with HTML, CSS, JavaScript, WordPress, HubSpot CMS
                and Sanity CMS. I also have working knowledge of React.js and
                Next.js.
              </p>

              <p className="leading-8 text-gray-600">
                I enjoy developing clean and user-friendly interfaces, solving
                frontend challenges and continuously improving my development
                skills.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl bg-gray-100 p-6">
                <h3 className="text-3xl font-bold text-blue-600">3+</h3>
                <p className="mt-2 text-gray-700">Years of Experience</p>
              </div>

              <div className="rounded-xl bg-gray-100 p-6">
                <h3 className="text-3xl font-bold text-blue-600">40+</h3>
                <p className="mt-2 text-gray-700">Frontend Projects</p>
              </div>

              <div className="col-span-2 rounded-xl bg-gray-100 p-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  My Focus
                </h3>
                <p className="mt-2 leading-7 text-gray-600">
                  Responsive Web Design · Frontend Development · CMS Development
                  · User-friendly Interfaces
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
