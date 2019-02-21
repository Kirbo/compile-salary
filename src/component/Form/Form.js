import React from 'react';
import './Form.css';

const Form = ({ hours, percentage, satisfaction, handleChange}) => (
  <div className="Form">
    <div>
      Hours: <input type="number" min="0" max="744" step="1" value={hours} onChange={(e) => handleChange('hours', e.target.value)} />
    </div>
    <div>
      Percentage: <input type="number" min="0" max="100" step="1" value={percentage} onChange={(e) => handleChange('percentage', e.target.value)} /> %
    </div>
    <div>
      Customer Satisfaction: <input type="number" min="3.0" max="5.0" step="0.1" value={satisfaction} onChange={(e) => handleChange('satisfaction', e.target.value)} />
    </div>
  </div>
);

export default Form;
