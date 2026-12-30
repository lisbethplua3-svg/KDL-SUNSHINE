// ===== EJERCICIOS.JS - SOLO PARA PAGINA 2 =====
function filtrar(){
  let enfSelect = document.getElementById('filtro-enfermedad');
  let tipoSelect = document.getElementById('filtro-tipo');
  if(!enfSelect || !tipoSelect) return;
  let enf = enfSelect.value.toLowerCase();
  let tipo = tipoSelect.value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    let okEnf = (!enf || enf === '' || enf === 'todos' || card.dataset.enfermedad === enf);
    let okTipo = (tipo === 'todos' || card.dataset.tipo === tipo);
    card.style.display = (okEnf && okTipo) ? 'block' : 'none';
  });
}

function verificarLogin(){
  let sesion = localStorage.getItem("usuarioActivo");
  if(sesion !== null && sesion !== '') return;
  let bloqueo = document.getElementById('bloqueo');
  if(bloqueo){
    bloqueo.style.display = 'flex';
  } else {
    alert('Para acceder a la información de la página necesitas iniciar sesión.');
    window.location.href = 'index.html';
  }
}
function irALogin(){
  window.location.href = 'index.html';
}

const EJERCICIOS = {
  "hipertension": {
    "fuerza": ["Sentadilla con silla", "Elevación de botella pequeña", "Empuje de pared suave", "Elevación de piernas "],
    "resistencia": ["Caminar lento en el sitio", "Marcha suave", "Paso lateral lento", "Subir y bajar talones"],
    "equilibrio": ["Equilibrio en un pie con silla", "Equilibrio en un solo pie", "Caminar en línea recta con apoyo", "Equilibrio talón-punta con silla"],
    "coordinacion": ["Brazos arriba + paso al lado", "Tocar hombro contrario", "Círculos de hombros ", "Coordinación mano-rodilla contraria lento"]
  },
  "diabetes": {
    "fuerza": ["Sentadilla con silla", "Elevación de botella", "Sentadilla a la pared", "Elevación de rodilla con apoyo"],
    "resistencia": ["Marcha en el sitio", "Caminar en el sitio ", "Paso lateral", "Talones a glúteos lento"],
    "equilibrio": ["Equilibrio en un pie ", "Equilibrio en un pie con apoyo", "Caminar en línea recta", "Equilibrio con botella en mano"],
    "coordinacion": ["Marcha + brazos", "Mano a rodilla contraria", "Paso cruzado lento", "Aplaudir + paso"],
  },
  "higado": {
    "fuerza": ["Sentadilla con silla", "Elevación de botella", "Empuje de pared", "Elevación de piernas sentada"],
    "resistencia": ["Marcha en el sitio", "Caminar lento", "Paso lateral", "Subir talones"],
    "equilibrio": ["Equilibrio con silla", "Equilibrio en un pie", "Equilibrio con apoyo en pared", "Caminar con apoyo"],
    "coordinacion": ["Brazos + piernas lento", "Paso lateral ", "Tocar hombros alternando", "Marcha + aplauso"],
  }, 
  "anemia": {
    "fuerza": ["Botella pequeña sentada", "Elevación de brazos sentada", "Piernas sentada", "Empuje de pared suave"],
    "resistencia": ["Caminar muy lento", "Marcha", "Paso lento con apoyo", "Talones lento"],
    "equilibrio": ["Equilibrio con silla", "Caminar en linea recta", "Equilibrio en un pie", "Caminar con apoyo"],
    "coordinacion": ["Respiración + brazos", "Movilidad de manos", "Hombros suaves", "Mano-rodilla lenta"]
  },
  "ninguna": {
    "fuerza": ["Sentadilla", "Elevación de botella", "Flexión de pared", "Elevación de piernas"],
    "resistencia": ["Marcha en el sitio", "Caminar rápido", "Paso lateral", "Talones a glúteos"],
    "equilibrio": ["Equilibrio en un pie sin apoyo", "Equilibrio en un pie con apoyo", "Caminar en línea", "Equilibrio con ojos cerrados con apoyo"],
    "coordinacion": ["Marcha + brazos cruzados", "Mano-rodilla contraria rápida", "Paso cruzado", "Coordinación con aplauso"],
  }
};

