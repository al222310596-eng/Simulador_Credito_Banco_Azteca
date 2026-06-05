document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // BOTÓN INDEX
    // =========================
    const btn = document.getElementById("btn-calcular");

    if (btn) {
        btn.addEventListener("click", () => {

            const datos = {
                cliente: document.getElementById("cliente").value,
                monto: document.getElementById("monto").value,
                comision: document.getElementById("comision").value,
                plazo: document.getElementById("plazo").value,
                tasa: document.getElementById("tasa").value
            };

            localStorage.setItem("credito", JSON.stringify(datos));

            window.location.href = "cotizacion.html";
        });
    }

    // =========================
    // COTIZACION PAGE
    // =========================
    const tabla = document.getElementById("tabla");

    if (!tabla) return; // si no está en cotización, no hace nada

    const datos = JSON.parse(localStorage.getItem("credito"));

    if (!datos) {
        alert("No hay datos de cotización");
        return;
    }

    const IVA = 0.16;

    const monto = parseFloat(datos.monto);
    const comision = monto * (parseFloat(datos.comision) / 100);
    const ivaComision = comision * IVA;

    const total = monto + comision + ivaComision;

    const plazo = parseInt(datos.plazo);
    const tasa = (parseFloat(datos.tasa) / 100) / 12;

    const capital = total / plazo;

    let saldo = total;
    let totalPagado = 0;

    for (let i = 1; i <= plazo; i++) {

        let interes = saldo * tasa;
        let iva = interes * IVA;
        let pago = capital + interes + iva;
        let saldoFinal = saldo - capital;

        totalPagado += pago;

        tabla.innerHTML += `
        <tr>
            <td>${i}</td>
            <td>$${saldo.toFixed(2)}</td>
            <td>$${capital.toFixed(2)}</td>
            <td>$${interes.toFixed(2)}</td>
            <td>$${iva.toFixed(2)}</td>
            <td>$${pago.toFixed(2)}</td>
            <td>$${saldoFinal.toFixed(2)}</td>
        </tr>
        `;

        saldo = saldoFinal;
    }

    document.getElementById("resumen").innerHTML = `
        <h2>Resumen del Crédito</h2>
        <p><b>Cliente:</b> ${datos.cliente}</p>
        <p><b>Monto:</b> $${monto.toFixed(2)}</p>
        <p><b>Total:</b> $${total.toFixed(2)}</p>
        <p><b>Total pagado:</b> $${totalPagado.toFixed(2)}</p>
    `;
});