import { AVERAGES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION, HOURLY_RATE } = AVERAGES;

const INITIAL_STATE = {
  hours: HOURS,
  percentage: PERCENTAGE,
  satisfaction: SATISFACTION,
  selected: HOURLY_RATE,
  ...JSON.parse(localStorage.getItem('selections')) || {},
};

export default INITIAL_STATE;
