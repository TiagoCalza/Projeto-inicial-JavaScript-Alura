let nome = prompt("Digite seu nome:");
console.log("Ola, " + nome + " seja bem vindo");
alert("Ola, " + nome + " seja bem vindo");
let linguagemProgramacao = prompt("Qual a linguagem de programçao que vc mais gosta?")
console.log("A linguagem de programação que você mais gosta é: " + linguagemProgramacao);
let valor1 = prompt("Digite o primeiro valor:");
let valor2 = prompt("Digite o segundo valor:");
let resultado = Number(valor1) + Number(valor2);
console.log("A soma de " +valor1 +" + "+valor2+ "é igual a " + resultado);
let resultado2 = Number(valor1) - Number(valor2);
console.log("O resultado da subtração é: " + resultado2);
let idade = prompt("Digite sua idade:");
if (idade >= 18){
    console.log("Você é maior de idade.");
} else {
    console.log("Você não é maior de idade.");
}
let numero = prompt("Digite um número:");
if (numero > 0){
    console.log("O número é positivo.");
} else if (numero == 0){
    console.log("O número é zero.");
} else {
    console.log("O número é negativo.");
}
let contador = 1;
while(contador < 11){
    console.log(contador);
    contador++;
}
let nota = prompt("Digite sua nota:");
if (nota >= 7){
    console.log('Aprovado');
} else {
    console.log('Reprovado');
}
let numero1 = (Math.random());
let numero2 = parseInt(Math.random() * 10 + 1);
let numero3 = parseInt(Math.random() * 1000 + 1);
console.log("Número aleatório entre 0 e 1: " + numero1);
console.log("Número aleatório entre 1 e 10: " + numero2);
console.log("Número aleatório entre 1 e 1000: " + numero3);