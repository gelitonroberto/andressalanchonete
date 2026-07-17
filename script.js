function calcular() {
    var valorTexto = document.getElementById('valor').value;
    var mesesTexto = document.getElementById('meses').value;
    var jurosTexto = document.getElementById('juros').value;

    if (valorTexto === "" || mesesTexto === "" || jurosTexto === "") {
        alert("Preencha todos os campos!");
        return;
    }

    var valor = parseFloat(valorTexto);
    var meses = parseInt(mesesTexto);
    var juros = parseFloat(jurosTexto);

    if (meses < 1 || meses > 36) {
        alert("A quantidade de parcelas deve ser de 1 a 36.");
        return;
    }

    var taxaDecimal = juros / 100;
    var potencia = Math.pow(1 + taxaDecimal, meses);
    
    var cima = taxaDecimal * potencia;
    var baixo = potencia - 1;
    
    var valorParcela = valor * (cima / baixo);
    var valorTotal = valorParcela * meses;

    document.getElementById('total').innerText = "R$ " + valorTotal.toFixed(2);
    document.getElementById('parcela').innerText = "R$ " + valorParcela.toFixed(2);

    var tabela = document.getElementById('tabela');
    tabela.innerHTML = "";

    var saldoDevedor = valor; 

    for (var i = 1; i <= meses; i++) {
        var jurosDoMes = saldoDevedor * taxaDecimal;
        var amortizacao = valorParcela - jurosDoMes;
        saldoDevedor = saldoDevedor - amortizacao;
        
        if (saldoDevedor < 0.01) {
            saldoDevedor = 0;
        }

        var novaLinha = document.createElement('tr');
        novaLinha.innerHTML = 
            "<td>" + i + "ª Parcela</td>" +
            "<td>R$ " + valorParcela.toFixed(2) + "</td>" +
            "<td>R$ " + saldoDevedor.toFixed(2) + "</td>";
            
        tabela.appendChild(novaLinha);
    }

    document.getElementById('resultado').classList.remove('escondido');
}