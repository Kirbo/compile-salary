import React from 'react';
import { render as ReactDOMRender } from 'react-dom';

import App from './container/App';

const mount = document.getElementById('root');

const render = (Component, target) => {
  ReactDOMRender(<Component />, mount);
};

if (module.hot) {
  module.hot.accept();
  const NextApp = require('./container/App').default;
  render(NextApp);
}

render(App);
