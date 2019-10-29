import React, { Component } from 'react';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';

import AppProvider from './AppProvider';

import { GlobalStyles } from '../../assets/css';
import { app } from '../../../package.json';
import Form from '../../component/Form';
import Rates from '../../component/Rates';
import { scrollToSelected } from '../../assets/utils';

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
      <GlobalStyles />
      <Helmet>
        <title>{app.title}</title>
      </Helmet>
      <Styled>
        <div className="header">
          <h1>{app.title}</h1>
          <Form />
        </div>
        <Rates />
      </Styled>
    </AppProvider>
  );
}

const Styled = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 100%;

  & h1 {
    margin: 0;
    padding: 0;
    text-align: center;
  }

  & .header {
    position: fixed;
    top: calc(50% - 200px);
    left: 0;
    width: 100%;
    height: 120px;
    background: #fff;
    align-items: center;
    flex-direction: column;
    flex: 1;
    display: flex;
    justify-content: center;
  }

  @media screen and (orientation:portrait) {
    font-size: 14px;

    & h1 {
      font-size: 24px;
      margin: 5px 0 0;
    }

    & .header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 200px;
      background: #fff;
      border-bottom: 1px solid #000;
      box-shadow: 0px 3px 10px #ccc;
    }
  }

  @media screen and (orientation:landscape)and (max-height: 400px) {
    & .header {
      height: 110px;
      top: 0;
    }
  }
`;

export default App;
