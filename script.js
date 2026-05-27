let  numero = [];
for (let i = 0; i < 5; i++) {
    let numDigitado;

    while (true) {
        numDigitado = Number(prompt(`Digite o ${i+1}º número`));
        if (isNaN(numDigitado)) {
            alert("Digite um número correto.");
        } else {
            break;
        }
    }

    numero[i] = {
        valor: numDigitado,
    }

}

let mensagem = "    Numeros digitados    :\n";
for (let i = 0; i < numero.lenght; i++) {
    mensagem += `Número ${i + 1} : ${numero[i].valor}\n`;
    mensagem += `numero ${i + 1}: ${número[i].valor}\n`;
}
alert(mensagem);