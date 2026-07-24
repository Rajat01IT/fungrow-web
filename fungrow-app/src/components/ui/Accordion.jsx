import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';
import { ChevronDown } from 'lucide-react';

const AccordionItem = ({ item, isOpen, onClick }) => (
  <div className="border-b border-gray-200 dark:border-dark-700">
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center text-left py-5 px-1"
      aria-expanded={isOpen}
    >
      <span className="font-semibold text-secondary dark:text-white">{item.question}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-colors ${isOpen ? 'text-primary' : ''}`} />
      </motion.div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="content"
          initial="collapsed"
          animate="open"
          exit="collapsed"
          variants={{
            open: { opacity: 1, height: 'auto' },
            collapsed: { opacity: 0, height: 0 },
          }}
          transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          className="overflow-hidden"
        >
          <p className="pb-5 px-1 text-gray-500 dark:text-gray-400 leading-relaxed">{item.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default function Accordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <AccordionItem key={index} item={item} isOpen={activeIndex === index} onClick={() => setActiveIndex(activeIndex === index ? null : index)} />
      ))}
    </div>
  );
}

Accordion.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    question: PropTypes.string.isRequired,
    answer: PropTypes.string.isRequired,
  })).isRequired,
};

AccordionItem.propTypes = {
  item: PropTypes.object.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};