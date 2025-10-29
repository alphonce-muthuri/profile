"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Menu, X, ExternalLink, Briefcase, Code, Rocket } from 'lucide-react';

interface Credential {
  role: string;
  username: string;
  password: string;
}

interface DemoAccess {
  url: string;
  credentials: Credential[];
  note: string;
}

interface Project {
  name: string;
  description: string;
  technologies: string[];
  status: string;
  link?: string;
  demoAccess?: DemoAccess;
  credentials?: string;
}

interface Experience {
  company: string;
  role: string;
  description: string;
  technologies: string[];
}

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const technologies: string[] = [
    'Next.js', 'Django', 'NextAuth', 'TypeScript', 'Prisma', 'Drizzle', 
    'Zabbix', 'Znuny', 'Laravel', 'Python', 'Java', 'Unix/Linux', 
    'Daraja API', 'Robotics', 'eCommerce'
  ];

  const experiences: Experience[] = [
    {
      company: 'Atlancis Technologies',
      role: 'Software Engineer',
      description: 'Built monitoring solutions and migration of their ticketing system. Was also involved in migration and development of Kebs website',
      technologies: ['Django', 'Zabbix', 'Perl', 'Automation']
    },
    {
      company: 'Pacti LLp',
      role: 'Tech Lead - Payroll Application',
      description: 'Leading development of enterprise payroll system with employee management, salary computation, and automated integrations for reports, invoicing, and compliance.',
      technologies: ['Next.js', 'flutterwave', 'PostgreSQL']
    },
    {
      company: 'BlisGlobal',
      role: 'Software Developer',
      description: 'Worked on educating robotics to students aged 8-17',
      technologies: ['c++', 'Java', 'scratch', 'Arduino']
    }
  ];

  const projects: Project[] = [
    {
      name: 'Payroll Application',
      description: 'Enterprise payroll system handling employee management, salary computation, P10 generations, automated reports, email notifications, and PDF invoicing. Currently in production as Tech Lead.',
      technologies: ['Next.js', 'Django', 'NextAuth', 'PostgreSQL', 'Unix/Linux'],
      status: 'In Production',
      link: 'https://karimba.vercel.app',
      demoAccess: {
        url: 'https://karimba.vercel.app',
        credentials: [
          { role: 'Admin', username: 'mosesnjuguna@gmail.com', password: 'Moses@123' }
        ],
        note: 'Demo environment'
      }
    },
    {
      name: 'Ticketing System',
      description: 'Internal support automation system built with Perl and Znuny framework. Streamlines ticket management and customer support workflows.',
      technologies: ['Perl', 'Znuny'],
      status: 'Deployed'
    },
    {
      name: 'Learning Management System',
      description: 'Comprehensive LMS platform for course management, student tracking, assessments, and progress monitoring. Features real-time collaboration and analytics dashboard.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      status: 'Live'
    },
    {
      name: 'Invoice & Payment System',
      description: 'Integrated payment processing system with Daraja API and POS modules. Handles invoicing, payment tracking, and reconciliation.',
      technologies: ['Daraja API', 'Python', 'POS Integration', 'APIs'],
      status: 'Live'
    },
    {
      name: 'Hospital Management System',
      description: 'Comprehensive system managing patient records, billing, appointments, and inventory. Streamlines hospital operations and record-keeping.',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
      status: 'Deployed'
    },
    {
      name: 'Chatbot & Monitoring Systems',
      description: 'Automated monitoring and alerting system using Zabbix with custom Python scripts. Includes chatbot for system status queries.',
      technologies: ['Zabbix', 'Python', 'Automation', 'APIs'],
      status: 'Active'
    },
    {
      name: 'KEBS Project',
      description: 'Contributed to Kenya Bureau of Standards automation project. Focused on API integrations and workflow automation.',
      technologies: ['Django'],
      status: 'Completed'
    },
    {
      name: 'Client Applications',
      description: 'Various custom applications for enterprise clients including CRM systems, inventory management, and business intelligence dashboards.',
      technologies: ['Laravel', 'Next.js', 'Django', 'Go'],
      status: 'Multiple Projects'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Alphonce Muthuri
              </h1>
              <p className="text-sm text-slate-400">Software Engineer | Tech Lead</p>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('about')} className="text-slate-300 hover:text-cyan-400 transition">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-slate-300 hover:text-cyan-400 transition">
                Projects
              </button>
              <button onClick={() => scrollToSection('experience')} className="text-slate-300 hover:text-cyan-400 transition">
                Experience
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-slate-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3">
              <button onClick={() => scrollToSection('about')} className="text-slate-300 hover:text-cyan-400 transition text-left">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-slate-300 hover:text-cyan-400 transition text-left">
                Projects
              </button>
              <button onClick={() => scrollToSection('experience')} className="text-slate-300 hover:text-cyan-400 transition text-left">
                Experience
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <Badge variant="outline" className="border-cyan-500 text-cyan-400 px-4 py-1">
              Available for Projects
            </Badge>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Building Enterprise Solutions
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            I'm a software engineer and current Tech Lead for a Payroll Application. I've worked on enterprise systems and automation projects across multiple domains including fintech, eCommerce, and infrastructure monitoring.
          </p>
          <Button 
            onClick={() => scrollToSection('projects')}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
          >
            <Rocket className="mr-2" size={20} />
            View My Work
          </Button>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-3 text-slate-100">Technologies & Tools</h3>
            <p className="text-slate-400">Core technologies I work with</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <Badge 
                key={tech} 
                variant="secondary"
                className="bg-slate-800 text-slate-100 border border-slate-700 hover:border-cyan-500 hover:bg-slate-750 transition px-4 py-2 text-sm"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <Separator className="container mx-auto bg-slate-800" />

      {/* Experience Section */}
      <section id="experience" className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-3 text-slate-100">Professional Experience</h3>
            <p className="text-slate-400">Companies I've worked with</p>
          </div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Briefcase className="text-cyan-400" size={20} />
                      <CardTitle className="text-slate-100">{exp.company}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-lg text-slate-300 font-medium">
                    {exp.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-slate-700 text-slate-200">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="container mx-auto bg-slate-800" />

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-3 text-slate-100">Featured Projects</h3>
            <p className="text-slate-400">A selection of my recent work</p>
          </div>
          
          {/* Featured Payroll Application - Full Width */}
          <div className="mb-8">
            <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <Code className="text-cyan-400 mt-1" size={28} />
                  <Badge variant="outline" className="border-green-500 text-green-400">
                    {projects[0].status}
                  </Badge>
                </div>
                <CardTitle className="text-slate-100 text-2xl">{projects[0].name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 mb-4 text-base">{projects[0].description}</p>
                
                {/* Demo Access Section */}
                {projects[0].demoAccess && (
                  <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="border-amber-500 text-amber-400">
                        Live Demo Available
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-300 mb-1">Demo URL:</p>
                        <a 
                          href={projects[0].demoAccess.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-cyan-400 font-mono break-all hover:underline"
                        >
                          {projects[0].demoAccess.url}
                        </a>
                      </div>
                      
                      {projects[0].demoAccess.credentials.map((cred, idx) => (
                        <div key={idx} className="border-t border-slate-700 pt-2">
                          <p className="text-xs font-semibold text-slate-300 mb-2">{cred.role} Access:</p>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-400">Username:</span>
                              <code className="text-xs text-slate-200 bg-slate-800 px-2 py-1 rounded">{cred.username}</code>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-400">Password:</span>
                              <code className="text-xs text-slate-200 bg-slate-800 px-2 py-1 rounded">{cred.password}</code>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-700">
                        {projects[0].demoAccess.note}
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {projects[0].technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="bg-slate-700 text-slate-200 text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {projects[0].link && (
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full md:w-auto border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white"
                    onClick={() => window.open(projects[0].link, '_blank')}
                  >
                    <ExternalLink className="mr-2" size={16} />
                    View Live Project
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Other Projects - Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.slice(1).map((project, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between mb-1">
                    <Code className="text-cyan-400 mt-1" size={20} />
                    <Badge variant="outline" className="border-green-500 text-green-400 text-xs">
                      {project.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-slate-100 text-lg">{project.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col pt-2">
                  <p className="text-slate-400 mb-3 flex-grow text-sm">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-slate-700 text-slate-200 text-xs py-0">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  {project.link && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white"
                      onClick={() => window.open(project.link, '_blank')}
                    >
                      <ExternalLink className="mr-2" size={14} />
                      View Project
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400">
            <p className="mb-2">© {new Date().getFullYear()} Alphonce Muthuri. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}