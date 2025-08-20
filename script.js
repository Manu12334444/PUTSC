// Datos iniciales
const materias = [
  { nombre: "Aplicaciones WEB Progresivas", profesor: "Sem Tomas Hernández Martínez", parciales: [8.0, null, null] },
  { nombre: "Desarrollo Móvil Integral", profesor: "Juan Pablo Vega Ramírez", parciales: [8.0, null, null] },
  { nombre: "Gestión del Proceso de Desarrollo de Software", profesor: "José Francisco Esparza Arevalo", parciales: [8.0, null, null] },
  { nombre: "Inglés IX", profesor: "Edgar Giovanni Pintor Jiménez", parciales: [8.0, null, null] },
  { nombre: "Integrador", profesor: "José Manuel Chávez García", parciales: [9.0, null, null] },
  { nombre: "Negociación Empresarial", profesor: "Lorena Guadalupe Moreno Saavedra", parciales: [9.0, null, null] },
  { nombre: "Optativa: Creación de Videojuegos", profesor: "Consuelo Elizabeth de León González", parciales: [9.0, null, null] },
];

// Función para mostrar tabla
function renderTabla() {
  const tabla = document.getElementById("tabla-materias");
  tabla.innerHTML = "";

  materias.forEach((mat, i) => {
    const final = mat.parciales.filter(n => n !== null).length > 0 
      ? (mat.parciales.reduce((a, b) => a + (b || 0), 0) / mat.parciales.filter(n => n !== null).length).toFixed(1) 
      : "-";

    const row = `
      <tr>
        <td data-label="Materia">${mat.nombre}</td>
        <td data-label="Profesor">${mat.profesor}</td>
        <td data-label="Parcial 1">${mat.parciales[0] ?? "-"}</td>
        <td data-label="Parcial 2">${mat.parciales[1] ?? "-"}</td>
        <td data-label="Parcial 3">${mat.parciales[2] ?? "-"}</td>
        <td data-label="Final">${final}</td>
        <td><button onclick="editar(${i})">✏️</button></td>
      </tr>
    `;
    tabla.innerHTML += row;
  });

  // Rellenar select de materias
  const selectMaterias = document.getElementById("materia");
  selectMaterias.innerHTML = "";
  materias.forEach((mat, i) => {
    selectMaterias.innerHTML += `<option value="${i}">${mat.nombre}</option>`;
  });
}

// Guardar nueva calificación
document.getElementById("form-calificacion").addEventListener("submit", (e) => {
  e.preventDefault();
  const materiaIndex = document.getElementById("materia").value;
  const parcial = document.getElementById("parcial").value;
  const nota = parseFloat(document.getElementById("nota").value);

  materias[materiaIndex].parciales[parcial - 1] = nota;
  renderTabla();
  e.target.reset();
});

// Botón editar (rellena el formulario con datos)
function editar(i) {
  document.getElementById("materia").value = i;
}

renderTabla();
