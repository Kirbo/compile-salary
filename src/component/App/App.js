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
    scrollToSelected();
  }
  componentWillUnmount = () => {
    window.removeEventListener('resize', this.windowResize);
  }
  windowResize = () => {
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;

    if (
      height > (this.state.height + 40)
      || height < (this.state.height - 40)
      || width > (this.state.width + 40)
      || width < (this.state.width - 40)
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
