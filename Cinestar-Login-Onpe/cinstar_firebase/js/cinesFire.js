const firebaseConfig = {
  apiKey: "AIzaSyDT4r_FhClWdAlB1zH72FCqQS3SVodUKcc",
  authDomain: "cinestar-bbb13.firebaseapp.com",
  projectId: "cinestar-bbb13",
  storageBucket: "cinestar-bbb13.firebasestorage.app",
  messagingSenderId: "542121502357",
  appId: "1:542121502357:web:fe03cfbd298dc43b431d9c",
  measurementId: "G-V26KMG0M3V"
};

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Funcion
async function mostrarCines() {
    const contenedor = document.getElementById("contenido-interno");
    contenedor.innerHTML = ""; 

    const snapshot = await db.collection("cines").get();
    snapshot.forEach((doc) => {
        const cine = doc.data();
        
        const div = document.createElement("div");
        div.classList.add("listaCines");
        div.innerHTML = `

				<div id="listaCines"></div>
            <div class="contenido-cine">
                <img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
                <div class="datos-cine">
                    <h4>${cine.RazonSocial}</h4><br/>
                    <span>${cine.Direccion}<br/><br/>Teléfono: ${cine.Telefonos}</span>
                </div>
                <br/>
                <a href="cine.html?id=${cine.id}">
                    <img src="img/varios/ico-info2.png" width="150" height="40"/>
                </a>
			</div>
        `;
        
        contenedor.appendChild(div);
    });
}

mostrarCines();