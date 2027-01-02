// Aqui se guarda la enfermedad que elige la persona
// ==========================================

// ------------------------------------------
// PARTE 1: ABRIR Y CERRAR LA VENTANA DE LOGIN
// ------------------------------------------
let btnAbrir = document.getElementById('abrirLogin');
let ventana = document.getElementById('ventanaLogin');
let btnCerrar = document.getElementById('cerrarLogin');

if(btnAbrir){
  btnAbrir.addEventListener('click', function(e){
    e.preventDefault();
    ventana.style.display = 'flex';
    mostrarLogin();
  });
}

if(btnCerrar){
  btnCerrar.addEventListener('click', function(){
    ventana.style.display = 'none';
  });
}

window.addEventListener('click', function(e){
  if(e.target === ventana){
    ventana.style.display = 'none';
  }
});

// ------------------------------------------
// PARTE 2: CAMBIAR ENTRE LOGIN Y REGISTRO
// ------------------------------------------
let formLogin = document.getElementById('formLogin');
let formRegistro = document.getElementById('formRegistro');
let linkRegistro = document.getElementById('linkRegistro');
let volverLogin = document.getElementById('volverLogin');

function mostrarLogin(){
  formLogin.style.display = 'block';
  formRegistro.style.display = 'none';
}

function mostrarRegistro(){
  formLogin.style.display = 'none';
  formRegistro.style.display = 'block';
}

if(linkRegistro){
  linkRegistro.addEventListener('click', function(e){
    e.preventDefault();
    mostrarRegistro();
  });
}

if(volverLogin){
  volverLogin.addEventListener('click', function(e){
    e.preventDefault();
    mostrarLogin();
  });
}

// ------------------------------------------
// PARTE 3: LO DE "OTRA" ENFERMEDAD Y EL AVISO
// ------------------------------------------
function mostrarOtraRegistro(){
  let select = document.getElementById('enfermedad-registro');
  let cajaOtra = document.getElementById('otra-enfermedad-registro');
  let aviso = document.getElementById('mensaje-registro');
  let textoAviso = document.getElementById('texto-aviso');
  if(!select) return;
  let valor = select.value;

  if(valor === 'otra'){
    cajaOtra.style.display = 'block';
  } else {
    cajaOtra.style.display = 'none';
  }

  let graves = ['cardiovascular', 'cancer', 'leucemia', 'bulimia', 'desnutricion', 'anemia'];
  if(graves.includes(valor)){
    aviso.style.display = 'block';
    textoAviso.textContent = 'Nuestras recomendaciones han sido evaluadas por profesionales de la salud y sólo sirven de guía. Si tienes una enfermedad grave, te recomendamos que consultes siempre con tu médico antes de hacer cualquiera de nuestros ejercicios o recetas.';
  } else if(valor === ''){
    aviso.style.display = 'none';
  } else {
    aviso.style.display = 'block';
    textoAviso.textContent = 'Nuestras recomendaciones son solo una guía. Consulta siempre a tu médico antes de empezar cualquier ejercicio.';
  }
}

