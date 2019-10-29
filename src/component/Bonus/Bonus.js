import React from 'react';
import styled from 'styled-components';

import { Consumer } from '../../container/App/Context';
import { formatNumber, getBonus } from '../../assets/utils';

const Bonus = ({ rate }) => (
  <Consumer>
    {({ satisfaction, handleChange }) => (
      <Styled className="content">
        <div className="bonus">
          <div className="total">Bonus: <b>{formatNumber(3 * getBonus(satisfaction))} €</b> / every 3rd month</div>
        </div>
      </Styled>
    )}
  </Consumer>
);

const Styled = styled.div`
  flex: 0 0 100% !important;
  align-items: center;
  justify-content: center !important;

  & .bonus {
    margin-top: 10px;
    flex-direction: column;
    align-items: center;
    justify-content: center !important;
    font-size: 12px;

    & > div {
      display: block !important;

      &.total {
        font-size: 16px;
      }
    }
  }

  @media screen and (orientation:portrait) {
    flex-direction: column;
    margin: 5px 0;
    padding: 0;
    flex: auto !important;

    & .bonus {
      margin: 0;

      & > div.total {
        font-size: 14px;
      }
    }
  }

  @media screen and (orientation:landscape) and (max-height: 400px) {
    & .bonus {
      margin: 0;

      & > div.total {
        font-size: 14px;
      }
    }
  }
`;

export default Bonus;
