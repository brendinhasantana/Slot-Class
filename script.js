// ===== BANCO DE DADOS =====
function getAulas(){
    return JSON.parse(localStorage.getItem("aulas")) || []
}

function setAulas(aulas){
    localStorage.setItem("aulas", JSON.stringify(aulas))
}

// ===== LOGIN =====
function login(){

let usuario = document.getElementById("usuario").value
let tipo = document.getElementById("tipo").value

if(usuario == ""){
    alert("Preencha o usuário!")
    return
}

localStorage.setItem("usuario",usuario)
localStorage.setItem("tipo",tipo)

console.log("Login:", usuario)

if(tipo == "aluno"){
    window.location="aluno.html"
}else{
    window.location="professor.html"
}

}

// ===== PROTEGER PÁGINAS =====
function verificarLogin(){
let usuario = localStorage.getItem("usuario")
if(!usuario){
    alert("Faça login primeiro!")
    window.location="index.html"
}
}

if(window.location.pathname.includes("aluno.html") || 
   window.location.pathname.includes("professor.html")){
    verificarLogin()
}

// ===== CRIAR AULA =====
function criarAula(){

let nome = document.getElementById("nomeAula").value
let limite = document.getElementById("limite").value
let data = document.getElementById("dataAula").value
let hora = document.getElementById("horaAula").value

if(nome == "" || limite == "" || data == "" || hora == ""){
    alert("Preencha todos os campos!")
    return
}

let agora = new Date()
let dataAula = new Date(data + "T" + hora)

if(dataAula < agora){
    alert("Não pode cadastrar aula com data passada!")
    return
}

let aulas = getAulas()

aulas.push({
    nome:nome,
    limite:parseInt(limite),
    presentes:[],
    data:data,
    hora:hora
})

setAulas(aulas)

alert("Aula cadastrada!")
mostrarAulas()

}

// ===== MOSTRAR AULAS =====
function mostrarAulas(){

let lista = document.getElementById("listaAulas")
if(!lista) return

let aulas = getAulas()
let usuario = localStorage.getItem("usuario")

lista.innerHTML=""

let agora = new Date()

aulas.forEach((aula,index)=>{

let dataAula = new Date(aula.data + "T" + aula.hora)

// 🔒 garantir que presentes é array (evita erro)
let presentes = Array.isArray(aula.presentes) ? aula.presentes : []

// 🔹 aluno não vê aulas vencidas
if(window.location.pathname.includes("aluno.html")){
    if(dataAula < agora){
        return
    }
}

let jaConfirmou = presentes.includes(usuario)

let div = document.createElement("div")
div.className="aula"

div.innerHTML = `
<h3>${aula.nome}</h3>
<p>${presentes.length}/${aula.limite}</p>
<p>${aula.data} - ${aula.hora}</p>
`

// 🔹 botão para aluno
if(window.location.pathname.includes("aluno.html")){
    div.innerHTML += `
    <button onclick="confirmar(${index})" ${jaConfirmou ? "disabled" : ""}>
    ${jaConfirmou ? "Já confirmado" : "Confirmar presença"}
    </button>
    `
}

// 🔹 botão para professor
if(window.location.pathname.includes("professor.html")){
    div.innerHTML += `
    <button onclick="excluirAula(${index})">Excluir aula</button>
    `
}

lista.appendChild(div)

})

}
// ===== CONFIRMAR PRESENÇA =====
function confirmar(index){

let aulas = getAulas()
let usuario = localStorage.getItem("usuario")

if(aulas[index].presentes.includes(usuario)){
    alert("Você já confirmou!")
    return
}

if(aulas[index].presentes.length >= aulas[index].limite){
    alert("Aula lotada!")
    return
}

aulas[index].presentes.push(usuario)

setAulas(aulas)

alert("Presença confirmada!")
mostrarAulas()

}

// ===== AULAS VENCIDAS =====
function mostrarAulasVencidas(){

let lista = document.getElementById("listaVencidas")
if(!lista) return

let aulas = getAulas()
let usuario = localStorage.getItem("usuario")

lista.innerHTML=""

let agora = new Date()

aulas.forEach((aula)=>{

let dataAula = new Date(aula.data + "T" + aula.hora)

if(dataAula < agora && aula.presentes.includes(usuario)){

let div = document.createElement("div")
div.className="aula"

div.innerHTML = `
<h3>${aula.nome}</h3>
<p>Aula concluída</p>
`

lista.appendChild(div)

}

})

}

document.addEventListener("DOMContentLoaded", function(){
    mostrarAulas()
    mostrarAulasVencidas()
})