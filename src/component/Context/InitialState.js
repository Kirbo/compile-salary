import { AVERAGES } from '../../constants';

const USER_SELECTIONS = JSON.parse(localStorage.getItem('selections')) || {};

const INITIAL_STATE = {
  ...AVERAGES,
  ...USER_SELECTIONS,
};

export default INITIAL_STATE;
