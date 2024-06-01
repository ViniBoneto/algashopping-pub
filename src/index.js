import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// Importa comp HomeView criado
import HomeView from './views/Home.view'; // Arqs JS, TS e JSX Ñ precisam ser sufixados. D+ arqs sim.

// Crio aqui meu próprio comp App, p/ substituir o gerado automat (arq App.js), q ret uma div c/ txt "Olá, mundo!".
//  Ele será exibido no comp root (abaixo)
/*
function App() {
  return <div> Olá, Mundo! </div>
}
*/

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <HomeView />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
