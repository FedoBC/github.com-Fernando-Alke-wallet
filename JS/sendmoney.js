const contacts = [
    { nombre: "Valentina", apellido: "Rojas",    cuenta: "4521-0012-3387" },
    { nombre: "Sebastián", apellido: "Fuentes",  cuenta: "4521-0098-2241" },
    { nombre: "Camila",    apellido: "Herrera",   cuenta: "4521-0045-9901" },
    { nombre: "Matías",    apellido: "Contreras", cuenta: "4521-0076-1154" },
    { nombre: "Isidora",   apellido: "Vargas",    cuenta: "4521-0033-6678" },
    { nombre: "Felipe",    apellido: "Morales",   cuenta: "4521-0021-4432" },
    { nombre: "Daniela",   apellido: "Soto",      cuenta: "4521-0087-7723" },
    { nombre: "Nicolás",   apellido: "Pizarro",   cuenta: "4521-0054-3390" },
    { nombre: "Javiera",   apellido: "Espinoza",  cuenta: "4521-0011-8865" },
    { nombre: "Tomás",     apellido: "Castillo",  cuenta: "4521-0063-5547" }
];

let balance = 4280500;

function formatCLP(n) {
    return "$" + n.toLocaleString("es-CL");
}

$(document).ready(function () {

    $.each(contacts, function (i, c) {
        $("#sm-contact").append(
            $("<option>").val(i).text(c.nombre + " " + c.apellido + " — " + c.cuenta)
        );
    });

    $("#sm-submit").click(function () {
        const idx    = $("#sm-contact").val();
        const raw    = $("#sm-amount").val().replace(/[$.\s]/g, "").replace(",", ".");
        const amount = parseInt(raw);

        $("#sm-error").text("");
        $("#sm-success").hide();

        if (idx === "") {
            $("#sm-error").text("Selecciona un destinatario.");
            return;
        }
        if (!amount || amount <= 0) {
            $("#sm-error").text("Ingresa un monto válido.");
            return;
        }
        if (amount > balance) {
            $("#sm-error").text("Saldo insuficiente. Tu saldo disponible es " + formatCLP(balance) + ".");
            return;
        }

        balance -= amount;
        $("#sm-balance").text(formatCLP(balance));

        const c = contacts[idx];
        $("#sm-success-msg").text(
            "Transferencia exitosa de " + formatCLP(amount) + " a " + c.nombre + " " + c.apellido + "."
        );
        $("#sm-success").show();
        $("#sm-amount").val("");
        $("#sm-contact").val("");
    });

});