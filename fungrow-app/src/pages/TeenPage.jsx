import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Briefcase, DollarSign, Lightbulb, Star } from 'lucide-react';

import { BENEFITS, HOW_IT_WORKS, TESTIMONIALS } from '../utils/constants';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionTitle from '../components/ui/SectionTitle';
import StarRating from '../components/ui/StarRating';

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

const HeroSection = () => (
  <section className="relative bg-gray-50 dark:bg-dark-800 pt-24 md:pt-32 pb-16 md:pb-24 text-center overflow-hidden">
    <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-5 dark:opacity-10"></div>
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-secondary dark:text-white"
          variants={itemVariants}
        >
          Your Future Career <span className="gradient-text">Starts Today</span>.
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400"
          variants={itemVariants}
        >
          Stop just learning and start doing. Funngro connects you with real companies for paid projects that build your skills, your resume, and your bank account.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center gap-4"
          variants={itemVariants}
        >
          <Link to="/signup">
            <Button size="lg">Join for Free</Button>
          </Link>
          <Link to="/projects">
            <Button size="lg" variant="outline">See Projects</Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const BenefitsSection = () => (
  <section className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Why Funngro is a Game-Changer for Teens"
        subtitle="We provide the tools, opportunities, and support you need to get a head start on your career."
      />
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        {BENEFITS.map((benefit) => (
          <motion.div key={benefit.title} variants={itemVariants}>
            <Card className="h-full text-center p-8">
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-primary/10 text-primary">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-secondary dark:text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-500 dark:text-gray-400">{benefit.description}</p>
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
          {TESTIMONIALS.slice(0, 2).map((testimonial) => (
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

export default function TeenPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>For Teens | Funngro</title>
        <meta name="description" content="Start your career journey with Funngro. Gain real-world experience, build your portfolio, and earn money by working on exciting projects." />
      </Helmet>

      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      <TestimonialsSection />
    </motion.div>
  );
}