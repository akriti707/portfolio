"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Image from "next/image";

// const projects = [
//   {
//     title: "Dawaimate",
//     category: "Healthcare Website",
//     description: "Healthcare website landing page and app prototyping project.",
//     image: "/images/dawaimate.png",
//     type: "Professional Project",
//     technologies: ["Website Development", "UI Prototyping"],
//   },
//   {
//     title: "Inaribyankita",
//     category: "Website Design & Development",
//     description: "Website design and development project.",
//     image: "/images/inari.png",
//     type: "Professional Project",
//     technologies: ["HTML", "CSS"],
//   },
//   {
//     title: "Yaksha Gold",
//     category: "Website Design & Development",
//     description: "Website project for the Yaksha Gold brand.",
//     image: "/images/yaksha.png",
//     type: "Professional Project",
//     technologies: ["Frontend Development"],
//   },
//   {
//     title: "BXA eSports",
//     category: "Gaming Website",
//     description: "Gaming website landing page and app prototyping project.",
//     image: "/images/4.png",
//     type: "Professional Project",
//     technologies: ["UI Design", "Prototyping"],
//   },
//   {
//     title: "Agentian",
//     category: "Real Estate Website",
//     description:
//       "Real estate website landing page and app prototyping project.",
//     image: "/images/5.png",
//     type: "Professional Project",
//     technologies: ["UI Design", "Prototyping"],
//   },
//   {
//     title: "Payment App",
//     category: "Payment Application",
//     description: "Personal UI project focused on wireframing and prototyping.",
//     image: "/images/payment.png",
//     type: "Personal Project",
//     technologies: ["Wireframing", "Prototyping"],
//   },
//   {
//     title: "Food Delivery Web/App",
//     category: "Frontend Development",
//     description:
//       "Food delivery web and app project using React and Material UI.",
//     image: null,
//     type: "Professional Project",
//     technologies: ["React", "Material UI"],
//   },
//   {
//     title: "Rainbow Events Website",
//     category: "WordPress Development",
//     description: "Wedding and other party services website.",
//     image: null,
//     type: "Professional Project",
//     technologies: ["PHP", "HTML", "CSS", "Bootstrap"],
//     liveLink: "https://www.therainbowevents.com/",
//   },
//   {
//     title: "Pet Studio Website",
//     category: "Website Development",
//     description:
//       "Website landing page developed using HTML, CSS and Bootstrap.",
//     image: null,
//     type: "Professional Project",
//     technologies: ["HTML", "CSS", "Bootstrap"],
//   },
//   {
//     title: "EcoProcess Solutions",
//     category: "Business Website",
//     description:
//       "Website development and CMS implementation using HubSpot CMS.",
//     image: null,
//     type: "Professional Project",
//     technologies: ["HubSpot CMS", "HTML", "CSS"],
//     liveLink: "https://www.ecoprocesssolutions.com/",
//   },
//   {
//     title: "IshqDiary Blog",
//     category: "Blog Website",
//     description: "Blog website developed using Next.js and Sanity CMS.",
//     image: null,
//     type: "Personal Project",
//     technologies: ["Next.js", "Sanity CMS"],
//   },
//   {
//     title: "Radha Crowdfunding BMT",
//     category: "Crowdfunding Website",
//     description:
//       "Crowdfunding website project with a deployed web application.",
//     image: null,
//     type: "Personal Project",
//     technologies: ["Next.js", "React.js", "Tailwind CSS"],
//     liveLink: "https://radha-crowdfunding-bmt.vercel.app/",
//     githubLink: "https://github.com/akriti707/radha-crowdfunding-bmt",
//   },
// ];

