import { AVERAGES, RATES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION, HOURLY_RATE } = AVERAGES;
const { FROM, STEP, TO } = RATES;

const USER_SELECTIONS = JSON.parse(localStorage.getItem('selections')) || {};

const INITIAL_STATE = {
  hours: USER_SELECTIONS.hours || HOURS,
  percentage: USER_SELECTIONS.percentage || PERCENTAGE,
  satisfaction: USER_SELECTIONS.satisfaction || SATISFACTION,
  selected: USER_SELECTIONS.selected || HOURLY_RATE,
  from: FROM,
  steps: STEP,
  to: TO,
};

export default INITIAL_STATE;
