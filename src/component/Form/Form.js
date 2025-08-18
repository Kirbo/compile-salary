import React from 'react';
import styled from 'styled-components';
import Bonus from '../Bonus';

import { Consumer } from '../../container/App/Context';
import { PROPERTIES } from '../../assets/constants';

const { DAYS, HOURS, PERCENTAGE, SATISFACTION, TAXES } = PROPERTIES;

const Form = () => (
  <Consumer>
    {({ days, hours, percentage, satisfaction, taxes, handleChange }) => (
      <Styled>
        <div className="days-and-hours content">
          <div className="days content">
            <div>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://edenred.fi/fi/blog/tyopaivakalenteri"
              >
                Days:
              </a>
            </div>
            <div>
              <input
                type="number"
                min="0"
                max="31"
                value={days}
                pattern="[0-9]*"
                onChange={e => handleChange(DAYS, e.target.value)}
              />
              <span />
            </div>
          </div>
          <div className="hours content">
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
        </div>
        <div className="content">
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
        <div className="content">
          <div>Satisfaction:</div>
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
        <div className="content">
          <div>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/verokortti/veroprosenttilaskuri/"
            >
              Taxes
          </a>
          <div className="hide-on-mobile-landscape">
            (<a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/yritys_tyonantajana/sosiaalivakuutusmaksut/"
            >
              additional
          </a>)
          </div>
          :
          </div>
          <div>
            <input
              type="number"
              min="0.0"
              max="60.0"
              step="0.25"
              value={taxes}
              onChange={e => handleChange(TAXES, e.target.value)}
            />
            <span>%</span>
          </div>
        </div>
        <Bonus />
      </Styled>
    )}
  </Consumer>
);

const Styled = styled.div`
  display: flex;
  margin: 20px 0;
  flex-wrap: wrap;
  justify-content: center;

  & .content {
    padding: 5px 10px;
    display: flex;
    justify-content: space-between;

    & .content {
      padding: 0;
    }

    & input {
      padding: 5px 2px;
      margin: 0 5px;
      width: 50px;
      text-align: right;
    }

    & span {
      display: inline-block;
      width: 10px;
      font-size: 12px;
    }

    & > div {
      display: flex;
      align-content: center;
      align-items: center;
    }
  }

  @media screen and (orientation:portrait) {
    flex-direction: column;
    width: 100%;
    margin: 5px 0;

    & .days-and-hours {
      & .days {
        display: none;
      }
      & .hours {
        width: 100%;
      }
    }

    & .content {
      padding: 2px 10px;
      margin: 0;
    }

    & .days,
    & .hours {
      width: 50%;
    }
  }

  @media screen and (orientation:landscape) and (max-width: 763px) {
    & .days-and-hours {
      & .days {
        display: none;
      }
      & .hours {
        width: 100%;
      }
    }

    & .content {
      padding: 0 10px;

      & input {
        width: 40px !important;
      }
    }
  }

  @media screen and (orientation:landscape) and (max-width: 660px) {
    font-size: 14px;

    & .days-and-hours {
      & .days {
        display: none;
      }
      & .hours {
        width: 100%;
      }
    }

    & .content {
      padding: 0 10px;
    }
  }

  @media screen and (orientation:landscape) and (max-width: 580px) {
    & .days-and-hours {
      & .days {
        display: none;
      }
      & .hours {
        width: 100%;
      }
    }

    & .content {
      padding: 0 5px !important;
    }
  }

  @media screen and (orientation:landscape) and (max-height: 450px) {
    margin: 0 !important;

    .hide-on-mobile-landscape {
      display: none;
    }
  }
`;

export default Form;
