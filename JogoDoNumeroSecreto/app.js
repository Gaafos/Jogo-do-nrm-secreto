
//let numeroSecreto = gerarNumeroAleatorio();
let listaDeNumerosSorteados = []; 
let numeroLimite = 10;
let numeroSecreto = 7;
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female' , 
        {rate:1.2});
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `Você descobriu o número secreto em ${tentativas} ${palavraTentativa} !` ;
        exibirTextoNaTela('h1' , 'Acertou!');
        exibirTextoNaTela('p' , mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        exibirTextoNaTela('h1' , 'Errou, tente novamente');
        exibirTextoNaTela('p' , + chute < numeroSecreto ? 
            'O numero secreto é  MAIOR' : "O numero secreto é  MENOR");
    }
    tentativas ++;
    limparCampo();
}
function gerarNumeroAleatorio() {
    let numeroEscolido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }

    if(listaDeNumerosSorteados.includes(numeroEscolido)) {
        return gerarNumeroAleatorio;
    }else{
        listaDeNumerosSorteados.push(numeroEscolido);
        return numeroEscolido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}










