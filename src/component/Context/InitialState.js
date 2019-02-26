import { AVERAGES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION, HOURLY_RATE } = AVERAGES;

const USER_SELECTIONS = JSON.parse(localStorage.getItem('selections')) || {};

const INITIAL_STATE = {
  hours: USER_SELECTIONS.hours || HOURS,
  percentage: USER_SELECTIONS.percentage || PERCENTAGE,
  satisfaction: USER_SELECTIONS.satisfaction || SATISFACTION,
  selected: USER_SELECTIONS.selected || HOURLY_RATE,
};

export default INITIAL_STATE;
