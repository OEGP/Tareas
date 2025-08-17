const firebaseConfig = {
  apiKey: "AIzaSyDFJCGNsQQMYoByEYLUemNcaFICm0ZQjjY",
  authDomain: "login-531b7.firebaseapp.com",
  projectId: "login-531b7",
  storageBucket: "login-531b7.appspot.com",
  messagingSenderId: "503971468550",
  appId: "1:503971468550:web:8895cd54dc6d5b0a593a87",
  measurementId: "G-NTWJ4SZ3BQ"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Botones del Loginsito
const loginButton = document.getElementById('loginG');
const logoutButton = document.getElementById('logoutG');
const loginFormBtn = document.getElementById('InicioSesion');
const registerFormBtn = document.getElementById('Registrarse');
const recoverBtn = document.getElementById('RecuperarContra');

// Mostrar formularios
function showForm(name) {
  document.querySelectorAll('.form').forEach(form => form.classList.remove('active'));
  document.querySelector(`.${name}-form`).classList.add('active');
}

// Login con Google
loginButton.addEventListener('click', (e) => {
  e.preventDefault();
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider)
    .then(result => displayUser(result.user))
    .catch(error => console.error("Error Google:", error));
});

// Login con Facebook
document.getElementById('loginFB').addEventListener('click', (e) => {
  e.preventDefault();
  const provider = new firebase.auth.FacebookAuthProvider();
  auth.signInWithPopup(provider)
    .then(result => displayUser(result.user))
    .catch(error => console.error("Error Facebook:", error));
});

// Login con GitHub
document.getElementById('loginGH').addEventListener('click', (e) => {
  e.preventDefault();
  const provider = new firebase.auth.GithubAuthProvider();
  auth.signInWithPopup(provider)
    .then(result => displayUser(result.user))
    .catch(error => console.error("Error GitHub:", error));
});

// Login con correo/contraseña
loginFormBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const correo = document.getElementById('correo').value;
  const password = document.getElementById('contraseña').value;

  auth.signInWithEmailAndPassword(correo, password)
    .then(userCredential => {
      alert("Inicio de sesión correcto");
      displayUser(userCredential.user);
    })
    .catch(error => {
      if (error.code === 'auth/invalid-email') alert('El correo no es válido');
      else if (error.code === 'auth/user-disabled') alert('El usuario está deshabilitado');
      else if (error.code === 'auth/user-not-found') alert('El usuario no existe');
      else if (error.code === 'auth/wrong-password') alert('Contraseña incorrecta');
      else alert(error.message);
    });
});

// Registro con correo/contraseña 
registerFormBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const correo = document.getElementById('RegistrarCorreo').value;
  const password = document.getElementById('RegistrarContraseña').value;
  const confirma = document.getElementById('ComparacionDeContraseña').value;

  if (password !== confirma) {
    alert("Las contraseñas no coinciden");
    return;
  }

  auth.createUserWithEmailAndPassword(correo, password)
    .then(userCredential => {
      alert("Usuario registrado correctamente");
      //userCredential.user.sendEmailVerification()
        //.then(() => alert("Se envió un correo de verificación"));
      displayUser(userCredential.user);
    })
    .catch(error => {
      if (error.code === 'auth/email-already-in-use') alert('El correo ya está en uso');
      else if (error.code === 'auth/invalid-email') alert('El correo no es válido');
      else if (error.code === 'auth/weak-password') alert('La contraseña debe tener al menos 6 caracteres');
      else alert(error.message);
    });
});

// Recuperar contraseña
recoverBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const email = document.getElementById('CorreoDeRecuperacion').value;
  auth.sendPasswordResetEmail(email)
    .then(() => alert("Se envió un enlace de recuperación"))
    .catch(error => alert(error.message));
});

// Logout
logoutButton.addEventListener('click', () => {
  auth.signOut().then(() => hideUser());
});

// Mostrar usuario
const displayUser = (user) => {
  document.getElementById('user-name').textContent = `Hola, ${user.displayName || user.email}`;
  document.getElementById('user-pic').src = user.photoURL || "./PreDeterm.jpg";
  document.querySelectorAll('.form').forEach(form => form.classList.remove('active'));
  document.querySelector('.user-form').classList.add('active');
};

// Ocultar usuario
const hideUser = () => {
  document.querySelectorAll('.form').forEach(form => form.classList.remove('active'));
  document.querySelector('.login-form').classList.add('active');
};

// Estado de autenticación
auth.onAuthStateChanged(user => {
  if (user) displayUser(user);
  else hideUser();
});
