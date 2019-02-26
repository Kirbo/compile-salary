import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll'

import INITIAL_STATE from './InitialState';
import { Provider as ContextProvider } from './Context'

import { PROPERTIES } from '../../constants';

const { SELECTED } = PROPERTIES;

class Provider extends Component {
  state = {
    ...INITIAL_STATE,
    handleChange: (property, value) => {
      this.setState(prevState => ({
        ...prevState,
        [property]: Number(value),
      }));

      localStorage.setItem('selections', JSON.stringify({
        ...this.state,
        [property]: Number(value),
      }));

      if (property === SELECTED) {
        setTimeout(() => {
          scroll.scrollTo(document.querySelector(`#rate-${value}`).offsetTop - ((document.documentElement.clientHeight) / 2), {
            delay: 100,
            duration: 500,
          });
        }, 100);
      }
    }
  };

  render = () => (
    <ContextProvider value={this.state}>
      {this.props.children}
    </ContextProvider>
  )
};

export default Provider;