const projects = [
  {
    title: "Dawaimate",
    category: "Healthcare App UI/UX & Landing Page",
    description:
      "Designed the mobile app experience through wireframes and interactive prototypes, followed by a landing page. The platform helps users manage medication schedules with medicine reminders, notifications, prescription scanning and a personalized medication calendar.",
    image: "/images/dawaimate.png",
    type: "Professional Project",
    technologies: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "UI Design",
      "Landing Page",
    ],
  },
  {
    title: "Inari by Ankita",
    category: "Jewellery E-commerce Website",
    description:
      "Developed a WordPress e-commerce website for a Dubai-based jewellery business. The website showcases jewellery collections and provides customers with an online platform to browse products and shop.",
    image: "/images/inari.png",
    type: "Professional Project",
    technologies: ["WordPress", "HTML", "CSS", "E-commerce"],
  },
  {
    title: "Yaksha Gold",
    category: "Business Website Design & Development",
    description:
      "Worked on the website design and development for Yaksha Gold, creating a structured online presence for the brand. The website has since been redesigned, so the current live version may differ from the original project.",
    image: "/images/yaksha.png",
    type: "Professional Project",
    technologies: [
      "Website Design",
      "Frontend Development",
      "Figma",
      "UI Design",
    ],
    liveLink: "https://yakshagold.com/",
  },
  {
    title: "BXA eSports",
    category: "Gaming App UI/UX & Landing Page",
    description:
      "Designed the app interface and landing page for an eSports gaming platform concept. Created wireframes, onboarding screens and interactive prototypes for a tournament-focused gaming experience.",
    image: "/images/4.png",
    type: "Professional Project",
    technologies: [
      "Figma",
      "Wireframing",
      "UI Design",
      "Prototyping",
      "Landing Page",
    ],
  },
  {
    title: "Agentian",
    category: "Real Estate App UI/UX & Landing Page",
    description:
      "Designed a real estate app interface and landing page concept to help users explore property-related options such as buying, selling, renting and leasing. Worked on app wireframes, onboarding screens and interactive prototypes.",
    image: "/images/5.png",
    type: "Professional Project",
    technologies: [
      "Figma",
      "Wireframing",
      "UI Design",
      "Prototyping",
      "Landing Page",
    ],
  },
  {
    title: "Payment App",
    category: "Mobile App UI/UX Design",
    description:
      "Created a personal mobile payment app concept, including app wireframes, user interface screens, onboarding flow and an interactive prototype focused on a simple digital payment experience.",
    image: "/images/payment.png",
    type: "Personal Project",
    technologies: ["Figma", "Wireframing", "UI Design", "Prototyping"],
  },
  {
    title: "Food Delivery Web & App",
    category: "Vegetarian Food Delivery Platform",
    description:
      "Designed web and mobile app interfaces for a pure vegetarian food delivery platform serving the Kolkata region. The concept included online food ordering and a tiffin service for customers looking for regular meal options.",
    image: null,
    type: "Professional Project",
    technologies: ["Figma", "React.js", "Material UI", "Web UI", "App UI"],
  },
  {
    title: "Wedding Services Website",
    category: "WordPress Website Development",
    description:
      "Developed a responsive WordPress website for a wedding services business, featuring structured service pages, a gallery and a blog section to showcase its offerings.",
    image: null,
    type: "Professional Project",
    technologies: ["WordPress", "HTML", "CSS", "Bootstrap"],
    liveLink: "https://www.therainbowevents.com/",
  },
  {
    title: "Pet Studio Website",
    category: "Pet Store Website Development",
    description:
      "Developed a pet store website showcasing pets available for purchase along with pet food and accessories. The website was intended to help customers explore pets and related products online.",
    image: null,
    type: "Professional Project",
    technologies: ["WordPress", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "EcoProcess Solutions",
    category: "Corporate Website | HubSpot CMS",
    description:
      "Worked on a corporate website for an industrial process and vacuum solutions company using HubSpot CMS. Contributed to CMS page customization, responsive website sections, reusable modules and layout improvements.",
    image: null,
    type: "Professional Project",
    technologies: ["HubSpot CMS", "HTML", "CSS", "Responsive Design"],
    liveLink: "https://www.ecoprocesssolutions.com/",
  },
  {
    title: "IshqDiary Blog",
    category: "Blog Website Development",
    description:
      "Developed a responsive blog website using Next.js and Sanity CMS. Implemented dynamic content management, blog pages and related post functionality.",
    image: null,
    type: "Personal Project",
    technologies: [
      "Next.js",
      "React.js",
      "Sanity CMS",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Radha Crowdfunding BMT",
    category: "Crowdfunding Website",
    description:
      "Developed a responsive crowdfunding website interface to present fundraising initiatives and campaign-related information. Worked on frontend implementation and deployed the application using Vercel.",
    image: null,
    type: "Personal Project",
    technologies: ["Next.js", "React.js", "JavaScript", "Tailwind CSS"],
    liveLink: "https://radha-crowdfunding-bmt.vercel.app/",
    githubLink: "https://github.com/akriti707/radha-crowdfunding-bmt",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="bg-gray-100 px-6 py-24">
      <Reveal direction="up">
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="mb-12 text-center">
            <p className="font-semibold text-blue-600">My Work</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-4 text-gray-600">
              A collection of my professional and personal projects.
            </p>
          </div>

          {/* Project Cards */}

          {/* Project Cards */}
          <div className="grid auto-rows-fr gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <Reveal
                key={project.title}
                direction="up"
                delay={(index % 3) * 120}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  {/* Project Image */}
                  <div className="h-56 shrink-0 overflow-hidden bg-blue-50">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={600}
                        height={224}
                        className="h-full w-full object-fill transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-4 text-center text-blue-700">
                        <span className="font-semibold">{project.title}</span>
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="p-6">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      {project.type}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-gray-900">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-gray-500">
                      {project.category}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Tools & Technologies
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-black px-4 py-2 text-sm text-white"
                        >
                          Live Demo
                        </a>
                      )}

                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Load More Button */}
          {projects.length > 6 && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                {showAll ? "Show Less" : "Load More Projects"}
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
