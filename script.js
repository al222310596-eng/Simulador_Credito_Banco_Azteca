document.getElementById("btn-calcular")
.addEventListener("click", generar);

function generar(){

    const datos = {
        cliente: document.getElementById("cliente").value,
        monto: document.getElementById("monto").value,
        comision: document.getElementById("comision").value,
        plazo: document.getElementById("plazo").value,
        tasa: document.getElementById("tasa").value
    };

    localStorage.setItem("credito_azteca", JSON.stringify(datos));

    window.location.href = "cotizacion.html";
}
