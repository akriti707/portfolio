import Reveal from "./Reveal";

const contactDetails = [
  {
    title: "Email",
    value: "akritisweta1999@gmail.com",
    link: "mailto:akritisweta1999@gmail.com",
  },
  {
    title: "Location",
    value: "Noida, Uttar Pradesh",
    link: null,
  },
  {
    title: "LinkedIn",
    value: "View LinkedIn Profile",
    link: "https://linkedin.com/in/akriti-s-6a65a21a3",
  },
  {
    title: "GitHub",
    value: "View GitHub Profile",
    link: "https://github.com/akriti707",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-100 px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">Get in Touch</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Contact Me
            </h2>

            <p className="mt-3 text-gray-600">
              Have an opportunity or a project in mind? Feel free to connect
              with me.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {contactDetails.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                {item.link ? (
                  <a
                    href={item.link}
                    target={
                      item.link.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-medium text-blue-600 hover:underline break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-3 font-medium text-gray-600">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="mailto:akritisweta1999@gmail.com"
              className="inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send Me an Email
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
