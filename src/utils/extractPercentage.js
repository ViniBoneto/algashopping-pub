/* Cria-se um dir de utilitários chamado utils e cria arq extractPercentage.js. Detalhe q ele segue grafia 
    camelcase e ñ pascalcase, pois é um arq util e ñ um comp (estes últimos p/ convenção seguem grafia pascalcase). 
 Neste arq as %/estats dos prods da lst do usr (saudáveis, limpeza, etc) serão calcs. 
 
 Lógica é olhar nas tags associadas aos prods, onde ele é categ, e calc baseado na tag do prod e na prop q ele 
    prepresenta na lst. Ex: prod arroz é um alimento saudável (possui tags "food" e "healthy"). Se a lst apenas 
    o possui, ela é uma lst 100% saudável. Agora, ao se add água sanitária (q possui tag "cleaning"), este % saudável 
    cai p/ 50% e a estat limpeza sobre p/ 50%.

 Func extract % vai receber 2 params: qtd total prods lst e qtd total prods duma determ categ. C/ isto, vai calc %
  desta categ em func do total prods lst.

  Obs: acresci um 3º param, nmCateg, c/ a categ cujo % será calc, apenas p/ debug/depuração.
 */
export default function extractPercentage(total, totCategory, nmCateg) {
    console.log(`Calculando % categoria ${ isValidCateg(nmCateg) ? nmCateg : "" }: Total lista = ${total}; Total categoria = ${totCategory}.`);

    let ret = ( totCategory * 100 ) / total; // calc % categ (dado seu nº lst) em func do nº tot lst
    return  Number.isNaN(ret) ? 0 : ret; // Se div resultar em NaN (ex: total == 0), ret 0

};

function isValidCateg(nmCateg) {
    // return ( nmCateg !== undefined && nmCateg instanceof String && nmCateg.trim().length > 0 );
    return ( nmCateg !== undefined && typeof nmCateg === "string" && nmCateg.trim().length > 0 );
}
