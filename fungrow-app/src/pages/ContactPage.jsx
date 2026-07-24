import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, MapPin } from 'lucide-react';

import Button from '../components/ui/Button';

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, delay: 0.2 },
  },
};

const ContactInfo = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-3xl font-bold font-heading">Get in Touch</h2>
      <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">
        We'd love to hear from you! Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
      </p>
    </div>
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white">
          <Mail className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-secondary dark:text-white">Email</h3>
          <p className="text-gray-500 dark:text-gray-400">General Inquiries</p>
          <a href="mailto:hello@funngro.com" className="text-primary hover:underline">hello@funngro.com</a>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-secondary dark:text-white">Our Office</h3>
          <p className="text-gray-500 dark:text-gray-400">123 Innovation Drive, Tech Park, Bangalore, 560102</p>
        </div>
      </div>
    </div>
  </div>
);

const ContactForm = () => (
  <motion.form
    className="space-y-6 p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-lg border border-gray-100 dark:border-dark-700"
    variants={itemVariants}
    initial="hidden"
    animate="visible"
    onSubmit={(e) => e.preventDefault()}
  >
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">Full Name</label>
      <input type="text" name="name" id="name" required className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
    </div>
    <div>
      <label htmlFor="email" className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">Email Address</label>
      <input type="email" name="email" id="email" required className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
    </div>
    <div>
      <label htmlFor="message" className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">Message</label>
      <textarea name="message" id="message" rows="4" required className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-all"></textarea>
    </div>
    <div>
      <Button type="submit" className="w-full" size="lg">Send Message</Button>
    </div>
  </motion.form>
);

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Funngro</title>
        <meta name="description" content="Have questions? Contact the Funngro team. We're here to help you on your journey." />
      </Helmet>
      <div className="pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}