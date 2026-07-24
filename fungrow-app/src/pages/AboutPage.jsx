import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Users, Target, Heart, Rocket } from 'lucide-react';

import SectionTitle from '../components/ui/SectionTitle';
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

const VALUES = [
    { icon: <Rocket />, title: 'Empowerment', description: 'We believe in giving teens the tools and autonomy to shape their own futures.' },
    { icon: <Heart />, title: 'Safety First', description: 'Creating a secure and supportive environment is our top priority.' },
    { icon: <Target />, title: 'Real-World Learning', description: 'Experience is the best teacher. We bridge the gap between education and industry.' },
    { icon: <Users />, title: 'Community', description: 'Fostering a network of ambitious peers, mentors, and companies.' },
];

const HeroSection = () => (
  <section className="relative bg-gray-50 dark:bg-dark-800 pt-24 md:pt-32 pb-16 md:pb-24 text-center">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.h1
        className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Our Mission: To <span className="gradient-text">Empower</span> the Next Generation.
      </motion.h1>
      <motion.p
        className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        We're building a world where every teen has the opportunity to discover their passion, gain practical skills, and start building a meaningful career before they even graduate.
      </motion.p>
    </div>
  </section>
);

const StorySection = () => (
    <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg dark:prose-invert mx-auto text-gray-600 dark:text-gray-400">
                <p>Funngro was born from a simple observation: there's a huge gap between what students learn in school and what they need to succeed in the real world. We saw millions of bright, ambitious teenagers eager to contribute, and thousands of companies looking for fresh talent and new ideas.</p>
                <p>We decided to build the bridge. Funngro is more than just a platform; it's a movement to redefine early career development. We're creating a safe, structured ecosystem where teens can take on real projects, earn their first paycheck, and build a portfolio that truly reflects their capabilities.</p>
                <p>Our journey is just beginning, and we're excited to have you be a part of it.</p>
            </div>
        </div>
    </section>
);

const ValuesSection = () => (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Our Core Values" />
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {VALUES.map((value) => (
            <motion.div key={value.title} variants={itemVariants}>
              <Card className="h-full text-center p-8">
                <div className="mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-primary/10 text-primary">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold font-heading text-secondary dark:text-white mb-2">{value.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>About Us | Funngro</title>
        <meta name="description" content="Learn about Funngro's mission to empower teens with real-world skills and career opportunities." />
      </Helmet>

      <HeroSection />
      <StorySection />
      <ValuesSection />
    </motion.div>
  );
}