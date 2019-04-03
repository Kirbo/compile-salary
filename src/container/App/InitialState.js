import { AVERAGES, LOCAL_STORAGE_NAME } from '../../assets/constants';

const INITIAL_STATE = {
  ...AVERAGES,
  ...(JSON.parse(localStorage.getItem(LOCAL_STORAGE_NAME)) || {})
};

export default INITIAL_STATE;
