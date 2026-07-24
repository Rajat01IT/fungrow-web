import { useInView } from 'framer-motion';
import { useRef } from 'react';
import useCountUp from '../../hooks/useCountUp';
import PropTypes from 'prop-types';

/**
 * Animated counter that counts up when scrolled into view
 *
 * @param {object} props
 * @param {number} props.value - Target number
 * @param {string} props.suffix - Suffix (e.g., '+')
 * @param {string} props.prefix - Prefix (e.g., '$')
 * @param {string} props.label - Description label
 * @param {number} props.duration - Animation duration in ms
 */
export default function AnimatedCounter({ value, suffix = '', prefix = '', label, duration = 2000 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const count = useCountUp(value, duration, isInView);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading gradient-text mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      {label && (
        <p className="text-gray-500 dark:text-gray-400 font-medium">{label}</p>
      )}
    </div>
  );
}

AnimatedCounter.propTypes = {
  value: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  prefix: PropTypes.string,
  label: PropTypes.string,
  duration: PropTypes.number,
};
