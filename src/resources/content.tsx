import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import { FALSE } from "sass";

const person: Person = {
  firstName: "Aditya",
  lastName: "Kulkarni",
  name: `Aditya Kulkarni`,
  role: "Software Developer",
  avatar: "/images/avatar.jpg",
  email: "kulkarni.aditya12@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Marathi", "Hindi"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Aditya-1207",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/aditya-kulkarni-52b62a9b/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Backend Developer evolving into Full Stack Engineer</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      Building with depth, not just speed - Java - JavaScript - Node.js - React
      <br />
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am a Pune-based software developer with 10 years of experience in Java and enterprise systems.<br />
I Work on Backend & DevOps development on the 3DEXPERIENCE PLM platform.<br />
Currently upskilling in JavaScript, Node.js, React, and Elasticsearch.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",    
    experiences: [
      {
        company: "Addnode India",
        timeframe: "Nov 2021 - Present",        
        roles: [
          {
            title: "Lead Developer (Nov 2021 - Present)",
            achievements: [
              <>
                Acted as Lead Develoepr for 3DExperience upgrade project 2018x to 2024x,
                Worked on Fit Gap Analysis, TIF and TVC upgrade-installations
              </>,
              <>
                Designed and maintained Azure DevOps pipelines for reliable and automated delivery
              </>,
              <>
                Contributed to backend development for 3DEXPERIENCE Widgets using JavaScript/Node.js, supporting widget business logic and data retrieval flows.
              </>,
              <>
                Designed and developed the PDF generation, integrations to downstream apps like SAP, PIM using Technia Integration Framework (TIF)
              </>,
              <>
                Worked on configuration and development of 3DEXPERIENCE 2018x, 2024x License to Cure platform with Agile methodology
              </>,
              <>
                End to end development of business reports using TVC Report generator
              </>,
              <>
                Performed code reviews, refactoring, and performance improvements
              </>,
              <>
                Onboarded new developers, conducted technical walkthroughs
              </>,
              <>
                Designed and developed REST-based HTTP APIs for third-party supplier integrations, reducing system dependency and cutting license costs.
              </>,
              <>
                Tools and Technologies: 3DEXPERIENCE v2018x-v2024x, Azure DevOps, Java, TCL, MQL, Git, Jenkins, Gradle, JIRA, Bitbucket, TIF and TVC.
              </>,
            ],
          },         
        ],
        images: [],
      },
      {
        company: "Infosys Technologies",
        timeframe: "2015 - 2022",
        roles: [
          {
            title: "Operations Lead for Spec Reader Application (Feb 2020 - Nov 2021)",
            achievements: [
              <>
                Led a team of 5 members and was responsible for end-to-end delivery of Spec Reader Application
              </>,
              <>
                Managed data movement using RClone from on-prem (Linux) servers to Azure cloud and then to the ElasticSearch cluster
              </>,
              <>
                Drove technical troubleshooting meetings, and collaborating with stakeholders to resolve issues and ensure smooth operations.
              </>,
            ],
          },
          {
            title: "3DEXPERIENCE Support Engineer (Feb 2017 - Jan 2020)",
            achievements: [
              <>
                Worked on the development and configuration of 3DEXPERIENCE R2018x Consumer Packaged Goods Platform
              </>,
              <>
                Involved in bug fixing, enhancements and business-run activities- technical design specification development, build preparation and deployment activities.
              </>,
            ],
          },
          {
            title: "Should Costing Engineer (Dec 2015 - Jan 2017)",
            achievements: [
              <>
                Analyzed the part design, and material in CATIA V5R10 and optimized manufacturing parameters to estimate the approximate standard time and cost
              </>,
              <>
                Involved in bug fixing, enhancements and business-run activities- technical design specification development, build preparation and deployment activities.
              </>,
            ],
          },
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Walchand College of Engineering, Sangli",
        description: (
          <>
            Studied post graduation in Mechanical Engineering specializing in Production engineering.
            <br />
            Published master thesis on "Optimization of process parameters on Resistance Seam Welding".
          </>
        ),
      },
      {
        name: "Vishwakarma Institute of Technology, Pune",
        description: <>Studied Bachelor's degree in Production Engineering.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "3DExperience PLM Platform",
        description: (
          <>Experienced in Customization, Development, Deployment, Upgrade and Run activities</>
        ),
        tags: [
          {
            name: "3DExperience",            
            icon: "3dexperience",
          },
          {
            name: "Java",            
            icon: "3dexperience",
          },
          {
            name: "TCL",            
            icon: "3dexperience",
          },
           {
            name: "MQL",            
            icon: "3dexperience",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          
        ],
      },
      {
        title: "Java EE",
        description: (
          <>Building backend code bases on Java EE and allied technologies</>
        ),
        tags: [
          {
            name: "Java 17",
            icon: "java",
          }
        ],
        // optional: leave the array empty if you don't want to display images
        images: [         
        ],
      },
	{
        title: "Azure Pipelines",
        description: (
          <>Building automated pipelines for CI/CD</>
        ),
        tags: [
          {
            name: "MS Azure",
            icon: "azure",
          }
        ],
      },
      {
        title: "ElasticSearch",
        description: (
          <>Studied the EKL stack for Observability techniques for 3DEXpereince Production platform</>
        ),
        tags: [
          {
            name: "ElasticSearch",
            icon: "elasticSearch",
          },
           {
            name: "Kibana",
            icon: "kibana",
          },
           {
            name: "Elastic Cloud",
            icon: "elasticSearch",
          }
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
         
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about my experiences with technology and life beyond code...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [

  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
