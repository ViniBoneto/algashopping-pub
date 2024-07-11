// Criando arq Calculator.actions.js, onde serão def as ações (Actions) relativas à calc. 
// Arq ações segue msm padrão de nomenclatura de arq redutor.

// Vamos criar uma ação (Action) no arq de ações (Calculator.actions.js) e dps fazer o redutor (Reducer), 
//  def em Calculator.reducer.js, ret um novo estado (State) ref ao Store, def em store.js.

// Encapsulamos um objeto de ação, c/ tp e payload, dentro de uma func, sendo aquele ret p/ esta. A esta 
//  func chamamos de action creator (func criadora de ação). 
// Fazemos encapsulamento dentro duma func pq podemos passar params p/ customizar a Action. Deixamos assim
//  a ação dinâmica.

// Ação é algo disp p/ um comp p/ causar alguma atualização/modif no estado da app. No ex, é uma ação de soma 
//  q receb 2 params, repassados no payload, a serem somados.

// Obs: É comum se ref tanto a func action creator qto ao obj action em si como Action.

// Abaixo temos uma ação de soma e outra de subtração

export function sum(a, b) { // Func criadora de ação q ret uma ação do tp soma, receb 2 params
    // Obj Action, contendo tp & payload
    return {
        type: "SUM",    // Ação de soma
        payload: [a, b] // repassa params recebs em seu payload
    };
};

export function sub(a, b) { // Func criadora de ação q ret uma ação do tp subtração, receb 2 params
    // Obj Action, contendo tp & payload
    return {
        type: "SUBTRACT", // Ação de subtração
        payload: [a, b]   // repassa params recebs em seu payload
    };
};
