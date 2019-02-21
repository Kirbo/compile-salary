import React, { Component } from 'react';
import './App.css';

import Form from '../Form';
import Rates from '../Rates';

import { DEFAULTS, RATES } from '../../constants';

const { HOURS, PERCENTAGE, SATISFACTION } = DEFAULTS;
const { FROM, STEP, TO } = RATES;

class App extends Component {
  state = {
    hours: HOURS,
    percentage: PERCENTAGE,
    satisfaction: SATISFACTION,
  };

  handleChange = (property, value) => {
    this.setState(prevState => ({
      ...prevState,
      [property]: Number(value),
    }))
  }

  render = ({ hours, percentage, satisfaction} = this.state) => (
    <div className="App">
      <div className="header">
        <h1>Compile Salary calculator</h1>
        <Form hours={hours} percentage={percentage} satisfaction={satisfaction} handleChange={this.handleChange} />
      </div>
      <Rates hours={hours} percentage={percentage} satisfaction={satisfaction} from={FROM} steps={STEP} to={TO} />
    </div>
  );
}

export default App;
