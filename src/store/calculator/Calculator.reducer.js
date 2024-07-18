/*
 Criando arq um Reducer de calc, apenas p/ demonstração de como este funciona: Calculator.reducer.js. 

 Nm arq Calculator.reducer.js segue padrão entidade (calc) + tp arq (reducer) + ext arq (js). Assim, pode-se buscar pela 
    entidade (Calculator) ou, caso haja + de um Reducer na app, pode-se listar tds Reducers da app buscando-se arqs c/ 
    *.reducer.*, p/ ex.

Vamos criar uma ação (Action) no arq de ações (Calculator.actions.js) e dps fazer o redutor (Reducer), 
 def em Calculator.reducer.js, ret um novo estado (State) ref ao Store, def em store.js.

Reducer ou redutor receb os dados da ação e, baseado no tp e params (payload) da ação, ret um novo estado (State) p/ 
 Store a ser refletido p/ app.

Redutor é uma func q receb a açã e ret o novo estado. Segue estilo de prog func, isto é, sempre ret um novo 
 obj representando estado atual, nunca modif o obj representando estado anterior e nem opera via efeitos colaterais. 

Func redutora (Reducer) recebe 2 params: 
 1º é o estado atual a ser modif/atualizado. Na 1ª exec do reducer, este param é undefined ou, opcionalmente, um
   vlr/obj passado como default.
 2º é a ação (Action) q determ a modif/atualização a ser feita.

P/ padrão, deve-se ret, p/ ações ñ cadastradas ou inválidas, estado atual Store/App s/ modifs. 
*/

// eslint-disable-next-line import/no-anonymous-default-export
export default function(state = 0, action) { // Reducer pode ser uma func anônima;
                                             //   Passa 0 como estado default/inicial p/ 1ª exec func 

                                             // Se estado inic do reducer fosse 30, já apareceria este 
/* export default function(state = 30, action) { */ //    vlr na 1ª vez, ao carregar pág

   // Tp ação deve indicar qual oper redutor deverá fazer p/ atualizar estado. Qdo necessário, params 
   //  passados no payload (carga) da ação são usados.
   switch(action.type) {
      case "SUM": // soma
         // Ret obj representando novo estado Store/App, com base no tp e params opcionais (payload) ação
         return action.payload[0] + action.payload[1]; // Soma params recebs

      case "SUBTRACT": // subtr
         return action.payload[0] - action.payload[1]; // Subtrai params recebs
      
      default: // Tratamento p/ ações inválidas/ñ cadastradas
         return state; // Ret estado atual, s/ alters
   }
   
};