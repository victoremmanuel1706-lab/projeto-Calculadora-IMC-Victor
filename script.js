const altura = document.getElementById('altura');
const peso = document.getElementById('peso');
const calcular = document.getElementById('calcular');
const valorIMC = document.getElementById('valor-imc');
const classificacao = document.getElementById('classificacao');
const mensagemErro = document.getElementById('mensagem-erro');
const limpar = document.getElementById('limpar');
const feedback = document.getElementById('feedback');



function calcularIMC(peso, altura){
    return peso / (altura * altura);
}

function classificarIMC(IMC){
     if(IMC < 18.5){
       return "Abaixo do peso";
        
    } else if(IMC < 25){

       return "Peso normal";

    } else if(IMC < 30){

       return "Sobrepeso";

    } else if(IMC < 35){

       return "Obesidade Grau I";

    } else if(IMC < 40){

       return "Obesidade Grau II";

    } else{
       return  "Obesidade Grau III";

    }

}

function validarDados(altura, peso){
     if(altura <= 0){
    mensagemErro.textContent = "Sua altura deve ser maior que zero";
    return false;
}  
    if(peso <= 0){
    mensagemErro.textContent = "Seu peso deve ser maior que zero";
    return false; 
} 
    mensagemErro.textContent = "";
    return true;
}

function limparCampos(){
    altura.value = "";
    peso.value = "";
    valorIMC.textContent = "--";

    classificacao.textContent = "Aguardando cálculo...";

    mensagemErro.textContent = "";
    feedback.textContent = "";
    altura.focus();
}

function gerarFeedback(imc){
    if(imc < 18.5){
       return " Uma alimentação equilibrada e a orientação de um profissional de saúde podem ajudar a identificar a melhor forma de atingir um peso adequado";
        
    } else if(imc < 25){

       return "Continue mantendo uma alimentação equilibrada e praticando atividades físicas regularmente.";

    } else if(imc < 30){

       return " Pequenas mudanças na alimentação e na prática de exercícios podem contribuir para melhorar sua qualidade de vida.epeso";

    } else if(imc < 35){

       return "É recomendado buscar orientação de um profissional de saúde para avaliar sua condição e definir um plano adequado.";

    } else if(imc < 40){

       return "Procure acompanhamento médico para uma avaliação mais detalhada e orientações sobre hábitos saudáveis.";

    } else{
       return  "É importante procurar acompanhamento médico para uma avaliação completa e receber orientações adequadas para sua saúde.";

    }

}
calcular.addEventListener('click', () => {
    let alturaNumero = Number(altura.value);
    let pesoNumero = Number(peso.value);

    if(!validarDados(alturaNumero, pesoNumero)){
        return;
    }

    const imc = calcularIMC(pesoNumero, alturaNumero);

    valorIMC.textContent = imc.toFixed(2);

   classificacao.textContent = classificarIMC(imc);

    feedback.textContent = gerarFeedback(imc);
})

limpar.addEventListener('click', () => {
    limparCampos();
})