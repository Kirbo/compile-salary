import React from 'react';
import styled from 'styled-components';

import { RATES } from '../../assets/constants';
import Rate from '../Rate';

const { FROM, TO, STEP } = RATES;

const rates = [];
for (let rate = FROM; rate <= TO; rate += STEP) {
  rates.push(rate.toFixed(1));
}

const Rates = () => (
  <Styled>
    {rates.map(rate => <Rate key={rate} rate={rate} />)}
  </Styled>
);

const Styled = styled.div`
  display: flex;
  width: 100%;
  margin-top: 100px;

  @media screen and (orientation:portrait) {
    margin-top: 196px;
    flex-direction: column;
  }
`;


export default Rates;
