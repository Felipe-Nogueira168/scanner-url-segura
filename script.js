function analisarURL() {
    // 1. O computador pega o que você escreveu na caixa
    let url = document.getElementById("url-input").value;
    
    // 2. Onde vamos mostrar o resultado
    let resultado = document.getElementById("resultado-analise");
    
    // 3. Limpamos o resultado anterior e mostramos a caixa
    resultado.style.display = "block";
    resultado.innerHTML = "Analisando...";
    resultado.className = "resultado"; 

    // 4. A HORA DA VERDADE (A ANÁLISE)
    // Vamos criar uma variável para contar os "pontos de perigo"
    let pontosDePerigo = 0;

    // Teste 1: É HTTP (sem o S de seguro)?
    if (url.startsWith("http://")) {
        pontosDePerigo = pontosDePerigo + 1;
    }

    // Teste 2: Tem palavras suspeitas?
    if (url.includes("login") || url.includes("banco") || url.includes("admin")) {
        pontosDePerigo = pontosDePerigo + 1;
    }
    // Teste 3: O link é estranhamente grande? (Mais de 50 letras)
    if (url.length > 50) {
        pontosDePerigo = pontosDePerigo + 1;
    }
    // FINAL: O veredito do segurança
    if (pontosDePerigo > 0) {
        resultado.innerHTML = "⚠️ ALERTA: Este link pode ser perigoso! Evite digitar dados.";
        resultado.classList.add("perigoso");
    } else {
        resultado.innerHTML = "✅ SEGURO: Não encontramos ameaças óbvias neste link.";
        resultado.classList.add("seguro");
    }
}