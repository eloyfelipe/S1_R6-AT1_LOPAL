let produto = [];
let soma = 0;

for (let i = 0; i < 5; i++){
    let nome; 

    while (true) {
        nome = prompt("Digite o nome desse produto:");
       
        if (nome.trim() == "") {
            alert("Nome inválido!")
        }else {
            break; 
        }
    }

    let preço;

    while (true) {
        preço = Number(prompt("Digite o preço desse produto:"));
        if (isNaN(preço)) {
            alert("Você não digitou o número!");
        } else {
            break;
        }
    }
    produto [i] = {
        nomeProduto:nome,
        precoProduto:preço 
    }
}

let mensagem = "===== Produto e custos =====\n\n";

for (let i = 0; i < produto.length; i++) {
    mensagem += "Produto: " + produto[i].nomeProduto + "\n" 
    mensagem += "Preço: " + produto[i].precoProduto + "\n";
    mensagem += "-----------------------------\n";
    soma += produto[i].precoProduto;
}
mensagem += "Total: R$ " + soma.toFixed(2) + "\n";
alert(mensagem);