import { useState } from 'react';
import { Mail, Github, Linkedin, Menu } from 'lucide-react';
import './App.css'; // Assuming you have a CSS file for styles
const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const skills = ['JavaScript', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'Redux', 'Firebase', 'RESTful APIs', 'Tailwind CSS', 'Git & GitHub'];

  const navigationItems = [
    { name: 'About', href: '#summary' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  const projectData = [
    {
      title: 'PENTAVISTA CRM Platform Frontend',
      description: 'Contributed to the client-side development for the PENTAVISTA CRM platform for the startup www.webmentis.com, translating business requirements into a functional and responsive user interface. Engineered robust UI components for core CRM features.',
      liveLink: 'https://penta-vista-kendo-n6kq.vercel.app/',
      githubLink: 'https://github.com/fk58/PentaVista-Kendo-',
    },
    {
      title: 'Full-Stack E-Commerce Website',
      description: 'Architected a full-stack e-commerce application with a React.js frontend and a Node.js backend. Built a secure RESTful API to manage products, user authentication, and shopping cart functionality.',
      liveLink: 'https://my-grocery-app-frontend.onrender.com',
      githubLink: 'https://github.com/fk58/My-Grocery-App',
    },
    {
      title: 'Real-Time Contact Management App',
      description: 'Built a dynamic contact management web application using React.js and Firebase. Implemented full CRUD functionality with data persisting in real-time to a Firebase backend.',
      liveLink: 'https://fire-base-contact-app-pearl.vercel.app/',
      githubLink: 'https://github.com/fk58/FireBase-Contact-App',
    },
    {
      title: 'Food Search Website',
      description: 'Created a static food search website to demonstrate foundational React.js skills, including component creation, state management with hooks (useState, useEffect), and handling user input.',
      liveLink: 'https://food-zone-fxvuwq4ym-farukh-khans-projects-add895a5.vercel.app/',
      githubLink: 'https://github.com/fk58/FoodZone',
    },
  ];

  const experienceData = [
    {
      title: 'MIS Executive',
      company: 'Lenskart.com',
      location: 'Delhi',
      dates: 'June 2022 – October 2024',
      description: 'Managed and analyzed large datasets to generate insightful reports, improving operational efficiency. Developed and maintained MIS reports and dashboards, demonstrating strong attention to detail and data accuracy.',
    },
    {
      title: 'Bachelor of Science in Biology',
      company: 'Dr. Bhimrao Ambedkar University, Agra',
      location: '',
      dates: 'Graduated: 2023',
      description: '',
    },
    {
      title: 'Intermediate',
      company: 'UP Board',
      location: '',
      dates: '2020',
      description: '',
    },
    {
      title: 'High school',
      company: 'CBSE Board',
      location: '',
      dates: '2018',
      description: '',
    },
  ];

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="antialiased font-inter text-gray-800 bg-gray-100">
      <style>
        {`
          .timeline-item::before {
            content: '';
            position: absolute;
            left: -31px;
            top: 50%;
            transform: translateY(-50%);
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: #0891b2;
            border: 4px solid #f8f9fa;
          }
        `}
      </style>
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-cyan-700">Farukh Khan</a>
          <div className="hidden md:flex space-x-8">
            {navigationItems.map(item => (
              <a key={item.name} href={item.href} className="text-gray-600 hover:text-cyan-700 transition duration-300">
                {item.name}
              </a>
            ))}
          </div>
          <button onClick={handleMobileMenuToggle} className="md:hidden text-gray-600 focus:outline-none">
            <Menu />
          </button>
        </nav>
        {isMobileMenuOpen && (
          <div className="md:hidden px-6 pb-4">
            {navigationItems.map(item => (
              <a key={item.name} href={item.href} className="block py-2 text-gray-600 hover:text-cyan-700">
                {item.name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="container mx-auto px-6 py-12">
        <section id="hero" className="text-center py-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800">Farukh Khan</h1>
          <p className="mt-4 text-xl text-gray-600">From MIS Executive to Passionate Web Developer</p>
          <div className="mt-8 flex justify-center space-x-6">
            <a href="mailto:fk587712@gmail.com" className="text-gray-500 hover:text-cyan-700 transition duration-300" title="Email">
              <Mail size={32} />
            </a>
            <a href="https://linkedin.com/in/farukh-khan-a957561b2" target="_blank" className="text-gray-500 hover:text-cyan-700 transition duration-300" title="LinkedIn">
              <Linkedin size={32} />
            </a>
            <a href="https://github.com/fk58" target="_blank" className="text-gray-500 hover:text-cyan-700 transition duration-300" title="GitHub">
              <Github size={32} />
            </a>
          </div>
        </section>

        <section id="summary" className="py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">About Me</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              A detail-oriented MIS Executive with 2.4 years of experience who successfully transitioned into web development, driven by a passion for coding and building impactful applications. A highly motivated, self-taught developer with a strong foundation in creating modern, responsive user interfaces with **React.js**. Eager to apply my technical skills and professional background to contribute to a collaborative development team and create robust, high-performance web applications.
            </p>
          </div>
        </section>

        <section id="skills" className="py-16 bg-white rounded-xl shadow-md">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-10">Technical Skills</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill, index) => (
                <span key={index} className="bg-cyan-100 text-cyan-800 text-sm font-medium px-4 py-2 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-10">Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projectData.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <h3 className="text-xl font-bold text-cyan-700">{project.title}</h3>
                <p className="mt-2 text-gray-600">{project.description}</p>
                <div className="mt-4 flex space-x-4">
                  <a href={project.liveLink} target="_blank" className="text-white bg-cyan-600 hover:bg-cyan-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Live Demo</a>
                  <a href={project.githubLink} target="_blank" className="text-gray-700 bg-gray-200 hover:bg-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Source Code</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="py-16">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-10">Experience & Education</h2>
            </div>
            <div className="relative border-l-2 border-cyan-600 ml-4 pl-8 space-y-12">
              {experienceData.map((item, index) => (
                <div key={index} className="timeline-item relative">
                  <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                  <p className="font-medium text-cyan-700">{item.company}{item.location && `, ${item.location}`}</p>
                  <p className="text-sm text-gray-500">{item.dates}</p>
                  {item.description && <p className="mt-2 text-gray-600">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2024 Farukh Khan. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
