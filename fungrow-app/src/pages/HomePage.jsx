import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, Zap, TrendingUp, Users } from 'lucide-react';

import { STATS, FEATURES, HOW_IT_WORKS, TESTIMONIALS, FAQS } from '../utils/constants';

import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionTitle from '../components/ui/SectionTitle';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Accordion from '../components/ui/Accordion';
import StarRating from '../components/ui/StarRating';
import HeroIllustration from '../assets/hero-illustration.svg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

const HeroSection = () => (
  <section className="relative overflow-hidden bg-white dark:bg-dark-900 pt-20 md:pt-28 pb-16 md:pb-24">
    <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-5 dark:opacity-10"></div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        className="text-center md:text-left"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-secondary dark:text-white"
          variants={itemVariants}
        >
          Where Teens <span className="gradient-text">Learn, Earn,</span> and <span className="gradient-text">Grow</span>.
        </motion.h1>
        <motion.p
          className="mt-6 max-w-xl mx-auto md:mx-0 text-lg md:text-xl text-gray-500 dark:text-gray-400"
          variants={itemVariants}
        >
          Funngro is the ultimate platform for ambitious teens to gain real-world experience, master in-demand skills, and build a standout portfolio by working on paid projects from innovative companies.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center md:justify-start gap-4"
          variants={itemVariants}
        >
          <Link to="/signup">
            <Button size="lg" className="w-full sm:w-auto">Get Started</Button>
          </Link>
          <Link to="/projects">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">Explore Projects</Button>
          </Link>
        </motion.div>
      </motion.div>
      <motion.div
        className="relative h-64 md:h-auto"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
      >
        <img src={HeroIllustration} alt="Abstract illustration of shapes and connections" className="absolute inset-0 w-full h-full object-contain" />
      </motion.div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat) => (
          <AnimatedCounter key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Unlock Your Potential"
        subtitle="Funngro provides everything you need to kickstart your career before you even leave high school."
      />
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        {FEATURES.map((feature, i) => (
          <motion.div key={feature.title} variants={itemVariants}>
            <Card className="h-full text-center">
              <div className={`mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${feature.color}`}>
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

const HowItWorksSection = () => (
  <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-800">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="How It Works"
        subtitle="Four simple steps to start your journey from learner to earner."
      />
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-gray-200 dark:bg-dark-700 hidden md:block" aria-hidden="true"></div>
        <motion.div
          className="space-y-12 md:space-y-0 md:grid md:grid-cols-4 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {HOW_IT_WORKS.map((step) => (
            <motion.div key={step.step} className="text-center" variants={itemVariants}>
              <div className="relative flex justify-center items-center mb-4">
                <div className="w-12 h-12 rounded-full gradient-bg text-white font-bold text-xl flex items-center justify-center z-10">
                  {step.step}
                </div>
              </div>
              <h3 className="text-lg font-bold font-heading text-secondary dark:text-white mb-1">{step.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Success Stories from Our Teens"
        subtitle="Don't just take our word for it. Here's what our community members have to say."
      />
      <div className="grid md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((testimonial) => (
          <Card key={testimonial.name} variant="outline" className="flex flex-col sm:flex-row gap-6 items-start">
            <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-secondary dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
                <StarRating rating={testimonial.rating} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const FaqSection = () => (
  <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-800">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Frequently Asked Questions"
        subtitle="Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us."
      />
      <Accordion items={FAQS} />
    </div>
  </section>
);

const CtaSection = () => (
  <section className="relative py-20 md:py-32 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-10 dark:opacity-20"></div>
    <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight">
          <span className="gradient-text">Ready to Build Your Future?</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400">
          Join thousands of teens who are already learning valuable skills, earning money, and creating opportunities for themselves on Funngro. Your journey starts now.
        </p>
        <div className="mt-8">
          <Link to="/signup">
            <Button size="lg" className="w-full sm:w-auto text-lg">
              <Zap className="w-5 h-5 mr-2" />
              Sign Up for Free
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>Funngro - Learn, Earn, and Grow | Real Projects for Teens</title>
        <meta name="description" content="Funngro is the leading platform for teens to gain real-world experience, learn in-demand skills, and earn money by working on projects from top companies." />
        <meta property="og:title" content="Funngro - Learn, Earn, and Grow" />
        <meta property="og:description" content="The ultimate platform for ambitious teens to build their future." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </motion.div>
  );
}