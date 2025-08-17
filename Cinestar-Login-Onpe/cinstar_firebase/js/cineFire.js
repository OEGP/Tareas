const firebaseConfig = {
  apiKey: "AIzaSyDT4r_FhClWdAlB1zH72FCqQS3SVodUKcc",
  authDomain: "cinestar-bbb13.firebaseapp.com",
  projectId: "cinestar-bbb13",
  storageBucket: "cinestar-bbb13.appspot.com",
  messagingSenderId: "542121502357",
  appId: "1:542121502357:web:fe03cfbd298dc43b431d9c",
  measurementId: "G-V26KMG0M3V"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const getCine = async () => {
  const id = new URLSearchParams(window.location.search).get('id');
  const contenedor = document.getElementById('contenido-interno');

  if (!id) {
    contenedor.innerHTML = "<p>No se encontró la película.</p>";
    return;
  }

  try {
    const snapshot = await db.collection("cines").where("id", "==", id).get();


    const cine = snapshot.docs[0].data();

    const html = `
        <h2>${cine.RazonSocial}</h2>
            <div class="cine-info">
                <div class="cine-info datos">
                <p>${cine.Direccion} - ${cine.Distrito}</p>
                <p>Teléfono: ${cine.Telefonos}</p>
                <br/>
                <div class="tabla">
                ${cine.tarifas && Array.isArray(cine.tarifas)
                    ? cine.tarifas.map((tarifa, index) => `
                    <div class="fila${index % 2 === 0 ? `impar` : ``}">
                        <div class="celda-titulo">${tarifa.DiasSemana}</div>
                        <div class="celda">${tarifa.Precio}</div>
                    </div>
                    `).join(``)
                    : `<p>No hay tarifas disponibles.</p>`
                }
                </div>
                <div class="aviso">
                <p>
                A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya para Cine Star Comas, Excelsior, Las Américas, Benavides, Breña, San Juan, UNI, Aviación, Sur, Porteño, Tumbes y Tacna.
                </p>
                </div>
                </div>

                <img src="img/cine/${cine.id}.2.jpg"/>
                <br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>

                <div class="cine-info peliculas">
                <div class="tabla">
                ${cine.peliculas && Array.isArray(cine.peliculas)
                    ? cine.peliculas.map((pelicula, index) => `
                    <div class="fila${index % 2 === 0 ? `impar` : ``}">
                        <div class="celda-cabecera">${pelicula.Titulo}</div>
                        <div class="celda-cabecera">${pelicula.Horarios}</div>
                    </div>
                    `).join(``)
                    : `<p>No hay películas disponibles.</p>`
                }
                </div>

                <div>
                <img style="float:left;" src="img/cine/${cine.id}.3.jpg" alt="Imagen del cine"/>
                <span class="tx_gris">
                Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
                Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
                <br/><br/>
                Visitános y diviértete con nosotros. 
                <br/><br/>
                <b>CINESTAR</b>, siempre pensando en tí. 
                </span>		
                </div>
            </div>
        </div>
    `;

    contenedor.innerHTML = html;

  } catch (error) {
    console.error("Error obteniendo la película:", error);
    contenedor.innerHTML = "<p>Error al cargar la película.</p>";
  }
};

getCine();
