const secoes = {
    "Variáveis e Tipos de Dados": `
      <h2>Variáveis e Tipos de Dados</h2>
      <p>Variáveis armazenam valores. Em JavaScript, usamos let, const ou var.</p>
  
      <pre><code>
  let nome = "Maria";   // string
  let idade = 20;       // number
  let aluno = true;     // boolean
      </code></pre>
  
      <h3>Exemplo Interativo</h3>
      <input id="variavelInput" placeholder="Digite algo">
      <button onclick="mostrarTipo()">Ver tipo</button>
      <p id="resultadoVariavel"></p>
    `,
  
    "Operadores Matemáticos": `
      <h2>Operadores Matemáticos</h2>
      <p>Servem para realizar operações como soma, subtração, etc.</p>
  
      <pre><code>
  let soma = 2 + 3;
  let mult = 4 * 5;
      </code></pre>
  
      <h3>Exemplo Interativo</h3>
      <input id="num1" type="number" placeholder="Número 1">
      <input id="num2" type="number" placeholder="Número 2">
      <button onclick="somar()">Somar</button>
      <p id="resultadoSoma"></p>
    `,
  
    "If/Else": `
      <h2>Estrutura Condicional IF/Else</h2>
      <p>Permite executar ações diferentes dependendo de uma condição.</p>
  
      <pre><code>
  if (idade >= 18) {
    console.log("Maior de idade");
  } else {
    console.log("Menor de idade");
  }
      </code></pre>
  
      <h3>Exemplo Interativo</h3>
      <input id="idadeInput" type="number" placeholder="Digite sua idade">
      <button onclick="verificarIdade()">Verificar</button>
      <p id="resultadoIdade"></p>
    `
  };
  
  
  // Gera o menu automaticamente
  const menu = document.getElementById("menu");
  const conteudo = document.getElementById("conteudo");
  
  Object.keys(secoes).forEach(secao => {
    const li = document.createElement("li");
    li.textContent = secao;
    li.onclick = () => conteudo.innerHTML = secoes[secao];
    menu.appendChild(li);
  });
  
  
  // Funções interativas
  function mostrarTipo() {
    const valor = document.getElementById("variavelInput").value;
    document.getElementById("resultadoVariavel").textContent = 
      `Tipo detectado: ${isNaN(valor) ? "string" : "number"}`;
  }
  
  function somar() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
    document.getElementById("resultadoSoma").textContent = `Resultado: ${n1 + n2}`;
  }
  
  function verificarIdade() {
    const idade = Number(document.getElementById("idadeInput").value);
    document.getElementById("resultadoIdade").textContent =
      idade >= 18 ? "Maior de idade" : "Menor de idade";
  }