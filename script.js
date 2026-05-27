let personagem = [];

for (let i = 0; i < 1; i++) {
    let nome

    while (true) {
        nome = prompt("Digite o nome do seu personagem:");
        if (nome.trim() === "") {
            alert("Nome inválido.");
        } else {
            break
    }

}

}

let obra;

while (true) {
    obra = prompt("Digite o nome da obra:");
    if (obra.trim() === "") {
        alert("Nome indisponivel.");
    } else {
        break;
    }
}

let tipoDeObra;

while (true) {
    tipoDeObra = prompt("Digite o tipo da obra:");
    if (tipoDeObra.trim() === "") {
        alert("Tipo de obra inválido");
    } else {
        break;
    }

    personagem [i] = {
    nomePersonagem: nome,
    nomeObra: obra,
    tipoObra: tipoDeObra,
    
}

}

let mensagem = "=== personagem ===\n\n";
for (let i = 0; i < personagem.length; i++) {
    mensagem += "Nome do personagem:" + personagem[i].nomePersonagem + "\n";
    mensagem += "Nome da obra:" + personagem[i].nomeObra + "\n";
    mensagem += "Tipo de obra:" + personagem[i].tipoObra + "\n";

}

alert(mensagem);