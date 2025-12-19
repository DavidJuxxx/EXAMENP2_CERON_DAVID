var tareas = [
    { titulo: "ESTUDIAR WEB", estado: true },
    { titulo: "JUGRA A LA PLAY", estado: false },
    { titulo: "COMER", estado: true },
    {titulo: "ESTUDIAR ESTADISTICA" , estado:true},
    {titulo:"IR A TOMAR" , estado:false},
    { titulo: "ESTUDIAR WEB", estado: true },
    { titulo: "JUGRA A LA PLAY", estado: false },
    { titulo: "COMER", estado: true },
    {titulo: "ESTUDIAR ESTADISTICA" , estado:true},
    {titulo:"IR A TOMAR" , estado:false}
];

var cuerpo_tabla = document.getElementById('cuerpo_tabla');
var btn_contar = document.getElementById('btn_contar');
var resultado_conteo = document.getElementById('resultado_conteo');

mostrarTareas();

function mostrarTareas() {
    cuerpo_tabla.innerHTML = ""; 

    tareas.forEach(function(tarea) {
        
        var tr = document.createElement('tr');

        var td_titulo = document.createElement('td');
        td_titulo.textContent = tarea.titulo;

        var td_estado = document.createElement('td');
        
        if(tarea.estado == true) {
            td_estado.textContent = "COMPLETADA";
        } else {
            td_estado.textContent = "PENDIENTE";
        }

        tr.appendChild(td_titulo);
        tr.appendChild(td_estado);

        cuerpo_tabla.appendChild(tr);
    });
}


function contarPendientes() {
    var contador = 0;
    tareas.forEach(function(si){
        if(si.estado == false){
            contador = contador + 1;
        }
    });
    return contador;
}

function contarCompletadas() {
    var contador = 0;
    tareas.forEach(function(si){
        if(si.estado == true){
            contador = contador + 1;
        }
    });
    return contador;
}


btn_contar.addEventListener('click', function() {
    
    var completadas = contarCompletadas();
    var pendientes = contarPendientes();

    resultado_conteo.textContent = "Tareas que estan completadas: " + completadas + " , Tareas que estan pendientes: " + pendientes;
});

