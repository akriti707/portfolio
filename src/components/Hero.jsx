
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-gray-100 px-6 pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">

        {/* Left Content */}
        <div className="text-center md:text-left">
          <p className="mb-3 font-semibold text-blue-600">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Akriti Shrivastava
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-gray-700">
            Frontend Developer
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            I build responsive and user-friendly websites using
            HTML, CSS, JavaScript, React, Next.js and CMS platforms.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="./Akriti_Resume_.pdf"
              download
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="rounded-lg border-2 border-blue-600 px-6 py-3 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full border-4 border-white shadow-xl md:h-[380px] md:w-[380px]">
            <Image
              src="/images/ak2.jpg"
              alt="Akriti Shrivastava"
              fill
              sizes="(max-width: 768px) 300px, 380px"
              className="object-cover"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