function crearTarjetas(){
  let cont = document.getElementById('contenedor');
  if(!cont) return;
  cont.innerHTML = "";
  for(let enf in EJERCICIOS){
    for(let tipo in EJERCICIOS[enf]){
      EJERCICIOS[enf][tipo].forEach(nombre => {
        let div = document.createElement('div');
        div.className = 'card';
        div.setAttribute('data-enfermedad', enf);
        div.setAttribute('data-tipo', tipo);
        div.innerHTML = `<img src="${gifPara(nombre, tipo)}" style="width:100%; height:150px; object-fit:contain; border-radius:15px; display:block; margin:0 auto;"><h3>${nombre}</h3><p>2 series de 8 a 10, despacio</p><p class="contador">⏱ 00:30</p><button onclick="empezar(this)">▶ Empezar</button>`;
        cont.appendChild(div);
      });
    }
  }
}
function buscarOtra(){
  let enfermedadInput = document.getElementById('otra-enfermedad');
  if(!enfermedadInput) return;
  let enfermedad = enfermedadInput.value;
  let mensaje = document.getElementById('mensaje-otra');
  if(!mensaje) return;
  if(enfermedad === ''){
    mensaje.textContent = 'Escribe tu enfermedad primero 🙏';
    return;
  }
  mensaje.textContent = 'Para "' + enfermedad + '" te recomendamos hacer ejercicios suaves de movilidad y equilibrio, y consultar con tu doctor antes de empezar. 💖';
  document.querySelectorAll('.card').forEach(card => {
    if(card.dataset.tipo === 'movilidad' || card.dataset.tipo === 'equilibrio'){
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

let enCurso = false;
function empezar(boton){
  if(enCurso) return;
  enCurso = true;
  let card = boton.parentElement;
  let contadorTexto = card.querySelector('.contador');
  let segundos = 30;
  boton.textContent = '⏸️ Haciendo...';
  boton.disabled = true;
  let intervalo = setInterval(() => {
    let min = Math.floor(segundos / 60);
    let seg = segundos % 60;
    if(seg < 10) seg = '0' + seg;
    contadorTexto.textContent = '⏱️ 0' + min + ':' + seg;
    segundos--;
    if(segundos < 0){
      clearInterval(intervalo);
      contadorTexto.textContent = '🎉 ¡Listo! Descansa';
      boton.textContent = '▶ Empezar de nuevo';
      boton.disabled = false;
      enCurso = false;
    }
  }, 1000);
}

const NOMBRE_ENFERMEDAD = {
  hipertension: "Hipertensión arterial",
  diabetes: "Diabetes",
  higado: "Hígado graso",
  anemia: "Anemia",
  ninguna: "Estar en forma",
  otra: "Personalizado"
};

function mostrarMiEnfermedad(){
  let miEnf = localStorage.getItem("miEnfermedad");
  miEnf = String(miEnf).toLowerCase();
  if(miEnf.includes('obesidad') || miEnf.includes('higado') || miEnf.includes('hígado')) miEnf = 'higado';
  if(!miEnf || miEnf === "") return;
  let linea = document.getElementById('mi-enfermedad-info');
  let chip = document.getElementById('chip-enfermedad');
  if(!linea || !chip) return;
  linea.style.display = 'block';
  chip.textContent = NOMBRE_ENFERMEDAD[miEnf] || miEnf;
  let filtroEnf = document.getElementById('filtro-enfermedad');
  if(filtroEnf){
    filtroEnf.value = miEnf;
    filtrar();
  }
}

window.addEventListener('load', () => {
  crearTarjetas();
  verificarLogin();
  mostrarMiEnfermedad();
});
function gifPara(nombre, tipo){
  let n = nombre.toLowerCase();

  if(n.includes("elevación de brazos") || n.includes("elevacion de brazos")) return "elevacion de brazos.gif";
  if(n.includes("sentadilla")) return "sentadilla.gif";
  if(n.includes("botella")) return "botella.gif";
  if(n.includes("pared") || n.includes("empuje") || n.includes("flexión")) return "pared.gif";
  if(n.includes("piernas") || n.includes("pierna") || n.includes("rodilla") && n.includes("elevación")) return "pierna.gif";
  if(n.includes("respiración") || n.includes("respiracion")) return "respiracion.gif";
  if(n.includes("mano-rodilla") || n.includes("mano a rodilla") || n.includes("rodilla contraria") || n.includes("mano-rodilla")) return "mano-rodilla.gif";
  if(n.includes("hombro") || n.includes("movilidad")) return "hombro.gif";
  if(n.includes("equilibrio")) return "equilibrio.gif";
  if(n.includes("línea") || n.includes("linea")) return "linea.gif";
  if(n.includes("lateral") || n.includes("paso")) return "lateral.gif";  if(n.includes("caminar")) return "caminar.gif";
  if(n.includes("marcha") || n.includes("talones")) return "marcha.gif";
  if(n.includes("brazos")) return " elevacion de brazos.gif";

  return "marcha.gif";
}