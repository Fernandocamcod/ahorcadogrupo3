const bancoPreguntas = {
    LENGUAJE: ["SUSTANTIVO", "ADJETIVO", "VERBO", "PARRAFO", "ORTOGRAFIA", "METAFORA", "SINONIMO", "ANTONIMO", "PREDICADO", "SUJETO", "POESIA", "CRONICA", "DIALECTO", "SINTAXIS", "GENERO", "NUMERO", "PROSA", "VERSO", "LITERATURA", "ACENTO"],
    INGLES: ["UNDERSTAND", "BELIEVE", "FORGET", "HAPPEN", "LEARN", "WRITING", "SPEAKING", "LISTENING", "TEACHER", "STUDENT", "KNOWLEDGE", "THOUGHT", "CHALLENGE", "SUCCESS", "THROUGH", "BETWEEN", "WITHOUT", "AGAINST", "WHETHER", "ALREADY"],
    SOCIALES: ["DEMOCRACIA", "HISTORIA", "GEOGRAFIA", "CONSTITUCION", "REVOLUCION", "CIUDADANIA", "CULTURA", "PATRIMONIO", "GOBIERNO", "SOCIOLOGIA", "ECONOMIA", "DERECHOS", "JUSTICIA", "LIBERTAD", "SOBERANIA", "REPUBLICA", "MAPA", "RELIEVE", "CLIMA", "NACION"],
    NATURALES: ["FOTOSINTESIS", "ECOSISTEMA", "CELULA", "MOLECULA", "GENETICA", "BIODIVERSIDAD", "ATMOSFERA", "EVOLUCION", "REPRODUCCION", "ANATOMIA", "GEOLOGIA", "QUIMICA", "FISICA", "PLANETA", "ESPECIE", "HABITAT", "ENERGIA", "MATERIA", "OXIGENO", "REINO"],
    MATEMATICAS: ["ALGEBRA", "GEOMETRIA", "CALCULO", "FRACCION", "TEOREMA", "ECUACION", "ALGORITMO", "HIPOTENUSA", "PERIMETRO", "POLIGONO", "VARIABLE", "LOGARITMO", "ESTADISTICA", "PROBABILIDAD", "INTEGRAL", "DERIVADA", "MATRIZ", "TRIANGULO", "DIVISION", "MULTIPLICACION"]
};

let materiasOrder = ["LENGUAJE", "INGLES", "SOCIALES", "NATURALES", "MATEMATICAS"];
let materiaActualIndex = 0;
let palabraActualIndex = 0;
let selectedWord = "";
let guessedLetters = [];
let mistakes = 0;
let score = 0;
let totalWordsSolved = 0;
let highScore = localStorage.getItem('eduHighScore') || 0;

const canvas = document.getElementById('hangmanCanvas');
const ctx = canvas.getContext('2d');
const subjectBanner = document.getElementById('subjectBanner');

function initGame() {
    let materiaNombre = materiasOrder[materiaActualIndex];
    let listaPalabras = bancoPreguntas[materiaNombre];
    
    if (palabraActualIndex >= listaPalabras.length) {
        materiaActualIndex++;
        palabraActualIndex = 0;
        if (materiaActualIndex >= materiasOrder.length) {
            alert("¡INCREÍBLE! Completaste las 100 palabras. El ciclo se reiniciará.");
            materiaActualIndex = 0;
            totalWordsSolved = 0;
        }
        materiaNombre = materiasOrder[materiaActualIndex];
        listaPalabras = bancoPreguntas[materiaNombre];
        alert(`📚 ¡Nueva Materia!: ${materiaNombre}`);
    }

    subjectBanner.innerText = `MATERIA: ${materiaNombre}`;
    selectedWord = listaPalabras[palabraActualIndex].toUpperCase();
    guessedLetters = [];
    mistakes = 0;
    document.getElementById('message').innerText = "";
    updateUI();
    createKeyboard();
    updateDisplay();
    drawHangman();
}

function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = "";
    "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("").forEach(l => {
        const btn = document.createElement('button');
        btn.innerText = l;
        btn.classList.add('key');
        btn.onclick = (e) => {
            e.preventDefault(); // Evita zoom en móviles
            if(btn.disabled) return;
            btn.disabled = true;
            if(selectedWord.includes(l)) {
                guessedLetters.push(l);
                btn.style.background = "#86efac";
            } else {
                mistakes++;
                btn.style.background = "#fca5a5";
                drawHangman();
            }
            updateDisplay();
            checkStatus();
        };
        keyboard.appendChild(btn);
    });
}

function updateDisplay() {
    const display = selectedWord.split("").map(l => guessedLetters.includes(l) ? l : "_").join(" ");
    document.getElementById('wordDisplay').innerText = display;
}

function checkStatus() {
    const currentWordState = document.getElementById('wordDisplay').innerText.replace(/\s/g, "");
    if (currentWordState === selectedWord) {
        document.getElementById('message').innerText = "¡Excelente! 🎓✨";
        score += 10;
        totalWordsSolved++;
        palabraActualIndex++;
        if(score > highScore) {
            highScore = score;
            localStorage.setItem('eduHighScore', highScore);
        }
        updateUI();
        disableKeys();
    } else if (mistakes >= 6) {
        document.getElementById('message').innerText = "La palabra era: " + selectedWord;
        disableKeys();
    }
}

function updateUI() {
    document.getElementById('currentScore').innerText = score;
    document.getElementById('highScore').innerText = highScore;
    document.getElementById('wordCount').innerText = totalWordsSolved;
}

function disableKeys() {
    document.querySelectorAll('.key').forEach(b => b.disabled = true);
}

function drawHangman() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 4; ctx.lineCap = "round";
    
    // Horca
    ctx.beginPath();
    ctx.moveTo(30,180); ctx.lineTo(130,180); 
    ctx.moveTo(50,180); ctx.lineTo(50,20); 
    ctx.lineTo(110,20); ctx.lineTo(110,40); 
    ctx.stroke();

    ctx.strokeStyle = "#ef4444";
    if(mistakes > 0) { ctx.beginPath(); ctx.arc(110,55,15,0,Math.PI*2); ctx.stroke(); } // Cabeza
    if(mistakes > 1) { ctx.beginPath(); ctx.moveTo(110,70); ctx.lineTo(110,120); ctx.stroke(); } // Cuerpo
    if(mistakes > 2) { ctx.beginPath(); ctx.moveTo(110,80); ctx.lineTo(90,105); ctx.stroke(); } // Brazo Izq
    if(mistakes > 3) { ctx.beginPath(); ctx.moveTo(110,80); ctx.lineTo(130,105); ctx.stroke(); } // Brazo Der
    if(mistakes > 4) { ctx.beginPath(); ctx.moveTo(110,120); ctx.lineTo(90,150); ctx.stroke(); } // Pierna Izq
    if(mistakes > 5) { ctx.beginPath(); ctx.moveTo(110,120); ctx.lineTo(130,150); ctx.stroke(); } // Pierna Der
}

document.getElementById('nextBtn').onclick = initGame;
initGame();