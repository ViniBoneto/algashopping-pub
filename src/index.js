import React from 'react';
import ReactDOM from 'react-dom/client';
// Dentro do arq index principal da app importa tb comp Provider do pacote react-redux, p/ contectar o nosso 
//  store Redux à app React (faz ponte React <=> Redux).
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// Importa comp HomeView criado
import HomeView from './views/Home.view'; // Arqs JS, TS e JSX Ñ precisam ser sufixados. D+ arqs sim.

// Após incl e config Redux na app, criando actions, reducer & store, próx passo é add o store criado e 
//  config ao arq index principal da app, onde é criado e render o elem <root> do DOM e a subárv de comps
// import store from "./store/store";

// C/ add do redux-persist, modo como estamos export store, do arq "./store/store" foi alter. Ñ estamos +
//  export só comp store como default, mas sim export 2 comps: store & persistedStore.
import { store, persistedStore }  from "./store/store";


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

    {/* Onde e como os ganchos (hooks) React-Redux estão encontrando a Store Redux certa? Um gancho (hook) 
          é uma função JS, portanto, ele não pode importar automaticamente uma loja de store.js por si só. 
          Em vez disso, temos que dizer especificamente ao React-Redux qual armazenamento queremos usar em 
          nossos componentes. Fazemos isso renderizando um componente <Provider> em torno de todo o nosso 
          <App> ( no caso, <HomeView> ) e passando a Store Redux como um suporte para <Provider>. Depois 
          disso, todos os componentes do aplicativo poderão acessar o armazenamento Redux se necessário. 
    */}
    <Provider store={store}> {/* A única store Redux em seu app. Ele e suas props não vão precisar serem 
                                  repassados aos d+ comps via props, evitando "props drilling".
                                A forma do Redux trocar infos é p/ de ações e acesso ao Store e ñ via
                                  "props drilling", como é no React convencional. */}
      {/* Ao add o Redux Persist à app, se você estiver usando o React, envolva seu componente raiz com o PersistGate. 
        Isso atrasa a renderização da UI do seu aplicativo até que seu estado persistente tenha sido recuperado e salvo 
        no Redux. OBSERVE que a prop de carregamento do PersistGate (loading) pode ser nula ou qualquer instância do React, 
        por exemplo, loading={<Loading />}. A prop persistor deve ser o obj persistor export junto c/ a store. */}
      <PersistGate  loading={null} persistor={persistedStore}>
        <HomeView />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
