
const firebaseConfig = {
  apiKey: "AIzaSyDT4r_FhClWdAlB1zH72FCqQS3SVodUKcc",
  authDomain: "cinestar-bbb13.firebaseapp.com",
  projectId: "cinestar-bbb13",
  storageBucket: "cinestar-bbb13.firebasestorage.app",
  messagingSenderId: "542121502357",
  appId: "1:542121502357:web:fe03cfbd298dc43b431d9c",
  measurementId: "G-V26KMG0M3V"
};

// Inicializar Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Mostrar películas
async function getPeliculas() {
    const contenedor = document.getElementById("contenido-interno");
    contenedor.innerHTML = "";

    const snapshot = await db.collection("peliculas").get();
    snapshot.forEach((doc) => {
        const peliculas = doc.data();

        const div = document.createElement("div");
        

        div.innerHTML = `
            <br/><h1>Cartelera</h1><br/>
				<div class="contenido-pelicula">
					<div class="datos-pelicula">
						<h2>${peliculas.Titulo}</h2><br/>
						<p>${peliculas.Sinopsis}</p>
						<br/>
                <div class="boton-pelicula"> 
                  <a href="pelicula.html?id=${peliculas.id}" >
                    <img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                  </a>
            </div>
            <div class="boton-pelicula"> 
              <a href="https://www.youtube.com/v/${peliculas.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
                <img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
              </a>
                </div> 
					</div>
					<img src="img/pelicula/${peliculas.id}.jpg" width="160" height="226"/><br/><br/>
				</div>
        `;

        contenedor.appendChild(div);
    });
}

getPeliculas();
