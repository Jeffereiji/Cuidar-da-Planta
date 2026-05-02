let planta =
document.getElementById("planta");

let sol =
document.getElementById("sol");

let sede =
document.getElementById("sede");

let inputnome =
document.getElementById("nome")

let btnOk =
document.getElementById("btnOk");

let displaynome =
document.getElementById("exibir-nome");

let altera = 
document.getElementById("altera");

 let brilhandoefeito=
 document.getElementById("brilhando");

 let alertando =
 document.getElementById("alerta");

 function cuidado() {
    alertando.style.display = "block";
    console.log("Cuidado, a planta murchou!")
 }

function efeitobrilho() {
    brilhandoefeito.style.display = "block";
    console.log("A planta está brilhando!");

    setTimeout(() => {
        brilhando.style.display = "none";
    }, 1000);

}


function alterarnome() {
    inputnome.style.display =
    "block";
    altera.style.display ="none";
    btnOk.style.display = "block"
    displaynome.innerText="";

}
function mudarnome() {
    displaynome.innerText =
    inputnome.value ;
    inputnome.style.display ="none";
    btnOk.style.display = "none";
    altera.style.display ="block";
}
let tempo;
let poucoempouco;



function murchar() {
    planta.src = "plantamurcha.png";
    sol.src = "soltriste.png";
    sede.src= "sedetotal.png";
    console.log("A planta está com sede!")
    console.log("O sol ficou triste");
    console.log("A planta murchou por falta de água");
    document.title = "SOCORROOOOO!";
    cuidado();
}
function sedevindo(){
    sede.src="sedemetade.png";
    console.log("A planta está ficando com sede!");
}

function iniciarsede() {
    clearTimeout(poucoempouco);
    poucoempouco = setTimeout(() => {
        sedevindo ();
    }, 10000);
}
function iniciarCronometro() {
    clearTimeout(tempo);
 tempo = setTimeout(() => {
    murchar ();
    }, 20000); 
}

function regar() {
    planta.src = "planta.png";
    sol.src = "sol.png";
    sede.src="sede.png";
    console.log("A planta está sem sede!")
    console.log("planta regada!");
    console.log("O sol está feliz!");
    document.title = "ESTOU VIVA!";
    efeitobrilho();
    alertando.style.display = "none";
    

    iniciarCronometro();
    iniciarsede();
}

planta.addEventListener("click", regar);
btnOk.addEventListener("click", mudarnome);
altera.addEventListener("click", alterarnome);
iniciarCronometro();
iniciarsede();


