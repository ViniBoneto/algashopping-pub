import React from "react";
import { Wrapper } from "./AppHeader.styles";

function AppHeader() {
    // Header normal
/*    
    return <header>
        Todo: header
    </header>;
*/

    // Header estilizado p/ styled-components
    return <Wrapper>
        {/* Todo: header */}
        Alga <span>Shopping</span>
    </Wrapper>;
}

export default AppHeader;