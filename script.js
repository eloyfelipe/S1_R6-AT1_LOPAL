let produto = [];
let soma = 0;

for (let i = 0; i < 5; i++){
    let nome; 

    while (true) {
        nome = prompt("Digite o nome do produto:");
       
        if (nome.trim() == "") {
            alert("Nome inválido!")
        }else {
            break; 
        }
    }

    let preço;

    while (true) {
        preço = Number(prompt("Digite o preço do produto:"));
        if (isNaN(preço)) {
            alert("Você não digitou um número!");
        } else {
            break;
        }
    }
    produto [i] = {
        nomeProduto:nome,
        preçoProduto:preço 
    }
}

let produtoBarato = produto[0];

for (let i = 0; i < produto.length; i++) {
    soma += produto[i].preçoProduto;   
    if (produto[i].preçoProduto < produtoBarato.preçoProduto) {
        produtoBarato = produto[i];
    }   
}

let produtoCaro = produto[0];

for (let i = 0; i < produto.length; i++) {
    if (produto[i].preçoProduto > produtoCaro.preçoProduto) {
        produtoCaro = produto[i];
    }
}


alert(`O produto mais barato é ${produtoBarato.nomeProduto} e custa R$${produtoBarato.preçoProduto.toFixed(2)}`);
alert(`O produto mais caro é ${produtoCaro.nomeProduto} e custa R$${produtoCaro.preçoProduto.toFixed(2)}`);