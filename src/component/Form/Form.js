import React from 'react';
import './Form.css';

import Context from '../App/Context';

const Form = () => (
  <div className="Form">
    <Context.Consumer>
      {({ hours, percentage, satisfaction, handleChange }) => (
        <React.Fragment>
          <div>
            <div>
              Hours:
            </div>
            <div>
              <input type="number" min="0" max="250" step="0.5" value={hours} onChange={(e) => handleChange('hours', e.target.value)} />
              <span></span>
            </div>
          </div>
          <div>
            <div>
              Percentage:
            </div>
            <div>
              <input type="number" min="0" max="100" step="1" value={percentage} onChange={(e) => handleChange('percentage', e.target.value)} pattern="[0-9]*" noValidate />
              <span>%</span>
            </div>
          </div>
          <div>
            <div>
              Customer Satisfaction:
            </div>
            <div>
              <input type="number" min="3.0" max="5.0" step="0.1" value={satisfaction} onChange={(e) => handleChange('satisfaction', e.target.value)} />
              <span></span>
            </div>
          </div>
        </React.Fragment>
    )}
    </Context.Consumer>
  </div>
);

export default Form;
