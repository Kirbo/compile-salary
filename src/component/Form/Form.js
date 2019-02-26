import React from 'react';

import './Form.css';

import { Consumer } from '../Context/Context';
import { PROPERTIES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION } = PROPERTIES;

const Form = () => (
  <Consumer>
    {({ hours, percentage, satisfaction, handleChange }) => (
      <div className="Form">
        <div>
          <div>Hours:</div>
          <div>
            <input
              type="number"
              min="0"
              max="250"
              step="0.5"
              value={hours}
              onChange={e => handleChange(HOURS, e.target.value)}
            />
            <span />
          </div>
        </div>
        <div>
          <div>Percentage:</div>
          <div>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={percentage}
              onChange={e => handleChange(PERCENTAGE, e.target.value)}
              pattern="[0-9]*"
              noValidate
            />
            <span>%</span>
          </div>
        </div>
        <div>
          <div>Customer Satisfaction:</div>
          <div>
            <input
              type="number"
              min="3.0"
              max="5.0"
              step="0.1"
              value={satisfaction}
              onChange={e => handleChange(SATISFACTION, e.target.value)}
            />
            <span />
          </div>
        </div>
      </div>
    )}
  </Consumer>
);

export default Form;
