import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, Filter } from 'lucide-react';

import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
};

// Dummy project data
const DUMMY_PROJECTS = [
  { id: 1, title: 'Create a Logo for a New Startup', company: 'Innovate Inc.', category: 'Graphic Design', payout: 150, skills: ['Logo Design', 'Branding'] },
  { id: 2, title: 'Write 3 Blog Posts about AI', company: 'TechWeekly', category: 'Content Writing', payout: 200, skills: ['Writing', 'SEO', 'AI'] },
  { id: 3, title: 'Build a Landing Page with React', company: 'SaaSify', category: 'Web Development', payout: 500, skills: ['React', 'TailwindCSS', 'HTML'] },
  { id: 4, title: 'Analyze Customer Survey Data', company: 'DataDriven Co.', category: 'Data Analysis', payout: 300, skills: ['Excel', 'Data Visualization'] },
  { id: 5, title: 'Edit a 2-minute Promotional Video', company: 'Viddy', category: 'Video Editing', payout: 250, skills: ['Premiere Pro', 'After Effects'] },
  { id: 6, title: 'Manage Social Media for a Week', company: 'SocialBuzz', category: 'Social Media', payout: 100, skills: ['Content Creation', 'Scheduling'] },
];

const ProjectsHeader = () => (
  <section className="bg-gray-50 dark:bg-dark-800 pt-24 md:pt-32 pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold font-heading">Explore Projects</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">Find the perfect project to showcase your skills and start earning.</p>
      </div>
      <div className="mt-8 max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for projects (e.g., 'React', 'logo design')"
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
          />
        </div>
        <Button variant="outline" className="flex items-center justify-center gap-2">
          <Filter className="w-4 h-4" />
          <span>Filters</span>
        </Button>
      </div>
    </div>
  </section>
);

const ProjectsGrid = () => (
  <section className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {DUMMY_PROJECTS.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
            <Card className="h-full flex flex-col">
              <div className="p-6 flex-grow">
                <p className="text-sm text-primary font-semibold mb-1">{project.category}</p>
                <h3 className="text-xl font-bold font-heading text-secondary dark:text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">by {project.company}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 rounded-md">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t border-gray-100 dark:border-dark-700 flex justify-between items-center">
                <p className="text-lg font-bold text-green-500">${project.payout}</p>
                <Link to={`/projects/${project.id}`}>
                  <Button size="sm">View Details</Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default function ProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>Projects | Funngro</title>
        <meta name="description" content="Browse and apply for paid projects from top companies. Find your next challenge on Funngro." />
      </Helmet>

      <ProjectsHeader />
      <ProjectsGrid />
    </motion.div>
  );
}