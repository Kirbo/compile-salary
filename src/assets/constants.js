// Customer Satisfaction Bonus steps
export const BONUSES = {
  3.0: 0,
  3.1: 25,
  3.2: 50,
  3.3: 75,
  3.4: 100,
  3.5: 125,
  3.6: 150,
  3.7: 175,
  3.8: 200,
  3.9: 225,
  4.0: 250,
  4.1: 275,
  4.2: 300,
  4.3: 325,
  4.4: 350,
  4.5: 375,
  4.6: 400,
  4.7: 425,
  4.8: 450,
  4.9: 475,
  5.0: 500,
};

export const LOCAL_STORAGE_NAME = 'selections';

export const PROPERTIES = {
  DAYS: 'days',
  HOURS: 'hours',
  PERCENTAGE: 'percentage',
  SATISFACTION: 'satisfaction',
  SELECTED: 'selected',
  TAXES: 'taxes',
  FROM: 'FROM',
  STEP: 'STEP',
  TO: 'TO',
}

// Default/average values
export const AVERAGES = {
  [PROPERTIES.DAYS]: 21,
  [PROPERTIES.HOURS]: 157.5,
  [PROPERTIES.PERCENTAGE]: 48,
  [PROPERTIES.SATISFACTION]: 4.6,
  [PROPERTIES.SELECTED]: 95,
  [PROPERTIES.TAXES]: 40.25,
  [PROPERTIES.FROM]: 60,
  [PROPERTIES.STEP]: 2.5,
  [PROPERTIES.TO]: 150,
};

const SAVED_RATES = JSON.parse(localStorage.getItem(LOCAL_STORAGE_NAME) || "{}");

// Rate cards to render
export const RATES = {
  FROM: 60,
  STEP: 2.5,
  TO: 150,
  ...SAVED_RATES,
};
