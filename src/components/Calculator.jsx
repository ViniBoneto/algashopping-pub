import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { connect, useSelector, useDispatch } from "react-redux";
import { sum, sub } from "../store/calculator/Calculator.actions";


/* 
Conecta-se o estado (State) da store ao comp Calculator.jsx. Isso pode ser feito de duas formas:
    1ª usando um high order comp do pacote react-redux chamado connect. Este comp é uma func q ret uma outra 
        func e vc passa seu comp (no caso, Calculator) como param p/ esta 2ª func. Comp connect permitirá q comp 
        React acesse as entidades/props no Store do Redux e tb acesse os Reducers. Isto é feito via uma func q, 
        p/ convênção, costuma sempre ser chamada de mapStateToProps().

    Func mapStateToProps() recebe como param o estado da app (state) q, no caso, é nosso rootReducer, q contém 
        o CalculatorReducer. Já o ret dela são as props q queremos repassar ao nosso comp React, no caso o Calculator.

    O comp Calculator, def na func acima, terá acesso ás props/estado ret p/ mapStateToProps() da forma usual 
        em React, via params, p/ def chamados props, q podem ser desestruts c/ obj destruct ({}).

	2ª é uma forma + nova e moderna, em rel à API connect(): através de um hook chamado useSelector(), tb do pacote react-redux. 
        Desta forma, ñ é + preciso envolver o comp (no caso, Calculator) numa func na hora de exportar e ñ se recebe + o estado 
        do Store via props, mas sim via ret duma func passada ao hook, q segue a msma lógica da func mapStateToProps(), mostrada 
        junto c/ connect(). Isto é, esta func, passada p/ o hook useState(), deverá receber o estado do store ref à app e vai ret
        as props a serem acessadas pelo comp.

	Hook useSelector() é uma função que usa uma função seletora como primeiro argumento. A função seletora é responsável por 
        selecionar uma parte do estado do armazenamento Redux ou computar dados derivados.

Próx passo é disp as ações de calc dos btns de soma e subt: isso é feito c/ func hook (ou gancho) useDispatch(), tb do pacote 
    react-redux: Este gancho retorna uma referência à função de expedição (Dispatch func) da store Redux. Você pode usá-lo para 
    despachar ações conforme necessário.

    Vc passa à func dispatch() da store, ret p/ useDispatch(), uma ref à ação (ou Action) a ser exec.

    No evto de clique nos bts, chama func dispatch da Store, recebida no handler (const) dispatch, ret pelo hook useDispatch(), 
        passando a ação respectiva p/ cada btn (ações de somar e sub). Os params da ação (passados no payload desta) são os vlrs 
        dos campos de txt a e b, a serem somados ou subs.

Conceitos de estados global x local: 
    Estado global faz sentido p/ td app e é acessado p/ qq parte desta. Estado local só faz sentido e é acessível dentro dum determ 
        contexto/parte da app (ex: num comp). 
    
    Vlrs inputs a e b são parte do estado local do comp calculator e são acessados e alters via useState(). Já o res das ações de soma 
        e sub, é parte do estado global da app, sendo armazenado no Store, acessado via Redux, de qq parte dela.
 */

/* 
Usando connect(), o comp Calculator terá acesso ás props/estado encaminhados p/ mapStateToProps() da forma 
    usual em React, via params, p/ def chamados props, q podem ser desestruts c/ obj destruct ({}). 
    Nestas props, há ref p/ o redutor (reducer) calculator, via prop result.

Usando o hook useSelector(), ñ é + preciso se receber o estado do Store via props, mas sim via ret duma func 
    passada ao hook, q segue a msma lógica da func mapStateToProps(), mostrada junto c/ connect().
 */
