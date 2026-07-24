import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * Section title component with gradient text option
 *
 * @param {object} props
 * @param {string} props.title - Main heading
 * @param {string} props.subtitle - Sub heading description
 * @param {boolean} props.gradient - Whether to use gradient text
 * @param {'left'|'center'} props.align - Text alignment
 * @param {boolean} props.light - Light mode for dark backgrounds
 */
export default function SectionTitle({
  title,
  subtitle,
  gradient = true,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <motion.div
      className={`max-w-3xl mx-auto mb-12 md:mb-16 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4 ${
          gradient
            ? 'gradient-text'
            : light
              ? 'text-white'
              : 'text-secondary dark:text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl ${light ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

SectionTitle.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  gradient: PropTypes.bool,
  align: PropTypes.oneOf(['left', 'center']),
  light: PropTypes.bool,
  className: PropTypes.string,
};
