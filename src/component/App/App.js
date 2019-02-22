import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll'
import './App.css';

import Form from '../Form';
import Rates from '../Rates';

import { DEFAULTS, RATES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION, AVERAGE_PRICE } = DEFAULTS;
const { FROM, STEP, TO } = RATES;

const USER_SELECTIONS = JSON.parse(localStorage.getItem('selections')) || {};

const initialState = {
  hours: USER_SELECTIONS.hours || HOURS,
  percentage: USER_SELECTIONS.percentage || PERCENTAGE,
  satisfaction: USER_SELECTIONS.satisfaction || SATISFACTION,
  selected: USER_SELECTIONS.selected || AVERAGE_PRICE,
};

class App extends Component {
  state = {
    ...initialState,
  };

  componentDidMount = () => {
    setTimeout(() => {
      scroll.scrollTo(document.querySelector(`#rate-${initialState.selected}`).offsetTop - ((document.documentElement.clientHeight) / 2), {
        delay: 100,
      });
    }, 100);
  }

  handleChange = (property, value) => {
    this.setState(prevState => ({
      ...prevState,
      [property]: Number(value),
    }));

    localStorage.setItem('selections', JSON.stringify({
      ...this.state,
      [property]: Number(value),
    }));

    if (property === 'selected') {
      setTimeout(() => {
        scroll.scrollTo(document.querySelector(`#rate-${value}`).offsetTop - ((document.documentElement.clientHeight) / 2), {
          delay: 100,
          duration: 500,
        });
      }, 100);
    }
  }

  render = ({ hours, percentage, satisfaction, selected} = this.state) => (
    <div className="App">
      <div className="header">
        <h1>Compile Salary calculator</h1>
        <Form hours={hours} percentage={percentage} satisfaction={satisfaction} handleChange={this.handleChange} />
      </div>
      <Rates hours={hours} percentage={percentage} satisfaction={satisfaction} selected={selected} from={FROM} steps={STEP} to={TO} handleChange={this.handleChange} />
    </div>
  );
}

export default App;
