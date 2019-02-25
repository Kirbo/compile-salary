import React from 'react';

import './Rates.css';

import Context from '../App/Context';
import Rate from '../Rate';

const renderRates = ({ from, steps, to }) => {
  const rates = [];

  for (let rate = from; rate <= to; rate += steps) {
    rates.push(
      <Rate key={rate} rate={rate} />
    );
  }

  return rates;
}

const Rates = () => (
  <Context.Consumer>
    {({context}) => (
      <div className="Rates">
        {renderRates(context)}
      </div>
    )}
  </Context.Consumer>
);

export default Rates;
