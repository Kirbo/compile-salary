import React from 'react';
import PropTypes from 'prop-types';

import './Rate.css';

import { Consumer } from '../Context/Context';
import { formatNumber, getBonus } from '../../utils';
import { PROPERTIES } from '../../constants';

const { SELECTED } = PROPERTIES;

const Rate = ({ rate }) => (
  <Consumer>
    {({ hours, percentage, satisfaction, selected, handleChange }) => (
      <div
        id={`rate-${rate}`}
        className={'Rate' + (selected === rate ? ' selected' : '')}
        onClick={() => handleChange(SELECTED, rate)}
      >
        <h2>{rate}€ / h</h2>
        <div className="billing">
          <div>Billing:</div>
          <div>
            <b>{formatNumber(hours * rate)} €</b>
          </div>
        </div>
        <div className="salary">
          <div>Salary:</div>
          <div className="my-cut">
            <b>{formatNumber(hours * rate * (percentage / 100))} €</b>
          </div>
        </div>
        <div className="bonus">
          Bonus: <b>{formatNumber(getBonus(satisfaction))} €</b>
        </div>
        <div className="total-salary">
          <div>Total Salary:</div>
          <div className="my-cut">
            <b>
              {formatNumber(Number(hours * rate * (percentage / 100)) + getBonus(satisfaction))}{' '}€
            </b>
          </div>
        </div>
      </div>
    )}
  </Consumer>
);

Rate.propTypes = {
  rate: PropTypes.number
};

export default Rate;
