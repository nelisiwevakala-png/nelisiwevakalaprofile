import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudy } from './components/CaseStudy';
import backgroundImage from 'figma:asset/afabc80c3a1b22163ccc5f8fa179cc56635ea655.png';

const projects = [
  {
    id: 'project1',
    label: 'Project 1',
    title: 'Project 1 — Mobile Banking',
    description: 'A clean mobile banking experience for everyday users.',
  },
  {
    id: 'project2',
    label: 'Project 2',
    title: 'Project 2 — E‑commerce Checkout',
    description: 'Reducing drop-off during checkout for a mid-size retailer.',
  },
  {
    id: 'project3',
    label: 'Project 3',
    title: 'Project 3 — Health Tracker',
    description: 'Helping users form healthy habits through micro-motivations.',
  },
  {
    id: 'project4',
    label: 'Project 4',
    title: 'Project 4 — SaaS Dashboard',
    description: 'Improving discoverability and analytics for business users.',
  },
];

const caseStudies = [
  {
    id: 'project1',
    title: 'Project 1 — Mobile Banking',
    brief:
      'A neo-bank app redesign to help non-tech-savvy users manage everyday finances. Timeline: 10 weeks. Role: Lead UX/UI.',
    problem:
      'Users find onboarding confusing and struggle to perform basic tasks like paying bills — resulting in low activation and frequent support requests.',
    solution:
      'Redesigned onboarding with progressive disclosure, simplified information architecture, and an in-app guided flow for bill payments — reducing task time and support calls.',
    processSteps: [
      {
        title: 'Empathize',
        description: 'Interviews (12), contextual inquiries, personas',
      },
      {
        title: 'Define',
        description: 'Key pain: confusing IA and long onboarding forms',
      },
      {
        title: 'Ideate',
        description: 'Sketches, site map, rapid wireframes',
      },
      {
        title: 'Prototype',
        description: 'High‑fidelity clickable prototype (Figma)',
      },
      {
        title: 'Test',
        description: 'Usability tests (n=8) + 2 iterations',
      },
    ],
    screens: [{ name: 'Onboarding' }, { name: 'Home Dashboard' }, { name: 'Payments Flow' }],
    outcomes:
      'Activation rate +18%, onboarding completion time −34%, support requests for payments −42%.',
    sidebar: {
      role: 'Lead UX/UI Designer',
      tools: 'Figma, Miro, Lookback, Hotjar',
      deliverables: 'Wireframes, prototype, usability report, design system tokens',
    },
  },
  {
    id: 'project2',
    title: 'Project 2 — E‑commerce Checkout',
    brief:
      'Optimize the checkout flow for a retail brand with high cart abandonment. Timeline: 8 weeks.',
    problem: 'Many users abandon at checkout citing complicated forms and unexpected shipping costs.',
    solution:
      'Introduced a progressive checkout (one-column, address autocomplete), price transparency, and trust indicators.',
    processSteps: [
      {
        title: 'Empathize',
        description: 'Analytics + customer support transcripts',
      },
      {
        title: 'Define',
        description: 'Top pain: hidden costs',
      },
      {
        title: 'Ideate',
        description: 'Wireframes & AB test ideas',
      },
      {
        title: 'Prototype',
        description: 'Clickable flows',
      },
      {
        title: 'Test',
        description: 'A/B tests on 2 variants',
      },
    ],
    screens: [{ name: 'Cart' }, { name: 'Checkout Step' }, { name: 'Order Confirmation' }],
    outcomes: 'Checkout completion +11%, average order value +6%.',
    sidebar: {
      role: 'Product Designer',
      tools: 'Figma, Google Analytics, Optimizely',
    },
  },
  {
    id: 'project3',
    title: 'Project 3 — Health Tracker',
    brief:
      'Design a simple habit-forming health tracker to increase daily activity for busy users.',
    problem:
      'Users start but quickly drop off because tracking feels like a chore and rewards are unclear.',
    solution:
      'Micro‑interactions, streak feedback, and simple daily micro-goals to keep users engaged.',
    processSteps: [
      {
        title: 'Empathize',
        description: 'Diary studies (n=10)',
      },
      {
        title: 'Define',
        description: 'Low engagement after week 1',
      },
      {
        title: 'Ideate',
        description: 'Gamification concepts',
      },
      {
        title: 'Prototype',
        description: 'Low-fi + hi-fi prototypes',
      },
      {
        title: 'Test',
        description: 'Beta test (n=30) for 14 days',
      },
    ],
    screens: [{ name: 'Daily Check‑in' }, { name: 'Progress' }, { name: 'Reward Modal' }],
    outcomes: '14‑day retention +24%, average actions/day +28%.',
    sidebar: {
      role: 'UX Designer',
      tools: 'Figma, Amplitude, Notion',
    },
  },
  {
    id: 'project4',
    title: 'Project 4 — SaaS Dashboard',
    brief:
      'Improve discoverability of analytics and reduce time-to-insight for power users.',
    problem:
      'Users struggle to find key metrics and create custom reports; many rely on exports to CSV.',
    solution:
      'Introduced a customizable dashboard, templated reports, and an improved navigation model.',
    processSteps: [
      {
        title: 'Empathize',
        description: 'Contextual interviews with admins',
      },
      {
        title: 'Define',
        description: 'Hard to find custom reporting',
      },
      {
        title: 'Ideate',
        description: 'Card-based dashboards',
      },
      {
        title: 'Prototype',
        description: 'Interactive prototypes with filters',
      },
      {
        title: 'Test',
        description: 'Remote usability tests',
      },
    ],
    screens: [{ name: 'Dashboard' }, { name: 'Report Builder' }, { name: 'Settings' }],
    outcomes: 'Time-to-insight −40%, templated reports used by 68% of admins.',
    sidebar: {
      role: 'Product Designer',
      tools: 'Figma, SQL, Looker',
    },
  },
];

export default function App() {
  return (
    <div className="min-h-screen relative" style={{ color: 'var(--portfolio-text)' }}>
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          filter: 'blur(3px)'
        }}
      />
      {/* Dark Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.75)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto my-10 px-6">
        <Header />
        
        <div id="home">
          <LandingPage />
        </div>

        <Hero />

        <section id="projects" className="mt-12">
          <h2>Projects</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.description}
                label={project.label}
              />
            ))}
          </div>
        </section>

        <main className="mt-9">
          {caseStudies.map((study) => (
            <CaseStudy
              key={study.id}
              id={study.id}
              title={study.title}
              brief={study.brief}
              problem={study.problem}
              solution={study.solution}
              processSteps={study.processSteps}
              screens={study.screens}
              outcomes={study.outcomes}
              sidebar={study.sidebar}
            />
          ))}
        </main>

        <footer id="contact" className="mt-10 p-5 text-center" style={{ color: 'var(--portfolio-text-muted)' }}>
          <h3 className="mb-4" style={{ color: 'var(--portfolio-text)' }}>Get In Touch</h3>
          <div className="flex flex-col items-center gap-2 mb-6">
            <a 
              href="mailto:nelisiwelucyvakala@gmail.com"
              className="hover:underline"
              style={{ color: 'var(--portfolio-green)' }}
            >
              nelisiwelucyvakala@gmail.com
            </a>
            <a 
              href="tel:+0680059390"
              className="hover:underline"
              style={{ color: 'var(--portfolio-green)' }}
            >
              0680059390
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} Nelisiwe Lucy Vakala. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
