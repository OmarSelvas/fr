const sesion = localStorage.getItem("login")
const u = JSON.parse(sesion)
let h = []


let usuario = []
let vet = []
let veterinario = []
async function traerDatos() {
    try {
        const res = await fetch("http://localhost:7000/users")
        .then(res => res.json())
        .then(data => {
            usuario = data
        })

        const vets = await fetch("http://localhost:7000/veterinary")
        .then(res => res.json())
        .then(data => {
            vet = data
        })

        for (let i=0 ; i<vet.length ; i++){
            for (let j=0 ; j<usuario.length ; j++){
                if (vet[i].idUser == usuario[j].idUser){
                    let vetCompleto = {
                        "idUser":usuario[j].idUser,
                        "idVet":vet[i].idVet,
                        "foto": usuario[j].foto,
                        "name":usuario[j].name,
                        "especialidad":vet[i].especialidad,
                        "email":usuario[j].email,
                        "phoneNumber":usuario[j].phoneNumber,
                        "password":usuario[j].password,
                        "titulos":vet[i].titulos,
                        "universidad":vet[i].universidad,
                        "disponibilidad":vet[i].disponibilidad,
                        "descripcion":vet[i].descripcion
                    }
                    veterinario.push(vetCompleto)
                }
            }
        }

        if (!Response.ok){
            throw new Error(res.status)
        }
    } catch (e) {
        console.log("Error:" + e)
    }
}
async function traerHorarios(){
    try {
        let hor = []
        const res = await fetch("http://localhost:7000/horario")
        .then(res => res.json())
        .then(data => {
            hor = data
        })

        h = hor.filter(horario => horario.idVet === u.idVet).map(horario => horario.horario)
        localStorage.setItem("horariosSAVED", JSON.stringify(h))
        if (!Response.ok){
            throw new Error(res.status)
        }
    } catch (e) {
        console.log("Error:" + e)
    }
}
async function postHorarios(datos) {
  try {
    const URL = "http://localhost:7000/horario"
    const res = await fetch(URL, {
      method:"POST",
      headers:{"content-type":"application/json"},
      body: JSON.stringify(datos)
    })
    if (!res.ok){
      throw new Error(res.status)
    }
  } catch (e) {
    console.error(e)
  }
}
async function deleteHorario(id) {
    try {
    const URL = `http://localhost:7000/horario/${id}`
    const res = await fetch(URL, {
      method:"DELETE",
      headers:{"content-type":"application/json"},
      body: JSON.stringify(id)
    })
    if (!res.ok){
      throw new Error(res.status)
    }
  } catch (e) {
    console.error(e)
  }
}

const botonEdicion = document.getElementById("b-e")
const botonGuardar = document.getElementById("b-g")
const botonEliminar = document.getElementById("b-eli")
const botonCancelar = document.getElementById("b-c")

const tapar = document.getElementById("cubrir-pantalla")
tapar.style.background = "rgba(255, 255, 255, 0.3)"
tapar.style.backdropFilter = "blur(10px)";
tapar.style.visibility = "hidden"

const eliminacion = document.getElementById("eliminarcuenta")
const botonConfirmacion = document.getElementById("eliminar")
const botonRegresar = document.getElementById("noeliminar")

const pantalla = document.getElementById("confirmarcontra")
const pantalla_elim = document.getElementById("confirmarcontraelim")

const entrada = document.getElementById("contra")
const error = document.getElementById("c-err")

const foto = document.getElementById("fotoPerfil1")
const nombre_usuario = document.getElementById("name")
var nombre = document.getElementById("nombre")
var especialidad = document.getElementById("espec")
var titulos = document.getElementById("titulos")
var universidad = document.getElementById("universidad")
var correo = document.getElementById("correo")
var num = document.getElementById("num")
var descripcion = document.getElementById("descripcion")
const horario = document.getElementById("horario")

const listaHorarios = document.getElementById("horariosLista")
const ancla = document.getElementById("ancla")

