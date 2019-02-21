import React from 'react';
import './Form.css';

const Form = ({ hours, percentage, satisfaction, handleChange}) => (
  <div className="Form">
    <div>
      <div>
        Hours:
      </div>
      <div>
        <input type="number" min="0" max="744" step="1" value={hours} onChange={(e) => handleChange('hours', e.target.value)} pattern="[0-9]*" novalidate />
        <span></span>
      </div>
    </div>
    <div>
      <div>
        Percentage:
      </div>
      <div>
        <input type="number" min="0" max="100" step="1" value={percentage} onChange={(e) => handleChange('percentage', e.target.value)} pattern="[0-9]*" novalidate />
        <span>%</span>
      </div>
    </div>
    <div>
      <div>
        Customer Satisfaction:
      </div>
      <div>
        <input type="number" min="3.0" max="5.0" step="0.1" value={satisfaction} onChange={(e) => handleChange('satisfaction', e.target.value)} pattern="[0-9]*" novalidate />
        <span></span>
      </div>
    </div>
  </div>
);

export default Form;
