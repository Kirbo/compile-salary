import { AVERAGES } from '../../constants';

const INITIAL_STATE = {
  ...AVERAGES,
  ...JSON.parse(localStorage.getItem('selections')) || {},
};

export default INITIAL_STATE;
