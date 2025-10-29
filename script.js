// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, set, get, update, remove, ref, child } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js"
let inputID = document.getElementById("inputID")
let inputName = document.getElementById("inputName")
let inputAge = document.getElementById("inputAge")
let InsBtn = document.getElementById("InsBtn")
let UpdBtn = document.getElementById("UpdBtn")
let DelBtn = document.getElementById("DelBtn")
let findId = document.getElementById("findId")
let findDelete = document.getElementById("findDelete")
let IdBtn = document.getElementById("IdBtn")
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyCXyeBoR8x8tiOEViRG5BzRr6LWfNSEzUY",
authDomain: "fir-project-2-ec1bb.firebaseapp.com",
databaseURL: "https://fir-project-2-ec1bb-default-rtdb.firebaseio.com",
projectId: "fir-project-2-ec1bb",
storageBucket: "fir-project-2-ec1bb.firebasestorage.app",
messagingSenderId: "510053406738",
appId: "1:510053406738:web:2c79fcdee01b39f7f760cb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getDatabase(app)

function InsertData() {
    set(ref(db, "Employees/" + inputID.value), { //Filestructure: Employees/14
        ID: inputID.value,
        Name: inputName.value,
        Age: inputAge.value
    })
    .then(() => {
        alert("Data inserted!")
    })
    .catch((error) => {
        alert("Data insertion failed...")
    })
}

function UpdateData() {
        update(ref(db, "Employees/" + inputID.value), { 
        ID: inputID.value,
        Name: inputName.value,
        Age: inputAge.value
    })
    .then(() => {
        alert("Data inserted!")
    })
    .catch((error) => {
        alert("Data insertion failed..."+error)
    })
}

function RemoveData() {
    remove(ref(db, "Employees/"+findDelete.value))
    .then(() => {
        alert("data removed successfully")
    })
    .catch((error) => {
        alert("unsuccessful, error"+error)
    })
}

function FindData() {
    const dbref = ref(db)

    get(child(dbref, "Employees/" + findId.value))
    .then((snapshot) => {
        if (snapshot.exists()) {
            document.getElementById("paragraf").style.display = "flex"
            foundName.innerHTML = "Name: "+snapshot.val().Name
            foundID.innerHTML = "ID: "+snapshot.val().ID
            foundAge.innerHTML = "Age: "+snapshot.val().Age
        }
        else {
            alert("No data found")
            document.getElementById("paragraf").style.display = "none"
        }
    })
    .catch((error) => {
        alert(error)
    })
}

InsBtn.addEventListener("click", InsertData)
UpdBtn.addEventListener("click", UpdateData)
DelBtn.addEventListener("click", RemoveData)
IdBtn.addEventListener("click", FindData)