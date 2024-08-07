/*
REDUX: 

Resumo funcionamento: o Store, ou Data Store, é onde ficam tds os dados da app e de suas entidades/comps. 
    Em suma: comps/entidades se cadastram no Data Store e disparam ações (Actions), estas são enviadas ao 
    Redutor (Reducer) c/ novos dados a serem add/alter, Reducer atualiza o estado (State) do Store, fornecendo 
    um novo obj de estado a este, c/ as add/alters refletidas nele. Comps/entidades cadastradas no Store serão 
    então notifs desta atualização.

Na app, vamos criar o Data Store, algumas Actions e o Reducer.

Criando um dir src/store/ onde vão ficar os arqs do Redux. Criando dentro deste dir um arq store.js, onde será def o 
    Store e as configs do Redux p/ a app.

Criando subdir src/store/calculator/, onde será criado um Reducer de calc, apenas p/ demonstração de como este funciona: 
    Calculator.reducer.js. 

Nm arq Calculator.reducer.js segue padrão entidade (calc) + tp arq (reducer) + ext arq (js). Assim, pode-se buscar pela 
    entidade (Calculator) ou, caso haja + de um Reducer na app, pode-se listar tds Reducers da app buscando-se arqs c/ 
    *.reducer.*, p/ ex.

Criando no subidr src/store/calculator/ arq Calculator.actions.js, onde serão def as ações (Actions) relativas à calc. 
    Arq ações segue msm padrão de nomenclatura de arq redutor.

Dps das ações de calc soma e subt e do redutor de calc, vamos criar a Store ( c/ func createStore() ), em store.js, config 
    e botar p/ funcionar.

Usa tb a func combineReducers() p/ combinar diferentes funcs redutoras (reducer functions) em uma única, q ret um estado unificado
    dos estados ret p/ cada func reducer passada como param.

Obs: 
 I-  Func createStore() do pacote redux ficou obsoleto/depreciado p/ func configureStore() do pacote redux-toolkit (reduxjs/toolkit). 
      Porém, p/ me manter fiel ao q foi ensinado na aula, estou usando-a p/ criação e config do Store.

 II- Se arq src/store/store.js fosse nomeado como src/store/index.js ñ se precisaria importá-lo, no arq index principal da app (src/index.js) 
      como "import store from './store/store'". Poders-e-ia escrever apenas  "import store from './store'". Mas, ao se tentar acessar num subdir, 
      p/ ex em src/store/calculator/Calculator.reducer.js, algo def em src/store/index.js, se precisaria ref como "import { elem } from  '../';" 
      enquanto q mantendo como está (store.js em vez de index.js), se importaria como "import { elem } from  '../store';" q é + elegante.
*/
import { createStore, combineReducers } from "redux";
import CalculatorReducer from "./calculator/Calculator.reducer";
import productsReducer from "./products/Products.reducer";

// Usa func combineReducers(), q combina reducers passados como param, via props de obj, unificando seus estados rets.
// Func combineReducers() recebe reducer de calc na prop calculator, do obj passado como param, e retorna um reducer raíz 
//  q o conterá como um reducer filho.
// Futuramente, outros reducers poderão tb ser add a este reducer raiz (ex: um reducer de prods numa prop "products") e
//  eles serão todos combs, sendo invocados pelo reducer raiz e tendo seus estados resultantes combinandos num único estado.
//  Isso permite haver vários reducers relacionados a uma msma store.

const rootReducer = combineReducers({
    calculator: CalculatorReducer,
    products: productsReducer  // Add o redutor de prods (Products.reducer.js) ao root reducer da app
    /* Obs: msm c/ o prod reducer exportando uma func anônima, no arq Products.reducer.js, qdo se ref a uma const/var 
        c/ nm ProductsReducer, o VSCode automaticamente já faz associação inteligente c/ o redutor exportado pelo arq 
        (via nm/ext), já sugerindo o cmd import (auto-import). */
 });

//  Cria a store, passando p/ ele o reducer raiz
const store = createStore(rootReducer);

// exporta Store como default do mód
export default store;