import React from 'react';

import './Rates.css';

import { RATES } from '../../constants';
import Rate from '../Rate';

const { FROM, TO, STEP } = RATES;

const rates = [];
for (let rate = FROM; rate <= TO; rate += STEP) {
  rates.push(rate);
}

const Rates = () => (
  <div id="Rates" className="Rates">
    {rates.map(rate => <Rate key={rate} rate={rate} />)}
  </div>
);


export default Rates;
