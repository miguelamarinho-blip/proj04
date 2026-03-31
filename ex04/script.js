let valorDaCompra = Number(prompt("Digite o valor da compra"));
if (valorDaCompra >= 100) {
    let desconto = valorDaCompra* 0.10 // Aqui você calcula os 10%
    let valorFinal = valorDaCompra - desconto; // Aqui você subtrai o valor do desconto
    // Agora só falta exibir!
    alert("O valor é de "+ desconto)
    alert ("O valor final com desconto é " +valorFinal)
} else {
    alert ("Sem desconto. Valor total:" +valorDaCompra);
}