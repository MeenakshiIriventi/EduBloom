import React from 'react';
import './QuoteDisplay.css';
import { Quote } from '../../types';
import Card from '../common/Card';

interface QuoteDisplayProps {
  quote: Quote;
}

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ quote }) => {
  return (
    <div className="quote-display-container">
      <p className="quote-text">"{quote.text}"</p>
      <p className="quote-author">- {quote.author}</p>
    </div>
  );
};

export default QuoteDisplay;
