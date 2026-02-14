let saldoVitorias = calcularSaldo(100, 20)
let nivelJogador = patenteJogador(saldoVitorias)

function calcularSaldo(vitorias, derrotas){
    return vitorias - derrotas
}

function patenteJogador(saldo){
    let nivel
    if (saldo <= 10) {
        nivel = "Ferro"
    } else if (saldo <= 20){
        nivel = "Bronze"
    } else if (saldo <= 50){
        nivel = "Prata"
    } else if (saldo <= 80){
        nivel = "Ouro"
    } else if ( saldo <= 90){
        nivel = "Diamante"
    } else if (saldo <= 100){
        nivel = "Lendário"
    } else{
        nivel = "Imortal"
    }
    return nivel
}

console.log(`O Herói tem saldo de ${saldoVitorias} e está no nível de ${nivelJogador}`)