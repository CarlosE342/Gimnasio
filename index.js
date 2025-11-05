const fechaHoy = new Date();
const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' }
document.getElementById('fecha').textContent = fechaHoy.toLocaleDateString('es-Es', opciones)


let clases = JSON.parse(localStorage.getItem('clases')) || []

function guardarClases() {
  localStorage.setItem('clases', JSON.stringify(clases))
}

function mostrarClases() {
  const lista = document.getElementById('listaClases')
  if (!lista) return
  lista.innerHTML = '';
  clases.forEach((clase, index) => {
    const div = document.createElement('div')
    div.className = 'card';
    div.innerHTML = `
    <span>${clase.nombre} — Instructor: ${clase.instructor} — Estado: ${clase.estado}</span>
    <div class="actions">
      <button onClick="editarClase(${index})"><i class="fa-solid fa-pencil"></i></button>
      <button onClick="eliminarClase(${index})"><i class="fa-solid fa-x"></i></button>
      <button onClick="cambiarEstado(${index})"><i class="fa-solid fa-rotate"></i></button>
    </div>
    `
    lista.appendChild(div);
  });
}

function agregarClase() {
  const nombre = document.getElementById('nombreClase').value.trim()
  const instructor = document.getElementById('instructorClase').value.trim()

  if (nombre && instructor) {
    clases.push({ nombre, instructor, estado: 'programada' })
    guardarClases();
    mostrarClases();
    document.getElementById('nombreClase').value = ''
    document.getElementById('instructorClase').value = ''
  } else {
    alert('Por favor ingresa nombre de la clase y el instructor.');
  }
}

function editarClase(index) {
  const clase = clases[index]
  const nuevoNombre = prompt('Nuevo nombre de la clase', clase.nombre)
  const nuevoInstructor = prompt('Nuevo instructor:', clase.instructor)
  if (nuevoNombre && nuevoInstructor) {
    clases[index].nombre = nuevoNombre;
    clases[index].instructor = nuevoInstructor;
    guardarClases()
    mostrarClases()
  }
}

function eliminarClase(index) {
  if (confirm('¿Desea eliminar la clase?')) {
    clases.splice(index, 1)
    guardarClases();
    mostrarClases();
  }
}

function cambiarEstado(index) {
  const estados = ['programada', 'en curso', 'finalizada', 'cancelada']
  let estadoActual = clases[index].estado
  let nuevoEstado = estados[(estados.indexOf(estadoActual) + 1) % estados.length]
  clases[index].estado = nuevoEstado
  guardarClases()
  mostrarClases()
}


const btnAgregar = document.getElementById('agregarClase')
if (btnAgregar) btnAgregar.addEventListener('click', agregarClase)

mostrarClases()
