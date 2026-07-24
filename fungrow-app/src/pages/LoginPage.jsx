import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LogIn, Mail, Lock } from 'lucide-react';

import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LoginPage = () => {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <>
      <Helmet>
        <title>Login | Funngro</title>
        <meta name="description" content="Log in to your Funngro account." />
      </Helmet>
      <div className="min-h-screen bg-gray-50 dark:bg-dark-800 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Link to="/" className="inline-block">
              <div className="w-12 h-12 mx-auto rounded-2xl gradient-bg flex items-center justify-center text-white font-bold text-2xl">
                F
              </div>
            </Link>
            <h2 className="mt-6 text-3xl font-extrabold text-secondary dark:text-white font-heading">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Log in to continue your journey.
            </p>
          </motion.div>

          <Card variant="simple" className="p-8" animation={{ initial: "hidden", animate: "visible", variants: { visible: { transition: { staggerChildren: 0.1 } } } }}>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="flex justify-between items-baseline">
                  <label htmlFor="password" className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Button type="submit" fullWidth size="lg">
                  <LogIn className="w-5 h-5 mr-2" />
                  Log in
                </Button>
              </motion.div>
            </form>
          </Card>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center text-sm text-gray-600 dark:text-gray-400"
          >
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-primary hover:underline">
              Sign up
            </Link>
          </motion.p>
        </div>
      </div>
    </>
  );
};

export default LoginPage;