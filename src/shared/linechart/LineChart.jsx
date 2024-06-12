// Comp de estatísticas. Tb é um comp compartilhado

import React from "react";
import { ProgressBar, Wrapper } from "./LineChart.styles";

// LineChart é um <div>
// Tam da barra de progresso é passado din, como uma prop, e é uma porcentagem do Wrapper (comp pai), 
//     p/ ir refletindo a progressão. Ou seja, seu tam representa a porcentagem percorrida em rel ao total.
// Título (rótulo) tb é uma prop din.
// A cor idem, pois será customizada p/ cada barra de progresso.
function LineChart( {title, percentage, color} ) {
/*     return <div>
        {/* Todo: LineChart *//*}

        <span>
            Batata
        </span>
    </div>;
 */    

// Comp estilizado c/ styled components
// Progress bar é a barra de progresso em si
// Recebe a porcentagem, q será seu tam, do comp pai (Wrapper)
// Sua cor, customizável, tb será passada pelo pai
    return <Wrapper>
        <span>
            {/* Batata: */}
            { title }:
        </span>
        <ProgressBar 
            color={color}
            percentage={percentage} />
    </Wrapper>;

}


export default LineChart;