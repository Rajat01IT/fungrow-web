import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Zap, Users, TrendingUp, Award, Lightbulb, DollarSign } from 'lucide-react';

import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionTitle from '../components/ui/SectionTitle';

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

const COMPANY_FEATURES = [
    {
      icon: <Lightbulb />,
      title: 'Fresh Perspectives',
      description: 'Get innovative ideas and solutions from a generation that grew up with digital technology.',
      color: 'from-emerald-400 to-green-500',
    },
    {
      icon: <DollarSign />,
      title: 'Cost-Effective Talent',
      description: 'Access a pool of motivated talent for your projects at a fraction of the cost of traditional hiring.',
      color: 'from-cyan-400 to-teal-500',
    },
    {
      icon: <TrendingUp />,
      title: 'Build Your Talent Pipeline',
      description: 'Identify and nurture future stars. Many of our teens become interns and full-time hires.',
      color: 'from-violet-400 to-purple-500',
    },
    {
      icon: <Award />,
      title: 'Positive Social Impact',
      description: 'Empower the next generation by providing them with invaluable real-world experience.',
      color: 'from-amber-400 to-orange-500',
    },
  ];

const HeroSection = () => (
  <section className="relative bg-gray-50 dark:bg-dark-800 pt-24 md:pt-32 pb-16 md:pb-24 text-center overflow-hidden">
    <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-5 dark:opacity-10"></div>
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-secondary dark:text-white"
          variants={itemVariants}
        >
          Tap into the <span className="gradient-text">Next Generation</span> of Talent.
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400"
          variants={itemVariants}
        >
          Funngro is your secret weapon for getting projects done. Hire motivated, creative, and tech-savvy teens ready to make an impact.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center gap-4"
          variants={itemVariants}
        >
          <Link to="/signup-company">
            <Button size="lg">Post a Project</Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const FeaturesSection = () => (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Why Hire Teens from Funngro?"
          subtitle="Unlock a unique competitive advantage by leveraging the power of young, ambitious talent."
        />
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {COMPANY_FEATURES.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="h-full text-center p-8">
                <div className={`mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${feature.color} text-white`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-heading text-secondary dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );

export default function CompanyPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>For Companies | Funngro</title>
        <meta name="description" content="Hire talented and motivated teens for your projects. Funngro is the platform to connect with the next generation of innovators." />
      </Helmet>

      <HeroSection />
      <FeaturesSection />
    </motion.div>
  );
}