
let nomeProduto = "Teclado Mecânico"; 
let preco = 250.00;                   
let quantidade = 2;                   
let emEstoque = true;                 


const descontoFixo = 30.00;


let valorFinal = (preco * quantidade) - descontoFixo;

console.log(`Etiqueta: ${nomeProduto} | Preço unitário: R$ ${preco.toFixed(2)} | Disponível: ${emEstoque}`);
console.log(`Valor final da compra (com desconto de R$ ${descontoFixo.toFixed(2)}): R$ ${valorFinal.toFixed(2)}`);


let listaProdutos = ["Teclado Mecânico", "Mouse Gamer", "Monitor 24'", "Headset USB"];
