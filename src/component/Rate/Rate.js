import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

import { Consumer } from '../../container/App/Context';
import { formatNumber /*, getBonus */ } from '../../assets/utils';
import { PROPERTIES } from '../../assets/constants';

const { SELECTED } = PROPERTIES;

const Rate = ({ rate }) => (
  <Consumer>
    {({ hours, percentage, /*satisfaction,*/ selected, taxes, handleChange }) => (
      <Styled
        className={'Rate' + (selected === rate ? ' selected' : '')}
        onClick={() => handleChange(SELECTED, rate)}
      >
        ({rate} === {selected} = {rate === selected})
        <h2>{rate}€ / h</h2>
        <div className="billing">
          <div>Billing:</div>
          <div>
            <b>{formatNumber(hours * rate)} €</b>
          </div>
        </div>
        <div className="total-salary">
          <div>Salary:</div>
          <div className="my-cut">
            <b>{formatNumber(hours * rate * (percentage / 100))} €</b>
          </div>
        </div>
        <div className="total-net">
          <div>Net Salary:</div>
          <div className="my-cut">
            <b>{formatNumber((hours * rate * (percentage / 100)) - (hours * rate * (percentage / 100) + 20) * (taxes / 100))} €</b>
          </div>
        </div>
        {/*
        <div className="total-net-bonus">
          <div>Net Salary + Bonus:</div>
          <div className="my-cut">
            <b>{formatNumber((hours * rate * (percentage / 100) + (3 * getBonus(satisfaction))) - ((hours * rate * (percentage / 100) + (3 * getBonus(satisfaction)) + 20) * (taxes / 100)))} €</b>
          </div>
        </div>
        */}
      </Styled>
    )}
  </Consumer>
);

Rate.propTypes = {
  rate: PropTypes.number
};

const Styled = styled.div`
  padding: 12px 20px;
  border-left: 1px solid #aaa;
  display: flex;
  flex-direction: column;
  white-space: nowrap;
  flex: 1 1 100%;
  cursor: pointer;
  color: #555;
  width: 100px;

  &:hover,
  &.selected {
    color: #000;
    border-left: 1px solid #000;
  }

  &.selected {
    box-shadow: 10px 0 14px -10px hsla(213, 0%, 31%, 0.8), -11px 0 14px -10px hsla(213, 0%, 31%, 0.8);
  }

  &:hover + &,
  &.selected + & {
    border-left: 1px solid #000;
  }


  &:hover {
    /* Permalink - use to edit and share this gradient: http://colorzilla.com/gradient-editor/#fffaae+0,fffaae+100&0+0,1+20,1+80,0+100 */
    /* FF3.6-15 */
    background: -moz-linear-gradient(top, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
    /* Chrome10-25,Safari5.1-6 */
    background: -webkit-linear-gradient(top, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
    /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */
    background: linear-gradient(to bottom, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
    /* IE6-9 */
    filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#00fffaae', endColorstr='#00fffaae', GradientType=0);
  }

  &.selected {
    /* Permalink - use to edit and share this gradient: http://colorzilla.com/gradient-editor/#c7eebf+0,c7eebf+100&0+0,1+20,1+80,0+100 */
    /* FF3.6-15 */
    background: -moz-linear-gradient(top, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
    /* Chrome10-25,Safari5.1-6 */
    background: -webkit-linear-gradient(top, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
    /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */
    background: linear-gradient(to bottom, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
    /* IE6-9 */
    filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#00c7eebf', endColorstr='#00c7eebf', GradientType=0);
  }

  &:first-of-type {
    border-left: none;
  }

  & h2 {
    font-size: 14px;
    font-weight: bold;
    text-align: center;
  }

  & > div {
    font-size: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 5px;
  }

  & .total-salary,
  & .total-net,
  & .total-net-bonus {
    padding-top: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  & .total-salary .my-cut,
  & .total-net .my-cut {
    font-size: 16px;
  }

  @media screen and (orientation:portrait) {
    border-left: none;
    border-top: 1px solid #aaa;
    padding: 10px;
    width: auto;
    height: 190px;
    display: flex;
    justify-content: center;

    & h2 {
      margin: 0;
      font-size: 16px;
    }
    & > div {
      flex-direction: row;
      justify-content: space-between;
    }
    & .total-salary {
      padding-top: 0;
    }

    &:hover,
    &.selected {
      border-left: none;
      border-top: 1px solid #000;
    }
    &.selected {
      box-shadow: 0px 0px 20px hsla(213, 0%, 31%, 0.8);
    }

    &:hover + &,
    &.selected + & {
      border-left: none;
      border-top: 1px solid #000;
    }

    &:hover {
      /* Permalink - use to edit and share this gradient: http://colorzilla.com/gradient-editor/#fffaae+0,fffaae+100&0+0,1+20,1+80,0+100 */
      /* FF3.6-15 */
      background: -moz-linear-gradient(left, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
      /* Chrome10-25,Safari5.1-6 */
      background: -webkit-linear-gradient(left, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
      /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */
      background: linear-gradient(to right, rgba(255, 250, 174, 0) 0%, rgba(255, 250, 174, 1) 20%, rgba(255, 250, 174, 1) 80%, rgba(255, 250, 174, 0) 100%);
      /* IE6-9 */
      filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#00fffaae', endColorstr='#00fffaae',GradientType=1 );
    }

    &.selected {
      /* Permalink - use to edit and share this gradient: http://colorzilla.com/gradient-editor/#c7eebf+0,c7eebf+100&0+0,1+20,1+80,0+100 */
      /* FF3.6-15 */
      background: -moz-linear-gradient(left, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
      /* Chrome10-25,Safari5.1-6 */
      background: -webkit-linear-gradient(left, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
      /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */
      background: linear-gradient(to right, rgba(199, 238, 191, 0) 0%, rgba(199, 238, 191, 1) 20%, rgba(199, 238, 191, 1) 80%, rgba(199, 238, 191, 0) 100%);
      /* IE6-9 */
      filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#00c7eebf', endColorstr='#00c7eebf',GradientType=1 );
    }
  }
`;

export default Rate;
