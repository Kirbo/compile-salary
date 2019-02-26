import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll';
import { Helmet } from 'react-helmet';

import './App.css';

import { app } from '../../../package.json';
import AppProvider from '../Context/AppProvider';
import Form from '../Form';
import Rates from '../Rates';

class App extends Component {
  componentDidMount = () => {
    setTimeout(() => {
      scroll.scrollTo(
        document.querySelector(`.Rate.selected`).offsetTop - document.documentElement.clientHeight / 2,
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
