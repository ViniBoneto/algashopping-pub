import React from "react" // Sempre importar pacote react na 1ª lin. Seguir nomenclatura c/ R maiúsculo.
// import App from "../components/app/App"
/*
Opcionalmente, p/ ñ se precisar importar o nm do arq, mas apenas do dir - ex: em vez de 'import App from 
"../components/app/App"', usar apenas 'import App from "../components/app"' - pode-se criar um arq chamado 
index.js no dir (no ex o dir "../components/app") c/ os comps exportados lá, pois se o arq citado no import 
ñ for achado ou se for um dir, a engine vai neste arq de índice buscar pelos comps a importar. 

Pode-se até definir os comps no próprio arq index.js, mas ñ é considerado boa pártica, pode haver vários arqs 
deste tp, em vários dirs. Normalmente, define-se o comp num arq com o nome deste (ex: "App.js") e no index.js 
coloca-se apenas a declaração de exportação (cmd export).
*/
import App from "../components/app/"

// Comps sempre c/ nm em "Pascal case"
function HomeView () {
    return <div>
        {/* Todo: Home view */}
        <App/>
    </div>
}

// exporta o comp p/ poder ser usado fora do arq
export default HomeView