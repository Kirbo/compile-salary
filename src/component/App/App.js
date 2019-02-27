import React, { Component } from 'react';
import { Helmet } from 'react-helmet';

import './App.css';

import { app } from '../../../package.json';
import AppProvider from '../Context/AppProvider';
import Form from '../Form';
import Rates from '../Rates';

import { scrollToSelected } from '../../utils';

class App extends Component {
  componentDidMount = () => {
    window.addEventListener('resize', scrollToSelected);
    scrollToSelected();
  }
  componentWillUnmount = () => {
    window.removeEventListener('resize', scrollToSelected);
  }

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
