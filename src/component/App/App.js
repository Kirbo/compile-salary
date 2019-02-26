import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll';
import { Helmet } from 'react-helmet';

import './App.css';

import { app } from '../../../package.json';
import AppProvider from '../Context/AppProvider';
import Form from '../Form';
import Rates from '../Rates';

import INITIAL_STATE from '../Context/InitialState';
import { PROPERTIES } from '../../constants';

const { SELECTED } = PROPERTIES;

class App extends Component {
  componentDidMount = () => {
    setTimeout(() => {
      scroll.scrollTo(
        document.querySelector(`#rate-${INITIAL_STATE[SELECTED]}`).offsetTop - document.documentElement.clientHeight / 2,
        {
          delay: 100
        }
      );
    }, 100);
  };

  render = () => (
    <AppProvider>
      <Helmet>
        <title>{app.title}</title>
      </Helmet>
      <div className="App">
        <div className="header">
          <h1>{app.title}</h1>
          <Form />
        </div>
        <Rates />
      </div>
    </AppProvider>
  );
}

export default App;
