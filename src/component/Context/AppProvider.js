import React, { Component } from 'react';

import INITIAL_STATE from './InitialState';
import { Provider } from './Context';

import { PROPERTIES, LOCAL_STORAGE_NAME } from '../../constants';
import { scrollToSelected } from '../../utils';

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
        scrollToSelected(500);
      }
    }
  };

  render = () => <Provider value={this.state}>{this.props.children}</Provider>;
}

export default AppProvider;
