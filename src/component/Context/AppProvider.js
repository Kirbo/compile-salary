import React, { Component } from 'react';
import { animateScroll as scroll } from 'react-scroll';

import INITIAL_STATE from './InitialState';
import { Provider } from './Context';

import { PROPERTIES, LOCAL_STORAGE_NAME } from '../../constants';

const { SELECTED } = PROPERTIES;

class AppProvider extends Component {
  state = {
    ...INITIAL_STATE,
    handleChange: (property, value) => {
      this.setState(prevState => ({
        ...prevState,
        [property]: Number(value)
      }));

      localStorage.setItem(
        LOCAL_STORAGE_NAME,
        JSON.stringify({
          ...this.state,
          [property]: Number(value)
        })
      );

      if (property === SELECTED) {
        setTimeout(() => {
          scroll.scrollTo(
            document.querySelector('.Rate.selected').offsetTop - document.documentElement.clientHeight / 2,
            {
              delay: 100,
              duration: 500
            }
          );
        }, 100);
      }
    }
  };

  render = () => <Provider value={this.state}>{this.props.children}</Provider>;
}

export default AppProvider;