const nuevo = document.getElementById("nuevoHorario")
if (nuevo) nuevo.addEventListener('keypress', async function(evento){
    if (evento.key == "Enter"){
        let i = h.length
        
        var div = document.createElement("div")
        const p = document.createElement("div")
        p.classList.add("listaElement")
        const span = document.createElement("input")
        span.type = "text"
        const remover = document.createElement("button")
        remover.type = "button"
        const basura = document.createElement("img")
        basura.classList.add("icono")
        basura.src = '/Html/integrador/imagenes/trash-can.png'
        
        span.value = nuevo.value
        span.id = i
        h.push(nuevo.value)
        localStorage.setItem("horariosSAVED",JSON.stringify(h))

        let data = {
            "idVet":u.idVet,
            "horario":nuevo.value
        }
        await postHorarios(data)
        nuevo.value = ""

        p.appendChild(span)
        p.appendChild(remover)
        remover.appendChild(basura)
        div.appendChild(p)
        listaHorarios.insertBefore(div,ancla)

        remover.addEventListener('click', async function(evento){
            evento.preventDefault()
            await deleteHorario(nuevo.value)
            div.remove()
        })
    }
})
function añadirHorarios(i){
    var div = document.createElement("div")
    const p = document.createElement("div")
    p.classList.add("listaElement")
    const span = document.createElement("input")
    span.type = "text"
    span.disabled = true
    const remover = document.createElement("button")
    remover.type = "button"
    remover.disabled = true
    const basura = document.createElement("img")
    basura.classList.add("icono")
    basura.src = '/Html/integrador/imagenes/trash-can.png'
    remover.id ="b"+i

    div.id ="d"+i
    
    span.value = h[i]
    span.id = i

    p.appendChild(span)
    p.appendChild(remover)
    remover.appendChild(basura)
    div.appendChild(p)
    listaHorarios.insertBefore(div,ancla)

    remover.addEventListener('click', function(evento){
      evento.preventDefault()
      div.remove()
    })
}

async function añadirDatos(){
    await traerHorarios()
    foto.src = u.foto
    nombre.value = u.name
    correo.value = u.email
    num.value = u.phoneNumber
   if (titulos){
        especialidad.value = u.especialidad
        titulos.value = u.titulos
        universidad.value = u.universidad
        descripcion.value = u.descripcion
        for (let i=0 ; i<h.length ; i++){
            añadirHorarios(i)
        }
   }

}

function confirmacion(){
    
    pantalla.style.visibility = "visible"

    const cuadro = document.createElement("div")
    cuadro.classList.add("contra-cuadro")

}

function abrircampos(){
    nombre.disabled = false
    correo.disabled = false
    num.disabled = false
    if (titulos){
        titulos.disabled = false
        universidad.disabled = false
        descripcion.disabled = false
        nuevo.disabled = false
        try{
            for (let i=0 ; i<h.length ; i++){
                document.getElementById(i).disabled = false
                document.getElementById("b"+i).disabled = false
            }
        } catch (e){
            return
        }
    }
}

function cerrarcampos(){
    nombre.disabled = true
    correo.disabled = true
    num.disabled = true
    if (titulos){
        titulos.disabled = true
        universidad.disabled = true
        descripcion.disabled = true
        nuevo.disabled = true
            try {for (let i=0 ; i<h.length ; i++){
                document.getElementById(i).disabled = true
                document.getElementById("b"+i).disabled = true
            }
        } catch (e){

        }
    }
}

function reiniciar_info(){
    nombre_usuario.innerText = u.name
    nombre.value = u.name
    correo.value = u.email
    num.value = u.phoneNumber
   if (titulos && universidad && descripcion && horario){
        titulos.value = u.titulos
        universidad.value = u.universidad
        descripcion.value = u.descripcion
        horario.value = u.disponibilidad
   }
}

botonGuardar.addEventListener('click', function(){
    if(titulos){
        if (nombre.value && correo.value && num.value && titulos.value && universidad.value && descripcion.value){
            botonGuardar.style.visibility = 'hidden'
            botonCancelar.style.visibility = "hidden"
            botonEliminar.style.visibility = "hidden"
            tapar.style.visibility = "visible"
            
            cerrarcampos()
            

            confirmacion()
        }else{
            alert("Uno o varios campos no están completos. Por favor, rellénelos.")
        }
    }else{
        if (nombre.value && correo.value && num.value){
            botonGuardar.style.visibility = 'hidden'
            botonCancelar.style.visibility = "hidden"
            tapar.style.visibility = "visible"
            
            cerrarcampos()
            

            confirmacion()
        }else{
            alert("Uno o varios campos no están completos. Por favor, rellénelos.")
        }
    }
    
})

entrada.addEventListener('keypress', async function(evento){
    if (evento.key =='Enter'){
        if (entrada.value == u.password){
            if (descripcion){
                var data = {
                    "name":nombre.value,
                    "email":correo.value,
                    "password":u.password,
                    "phoneNumber":num.value,
                    "foto":"/Html/integrador/imagenes/empty-pfp.webp",
                    "idUser":u.idUser
                }

                await actualizarUsuario(data)
                await traerDatos()
                var dataVet = {
                    "idUser":u.idUser,
                    "comprobante":"",
                    "especialidad":especialidad.value,
                    "disponibilidad":horario.value,
                    "titulos":titulos.value,
                    "universidad":universidad.value,
                    "descripcion":descripcion.value,
                    "idVet":u.idVet
                }
                await actualizarVet(dataVet)
                await traerDatos()
                for (let i=0 ; i<veterinario.length ; i++){
                if (data.name==veterinario[i].name){
                    localStorage.setItem("login", JSON.stringify(veterinario[i]))
                    window.location.href ="/Html/integrador/Sesion/Iniciada/VistasVet/Hogar/Perfil.html"
                    return
                }
                }
            }else{
                var data = {
                    "name":nombre.value,
                    "email":correo.value,
                    "password":u.password,
                    "phoneNumber":num.value,
                    "foto":"/Html/integrador/imagenes/empty-pfp.webp",
                    "idUser":u.idUser
                }
                await actualizarUsuario(data)
                await traerDatos()

                for (let i=0 ; i<usuario.length ; i++){
                if (data.name==usuario[i].name){
                    localStorage.setItem("login", JSON.stringify(usuario[i]))
                    window.location.href ="/Html/integrador/Sesion/Iniciada/VistasUsuario/Hogar/Perfil.html"
                    return
                }
                }
            }
            localStorage.setItem("login", JSON.stringify(u))

            tapar.style.visibility = 'hidden'
            pantalla.style.visibility = 'hidden'
            entrada.classList.remove("c-err-brdr")
            error.style.visibility = "hidden"
            entrada.value = ""
        }else{
            error.style.visibility = "visible"
            entrada.classList.add("c-err-brdr")
        }
    }
})

