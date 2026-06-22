let balance = 4280500;

function formatCLP(n) {
    return "$" + n.toLocaleString("es-CL");
}

document.getElementById("dp-submit").addEventListener("click", function () {
    const raw    = document.getElementById("dp-amount").value.replace(/[$.\s]/g, "").replace(",", ".");
    const amount = parseInt(raw);
    const error  = document.getElementById("dp-error");
    const success = document.getElementById("dp-success");

    error.textContent = "";
    success.style.display = "none";

    if (!amount || amount <= 0) {
        error.textContent = "Ingresa un monto válido.";
        return;
    }

    balance += amount;
    document.getElementById("dp-balance").textContent = formatCLP(balance);
    document.getElementById("dp-success-msg").textContent =
        "Depósito exitoso de " + formatCLP(amount) + ". Tu nuevo saldo es " + formatCLP(balance) + ".";
    success.style.display = "block";
    document.getElementById("dp-amount").value = "";
});