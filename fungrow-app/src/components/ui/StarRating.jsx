import PropTypes from 'prop-types';
import { Star } from 'lucide-react';

export default function StarRating({ rating, className = '' }) {
  const totalStars = 5;

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {[...Array(totalStars)].map((_, index) => (
        <Star
          key={index}
          className={`w-4 h-4 ${
            index < Math.round(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-dark-500'
          }`}
        />
      ))}
    </div>
  );
}

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
  className: PropTypes.string,
};