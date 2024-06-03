/*
Usando styled-components (arqs c/ extensão .styles.js) p/ se estilizar comps. Cmd p/ se importar 
styled-components no proj: 

yarn: yarn add styled-components
npm:  npm install styled-components

Instalar tb extensão p/ VSCode: vscode-styled-components.

Styled-components cria clss CSS c/ nms aleatórios, q podem ser ref como qq cls CSS. C/ isso, ele 
reúne o desempenho das cls JS c/ a flexibilidade das cls CSS.  No caso do com Wrapper (um div), ele 
rend desta forma no browser: 
<div class="sc-dcJtft iygiTq">Todo: app</div>
*/

import styled from "styled-components"; // Nm "styled" ñ é obrigatório. Poderia ser "batata", mas é conveção.

// Criando um comp q pode ser estilizado
// Styled contêm repres p/ praticamente tds elems HTML 5. C/ isso, informa-se qual elem se quer estilizar (ex: div)
// Abre-se CRASE dupla (``) após nm elem e não aspas duplas ('') e dentro dele se coloca os estilos css
// Comp precisa começar c/ letra maiúscula: "wrapper" ñ funciona, "Wrapper" sim.
// Posso inserir vars JS dentro da sintaxe CSS de estilo dos comps de tp styled-components. Ex abaixo:

// const bgColor = "peachpuff"
/*
export const Wrapper = styled.div`
    color: coral;
    /* background-color: peachpuff; */ /*
    background-color: ${bgColor};
`
*/

// Após treinar acima, começar a estilizar "p/ valer" o comp p/ ficar c/ cara desejada p/ proj
import bg from "../../assets/bg.svg" // Importa img fundo, associa a uma var e a referencia no css abaixo

export const Wrapper = styled.div`
    height: 100vh; // 100% alt vert pág (vertical height)

    background-color: #F8F5EC;
    background-image: url( ${bg} ); /* Ref img fundo */
    /* background-repeat: no-repeat; // P/ ñ rept img fundo */
    background-size: cover; // P/ img ocupar td fundo
    background-position: center center; // Centraliza img fundo na vert e na horiz

    /* Centraliza comps filhos (container) */
    display: flex;
    justify-content: center; // centraliza horiz
    align-items: center;     // centraliza vert
`

export const Container = styled.div`
    width:  734px;
    height: 574px;

    background-color: #FFFFFF; // Fundo branco

    box-shadow: 0 3px 10px rgba(0, 0, 0, .15); // efeito sombra container: x, y, blur e cor (preto c/ 15% opac)

    border-radius: 20px; // Raio de borda p/ cantos arredondados
`