botonEdicion.addEventListener('click', function(){
    abrircampos()
    botonGuardar.style.visibility = "visible"
    botonEliminar.style.visibility = "visible"
    botonCancelar.style.visibility = "visible"
})

botonEliminar.addEventListener('click', function(){
    botonGuardar.style.visibility = 'hidden'
    botonCancelar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    tapar.style.visibility = "visible"
    eliminacion.style.visibility = "visible"
})

botonRegresar.addEventListener('click', function(){
    tapar.style.visibility = "hidden"
    eliminacion.style.visibility = "hidden"
})

botonConfirmacion.addEventListener('click', function(){
    eliminacion.style.visibility = "hidden"
    pantalla_elim.style.visibility = "visible"
})

const contra_elim = document.getElementById("contraelim")
const error_elim = document.getElementById("c-err-elim")
contra_elim.addEventListener('keypress', async function(evento){
    if (evento.key =='Enter'){
        if (contra_elim.value == u.password){

            tapar.style.visibility = 'hidden'
            pantalla_elim.style.visibility = 'hidden'
            contra_elim.classList.remove("c-err-brdr")
            error_elim.style.visibility = "hidden"
            contra_elim.value = "hidden"

            if (u.idVet){
                await eliminarUsuario(u.idUser)
                await eliminarVet(u.idVet)
            }else{
                await eliminarUsuario(u.idUser)
            }

            localStorage.clear()
            window.location.href = "/Html/integrador/index.html"
        }else{
            error_elim.style.visibility = "visible"
            contra_elim.classList.add("c-err-brdr")
        }
    }
})

botonCancelar.addEventListener('click', function(){
    cerrarcampos()
    reiniciar_info()
    botonGuardar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    botonCancelar.style.visibility = "hidden"
    let HS = JSON.parse(localStorage.getItem("horariosSAVED"))
    console.log(HS)
    console.log(h)
    for (let i=0 ; i<h.length ; i++){
        try {
            document.getElementById("d"+i).remove()
        } catch (error) {
            console.error(error)
        }
    }
    for (let i=0 ; i<HS.length ; i++){
        añadirHorarios(i)
    }
})

tapar.addEventListener('click', function(){
    tapar.style.visibility = "hidden"
    eliminacion.style.visibility = "hidden"
    pantalla.style.visibility = "hidden"
    pantalla_elim.style.visibility = "hidden"
    error.style.visibility = "hidden"
    entrada.classList.remove("c-err-brdr")
    cerrarcampos()
    reiniciar_info()
    botonGuardar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    botonCancelar.style.visibility = "hidden"
})
document.onload = traerDatos()
.then(traerHorarios())
.then(añadirDatos())

async function eliminarUsuario(id) {
    try {
    const res = await fetch(`http://localhost:7000/users/${id}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" }
    });

    if (!res.ok) {
      throw new Error(`Error ${res.status}: No se pudo eliminar la cuenta`);
    }else{
        return true
    }

  } catch (e) {
    console.error("Ocurrió un error al eliminar la cuenta: ", e);
  }
}

async function eliminarVet(id) {
    try {
    const res = await fetch(`http://localhost:7000/veterinary/${id}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" }
    });

    if (!res.ok) {
      throw new Error(`Error ${res.status}: No se pudo eliminar la cuenta`);
    }else{
        return true
    }

  } catch (e) {
    console.error("Ocurrió un error al eliminar la cuenta: ", e);
  }
}

async function actualizarUsuario(data) {
    try {
        const response = await fetch(`http://localhost:7000/users/${data.idUser}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error("Error al actualizar la mascota");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Ocurrió un error al actualizar la cuenta");
    }
}

async function actualizarVet(data) {
    try {
        const response = await fetch(`http://localhost:7000/veterinary`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error("Error al actualizar la mascota");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Ocurrió un error al actualizar la cuenta");
    }
}