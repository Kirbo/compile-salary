import React from 'react';
import PropTypes from 'prop-types';

import './Rate.css';

import { formatMoney, getBonus } from '../../utils';

const Rate = ({ hours, rate, percentage, satisfaction, selected, handleChange}) => (
  <div id={`rate-${rate}`} className={'Rate ' + (selected === rate ? 'average' : '')} onClick={() => handleChange('selected', rate) }>
    <h2>{rate}€ / h</h2>
    <div className="billing">
      <div>Billing:</div>
      <div><b>{formatMoney(hours * rate)} €</b></div>
    </div>
    <div className="percentage">
      <div>Percentage:</div>
      <div><b>{percentage} %</b></div>
    </div>
    <div className="salary">
      <div>Salary:</div>
      <div className="my-cut">
        <b>{formatMoney((hours * rate) * (percentage / 100))} €</b>
      </div>
    </div>
    <div className="bonus">Bonus: <b>{formatMoney(getBonus(satisfaction))} €</b></div>
    <div className="total-salary">
      <div>Total Salary:</div>
      <div className="my-cut">
        <b>{formatMoney(Number((hours * rate) * (percentage/100)) + getBonus(satisfaction))} €</b>
      </div>
    </div>
  </div>
);

Rate.propTypes = {
  hours: PropTypes.number,
  rate: PropTypes.number,
  percentage: PropTypes.number,
  satisfaction: PropTypes.number,
  handleChange: PropTypes.func,
};

export default Rate;
