import React, { Component } from 'react';
import { Helmet } from 'react-helmet';

import './App.css';

import { app } from '../../../package.json';
import AppProvider from '../Context/AppProvider';
import Form from '../Form';
import Rates from '../Rates';

import { scrollToSelected } from '../../utils';

class App extends Component {
  state = {
    width: 0,
    height: 0,
  }
  componentDidMount = () => {
    window.addEventListener('resize', this.windowResize);
    this.windowResize();
  }
  componentWillUnmount = () => {
    window.removeEventListener('resize', this.windowResize);
  }
  windowResize = () => {
    const offset = 40;
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;

    if (
      height > (this.state.height + offset)
      || height < (this.state.height - offset)
      || width > (this.state.width + offset)
      || width < (this.state.width - offset)
    ) {
      scrollToSelected();
    }

    this.setState(prevState => ({
      width,
      height,
    }));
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