function Calculator(/* { result } */) {

/*     
    const result = useSelector( function(state) {
        return state.calculator; // prop do estado store a ser ret e atrib à const
    } );
 */
    // A func seletora passada ao hook userSelector pode ser abreviada p/ arrow func, p/ deixar cód + enxuto
    const result = useSelector( (state)  => state.calculator );

    // Próx passo é disp as ações de calc dos btns de soma e subt: isso é feito c/ hook useDispatch().
    // Vc passa à func dispatch() da store, ret p/ useDispatch(), uma ref à ação (ou Action) a ser exec.
    const dispatch = useDispatch();

    // Estado local comp conterá vlrs input a e b a serem operados (adds ou subs). Ambos começam c/ vlr 0
    const [form, setForm] = useState({ a: 0, b: 0 });

    return <>
        {/* Criando ações de soma e subtr calc na app p/ tst Redux: 
                No comp princ app (App.jsx), cria-se 2 <input type="text"> p/ se inserir os params/nºs (a e b) 
                    a serem somados ou subtrs. 
        */}
        {/* 
        <input type="text" placeholder="a" />
        <input type="text" placeholder="b" /> 

            Hndl evto onChange dos inputs irá atual estado comp, alter prop equiv (a ou b), c/ novo vlr digit.
        */}
        <input 
            // type="text" 
            type="number" 
            placeholder="a" 
            value={form.a} // vlr input recebe prop equiv
/*             
            Alt só prop equiv no estado do comp c/ vlr alvo evto (input).
            Msm props c/ a e b sendo nºs, p/ padrão API JS do DOM converte-os p/ string, e oper "+" concatena-os.
             P/ q eles sejam interpretados como nºs e o oper "+" realmente os add, é preciso convertê-los c/ Number()
 */         
            // onChange={ (e) => setForm( {...form, a: e.target.value } ) }
            onChange={ (e) => setForm( {...form, a: Number( e.target.value ) } ) }
        />
        <input 
            // type="text" 
            type="number" 
            placeholder="b" 
            value={form.b} // vlr input recebe prop equiv
/*             
            Alt só prop equiv no estado do comp c/ vlr alvo evto (input).
            Msm props c/ a e b sendo nºs, p/ padrão API JS do DOM converte-os p/ string, e oper "+" concatena-os.
             P/ q eles sejam interpretados como nºs e o oper "+" realmente os add, é preciso convertê-los c/ Number()
 */         
            // onChange={ (e) => setForm( {...form, b: e.target.value } ) }
            onChange={ (e) => setForm( {...form, b: Number( e.target.value ) } ) }
        />

        {/* 
            Cria-se tb 2 btns (<button>), um p/ disparar ação somar params e outro p/ disparar ação subtr params. 

            No evto de clique nos bts, chama func dispatch da Store, recebida no handler (const) dispatch, ret 
                pelo hook useDispatch(), passando a ação respectiva p/ cada btn (ações de somar e sub).

            A princípio, p/ tst, no btn de soma, chama uma ação de soma "hard coded", passando 1 e 2 como params 
                a serem somados (td ação é um obj c/ props tp e payload). O result, a ser exibido na <div> abaixo 
                dos btns será 3.

            A maneira correta, no entanto, ñ é fazer "hard coded", mas sim buscar as ações (actions) via os action
                creators defs no arq "src/store/calculator/Calculator.actions.js" e passá-las à func de despacho 
                (dispatch).
        */}
        <button onClick={ () => {
           /* 
            dispatch({ // Ação de somar montada "na mão", c/ vlrs 1 e 2 a serem adds
                type: "SUM",
                payload: [1, 2]
            });    
            */

            // Ação de somar, ret do arq de ações (src/store/calculator/Calculator.actions.js), c/ vlrs a serem 
            //  adds passados como params
            // dispatch( sum(1, 2) ); // res: 1 + 2 = 3
            // dispatch( sum(6, 4) ); // res: 6 + 4 = 10

            // Soma vlrs atuais inputs, refletidos nas props de estado comp form.a e form.b
            dispatch( sum(form.a, form.b) ); // res: form.a + form.b
        } } >
            somar
        </button>

        <button onClick={ () => {
            dispatch( sub(form.a, form.b) ); // res: form.a - form.b
        } } >
            subtrair
        </button>

        {/* Cria-se tb <div> p/ exibir result soma/subtr. */}
        <div>
            Resutado: <span style={{ paddingLeft: "10px" }}> { result } </span>
        </div>
    </>;   
}


// eslint-disable-next-line no-unused-vars
function mapStateToProps(state) {
    // ret ao comp Calculator o CalculatorReducer, recebido via estado do Store, na prop result do obj de ret
    return {
        result: state.calculator
    };
}

// Passa ref da func mapStateToProps() à func de 1ª ordem connect()
// export default connect(mapStateToProps)(Calculator);

// C/ useSelector(), ñ é + preciso envolver o comp Calculator numa func na hora de exportar
export default Calculator;