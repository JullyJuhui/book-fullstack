import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  //프레그먼트 생략 가능?
  <> 
    <App />
  </>
);
