// <div> estilizada c/ styled components, q comporá o layout do comp de estats (linechart)

import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column; /* Forma de col (um abaixo do outro) */

    margin-bottom: 12px; /* Espaçamento entre barras de progresso */
    
    span{
        margin-bottom: 4px;
        font-size: 12px;
        color: #004d61
    }
`;

// A barra de progresso em si. Tb será um <div> estilizado
// Tam da barra de progresso é passado din, como uma prop, e é uma porcentagem do Wrapper (comp pai), p/ ir 
//  refletindo a progressão.
// Passa a pegar cor de fundo e larg de forma din (esta última em func da porcentagem), via props recebidas, 
//  caso existam e sejam válidas, caso contrário usa vlrs padrão (cor da fonte pro fundo e 0 pra larg).
// Bota uma animação de meio seg na progressão da barra. Assim ela se expandirá de forma animada e de maneira
//  + lenta (0,5s e ñ de forma instantânea). P/ isso, será usada prop CSS "transition", q permite definir a 
//  transição entre dois estados de um elemento.
export const ProgressBar = styled.div`
    height: 14px;
    border-radius: 3px;

    /* background-color: #004d61; */ /* cor da barra de progresso msma da fonte */
    background-color: ${props => props.color ? props.color: '#004d61'}; 

    /* width: 20%; */ /* Deixando barra c/ larg de 20% larg do Wrapper */
    /* width: 40%; */ /* Deixando barra c/ larg de 40% larg do Wrapper */
    width: ${props => props.percentage ? props.percentage: 0}%;

    /* Animação na progressão de tam barra (0,5s e func transição ease) */
    transition: .5s ease;
`;