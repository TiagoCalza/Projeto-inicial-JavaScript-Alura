alert('Boas vindas do jogo do número secreto!');
let numeroMaximo = 1000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
console.log('Parabéns voce achou um easter egg e o valor do numero secreto');
let chute;
let tentativas = 1;

//enquanto o chute não for igual ao numero secreto, o jogo continua
while(chute != numeroSecreto){
    chute =prompt(`Escolha um número entre 1 e ${numeroMaximo}`);
    // se o chute for igual ao numero secreto
    if (chute == numeroSecreto){
        //Parar o while
        break;
    } else {
        if(chute > numeroSecreto){
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        
     }
     //tentativas = tentativas + 1;
     tentativas ++;
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
alert(`Isso ai! Você descobriu o número secreto! O número era ${numeroSecreto} e vc encontrou em ${tentativas} ${palavraTentativa}`);