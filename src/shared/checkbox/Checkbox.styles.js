import styled from "styled-components";

// Checkbox da app vai ser um <div> e Ñ um <input type=checkbox>
export const Wrapper = styled.div`
    height: 32px;

    display: flex;
    align-items: center; // Alinha filhos centralizados vert: p/ poder alinhar bolinha c/ txt no centro 

    /* P/ cursor sobre elem ñ mudar p/ cursor de txt e permanecer como default (normalmente uma seta). */
    cursor: default;
`;

// Bolinha do checkbox tb sera um <div>. C/ border radius 100% nas partes inf e sup, forma do div será um circ
export const Indicator = styled.div`
    height: 14px;
    width:  14px; // Alt = larg, pois será um circ

    margin-right: 8px; /* espaço entre checbkox e txt */

    // border radius 100% nas partes sup e inf dão forma redonda
    border-radius: 7px;
    border: 2px solid #004d61;

    /* Quando checkbox estiver selecionado, cor de fundo terá esta msm cor da borda. Qdo Ñ estiver selecionado, 
        terá cor de fundo transparente. Esta prop mudará din, c/ evto de clique no checkbox. */
    /* background-color: #004d61; */

    /* Props passadas ao comp Indicator podem ser acessadas aqui neste cód tipo css, através da sintaxe abaixo, q
        no caso busca a prop value passada e, em func dela, ret a cor de fundo preenchida ou ñ */
    ${ props => ( props.value ? 'background-color: #004d61;' : '' ) }

    cursor: pointer; /* Cursor sobre checkbox será ponteiro. Indica q ele é clicável. Como Indicator tá + 
                         aninhado q Wrapper, o cursor dele se sobressai ao deste */
`;