import React from 'react';
import PropTypes from 'prop-types';

import './Rates.css';

import Rate from '../Rate';

const renderRates = ({ hours, from, steps, to, percentage, satisfaction}) => {
  const rates = [];

  for (let rate = from; rate <= to; rate += steps) {
    rates.push(
      <Rate key={rate} hours={hours} rate={rate} percentage={percentage} satisfaction={satisfaction} />
    );
  }

  return rates;
}

const Rates = (props) => (
  <div className="Rates">
    {
      renderRates(props)
    }
  </div>
);

Rates.propTypes = {
  hours: PropTypes.number,
  from: PropTypes.number,
  steps: PropTypes.number,
  to: PropTypes.number,
  percentage: PropTypes.number,
  satisfaction: PropTypes.number,
};

export default Rates;
