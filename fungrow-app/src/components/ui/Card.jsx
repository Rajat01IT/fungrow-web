import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * Reusable Card component with glassmorphism effect
 *
 * @param {object} props
 * @param {'glass'|'gradient'|'outline'|'simple'} props.variant - Card style
 * @param {boolean} props.hover - Enable hover effects
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional classes
 * @param {object} props.animation - Custom Framer Motion animation variants
 */
export default function Card({
  variant = 'glass',
  hover = true,
  children,
  className = '',
  animation,
  ...props
}) {
  const variants = {
    glass: 'glass-card p-6 md:p-8',
    gradient: 'relative overflow-hidden rounded-2xl p-6 md:p-8 text-white',
    outline: 'border border-gray-200 dark:border-dark-600 rounded-2xl p-6 md:p-8',
    simple: 'bg-white dark:bg-dark-800 rounded-2xl p-6 md:p-8 shadow-sm',
  };

  const defaultAnimation = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.5 },
  };

  return (
    <motion.div
      className={`${variants[variant]} ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''} ${className}`}
      {...(animation || defaultAnimation)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

Card.propTypes = {
  variant: PropTypes.oneOf(['glass', 'gradient', 'outline', 'simple']),
  hover: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  animation: PropTypes.object,
};