// ------------------------------------------
// PARTE 4: REGISTRARSE - AQUI SE GUARDA LA ENFERMEDAD
// ------------------------------------------
let formReg = document.getElementById('form-registro-real');
if(formReg){
  formReg.addEventListener('submit', function(e){
    e.preventDefault();

    let nombre = document.getElementById('reg-nombre').value.trim();
    let correo = document.getElementById('reg-correo').value.trim().toLowerCase();
    let clave = document.getElementById('clave').value;
    let enfermedad = document.getElementById('enfermedad-registro').value;

    if(enfermedad === ''){
      alert('Por favor elige tu enfermedad 🙏');
      return;
    }

    if(enfermedad === 'otra'){
      let otra = document.getElementById('otra-enfermedad-registro').value.trim();
      if(otra === ''){
        alert('Escribe tu enfermedad 🙏');
        return;
      }
      localStorage.setItem('miEnfermedadOtra', otra);
    }

    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    let yaExiste = usuarios.find(u => u.correo === correo);
    if(yaExiste){
      alert('Ese correo ya tiene cuenta. Inicia sesión mejor 💖');
      mostrarLogin();
      return;
    }

    let nuevoUsuario = {
      nombre: nombre,
      correo: correo,
      clave: clave,
      enfermedad: enfermedad
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // ESTO ES LO QUE HACE QUE LA PAGINA 2 SEPA TU ENFERMEDAD
    localStorage.setItem('usuarioActivo', correo);
    localStorage.setItem('miEnfermedad', enfermedad);
    localStorage.setItem('miNombre', nombre);

    alert('¡Cuenta creada! Bienvenida a KDL-SUNSHINE 💖');
    ventana.style.display = 'none';
    mostrarBienvenida();
  });
}

// ------------------------------------------
// PARTE 5: INICIAR SESIÓN
// ------------------------------------------
let formLog = document.getElementById('form-login-real');
if(formLog){
  formLog.addEventListener('submit', function(e){
    e.preventDefault();
    let correo = document.getElementById('login-correo').value.trim().toLowerCase();
    let clave = document.getElementById('login-clave').value;
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    let encontrado = usuarios.find(u => u.correo === correo && u.clave === clave);

    if(!encontrado){
      alert('Correo o contraseña incorrectos 😢');
      return;
    }

    localStorage.setItem('usuarioActivo', encontrado.correo);
    localStorage.setItem('miEnfermedad', encontrado.enfermedad);
    localStorage.setItem('miNombre', encontrado.nombre);

    alert('¡Bienvenida de nuevo, ' + encontrado.nombre + '! 💖');
    ventana.style.display = 'none';
    mostrarBienvenida();
  });
}

// ------------------------------------------
// PARTE 6: BIENVENIDA Y CERRAR SESIÓN
// ------------------------------------------
function mostrarBienvenida(){
  let sesion = localStorage.getItem('usuarioActivo');
  let nombre = localStorage.getItem('miNombre');
  let opcionLogin = document.getElementById('opcionLogin');
  let bienvenida = document.getElementById('bienvenidaUsuario');
  let spanNombre = document.getElementById('nombreUsuario');
  let foto = localStorage.getItem('fotoPerfil');

  let fotoNav = document.getElementById('foto-nav');
  if(!fotoNav && bienvenida){
    fotoNav = document.createElement('img');
    fotoNav.id = 'foto-nav';
    fotoNav.style.width = '35px';
    fotoNav.style.height = '35px';
    fotoNav.style.borderRadius = '50%';
    fotoNav.style.objectFit = 'cover';
    fotoNav.style.verticalAlign = 'middle';
    fotoNav.style.marginLeft = '6px';
    bienvenida.insertBefore(fotoNav, document.getElementById('cerrarSesion'));
  }

  if(sesion){
    if(opcionLogin) opcionLogin.style.display = 'none';
    if(bienvenida) bienvenida.style.display = 'block';
    if(spanNombre) spanNombre.textContent = 'Hola, ' + nombre + '! ';
    if(fotoNav && foto){
      fotoNav.src = foto;
      fotoNav.style.display = 'inline-block';
    }
  } else {
    if(opcionLogin) opcionLogin.style.display = 'block';
    if(bienvenida) bienvenida.style.display = 'none';
    if(fotoNav) fotoNav.style.display = 'none';
  }
}

let botonesCerrar = document.querySelectorAll('#cerrarSesion, #cerrarSesionPerfil');
botonesCerrar.forEach(function(btnCerrarSesion){
  btnCerrarSesion.addEventListener('click', function(){
    localStorage.removeItem('usuarioActivo');
    localStorage.removeItem('miEnfermedad');
    localStorage.removeItem('miNombre');
    mostrarBienvenida();
    alert('Sesión cerrada. ¡Vuelve pronto! ');
  });
});
// OJITO PARA VER CONTRASEÑA - SOLO OJITO
document.querySelectorAll('.togglePassword').forEach(boton => {
  boton.addEventListener('click', function () {
    const input = this.previousElementSibling;
    if (input.type === 'password') {
      input.type = 'text';
      this.style.opacity = '1';
      this.style.textDecoration = 'none';
    } else {
      input.type = 'password';
      this.style.opacity = '0.4';
      this.style.textDecoration = 'line-through';
    }
  });
});
window.addEventListener('load', mostrarBienvenida);
