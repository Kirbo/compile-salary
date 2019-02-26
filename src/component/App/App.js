import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll'

import './App.css';

import { app } from '../../../package.json';
import Provider from '../Context/Provider';
import Form from '../Form';
import Rates from '../Rates';

import INITIAL_STATE from '../Context/InitialState';

class App extends Component {
  componentDidMount = () => {
    setTimeout(() => {
      scroll.scrollTo(document.querySelector(`#rate-${INITIAL_STATE.selected}`).offsetTop - ((document.documentElement.clientHeight) / 2), {
        delay: 100,
      });
    }, 100);
  }

  render = () => (
    <Provider>
      <div className="App">
        <div className="header">
          <h1>{app.title}</h1>
          <Form />
        </div>
        <Rates />
      </div>
    </Provider>
  );
}

export default App;
