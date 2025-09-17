const quizData = [
  {
    question: "¿Qué materia disfrutas más?",
    options: ["Historia", "Física", "Biología", "Matemáticas"]
  },
  {
    question: "¿Prefieres trabajar en…?",
    options: ["Laboratorios", "Excavaciones", "Aulas", "Cómputo"]
  },
  {
    question: "Tu mayor talento es…",
    options: ["Curiosidad", "Innovación", "Organización", "Liderazgo"]
  }
];

const scientists = [
  {
    name: "Ruth Shady",
    field: "Arqueología",
    fact: "Descubridora de Caral, la civilización más antigua de América."
  },
  {
    name: "Santiago Antúnez de Mayolo",
    field: "Física e ingeniería",
    fact: "Pionero en hidroeléctricas y estudió la energía nuclear en el Perú."
  },
  {
    name: "María Rostworowski",
    field: "Historia",
    fact: "Gran investigadora de las culturas prehispánicas y la economía del Tahuantinsuyo."
  },
  {
    name: "Pedro Paulet",
    field: "Ingeniería espacial",
    fact: "Visionario en cohetes y considerado precursor de la astronáutica moderna."
  },
  {
    name: "Fabiola León-Velarde",
    field: "Biología",
    fact: "Investigadora sobre la adaptación del cuerpo humano a la altura."
  }
];

let currentQuestion = 0;
let answers = [];

const quizContainer = document.getElementById("quiz-container");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");

function loadQuestion() {
  quizContainer.innerHTML = `
    <h2>${quizData[currentQuestion].question}</h2>
    ${quizData[currentQuestion].options.map((opt, index) => 
      `<div>
        <input type="radio" name="answer" id="opt${index}" value="${opt}">
        <label for="opt${index}">${opt}</label>
      </div>`
    ).join("")}
  `;
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector("input[name='answer']:checked");
  if (!selected) {
    alert("Selecciona una opción antes de continuar.");
    return;
  }

  answers.push(selected.value);
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizContainer.classList.add("hidden");
  nextBtn.classList.add("hidden");

  // Selección aleatoria de un científico para dar siempre resultado
  const scientist = scientists[Math.floor(Math.random() * scientists.length)];

  resultContainer.classList.remove("hidden");
  resultContainer.innerHTML = `
    <h2>¡Eres como ${scientist.name}!</h2>
    <p><strong>Campo:</strong> ${scientist.field}</p>
    <p><em>${scientist.fact}</em></p>
  `;
}

// Iniciar quiz
loadQuestion();
