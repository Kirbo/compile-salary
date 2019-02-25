import React from 'react';

import './Rates.css';

import Rate from '../Rate';
import INITIAL_STATE from '../Context/InitialState';

const { from, to, step } = INITIAL_STATE;

const rates = [];
for (let rate = from; rate <= to; rate += step) {
  rates.push(rate);
}

const Rates = () => (
  <div className="Rates">
    {rates.map(rate => <Rate key={rate} rate={rate} />)}
  </div>
);


export default Rates;
