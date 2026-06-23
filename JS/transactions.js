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

const transactions = [
    { contactIndex: 0, fecha: "2026-06-20", monto: -50000  },
    { contactIndex: 3, fecha: "2026-06-18", monto: 120000  },
    { contactIndex: 1, fecha: "2026-06-15", monto: -35000  },
    { contactIndex: 7, fecha: "2026-06-12", monto: -80000  },
    { contactIndex: 5, fecha: "2026-06-10", monto: 200000  },
    { contactIndex: 2, fecha: "2026-06-08", monto: -15000  },
    { contactIndex: 9, fecha: "2026-06-05", monto: -60000  },
    { contactIndex: 4, fecha: "2026-06-02", monto: 95000   },
    { contactIndex: 6, fecha: "2026-05-30", monto: -42000  },
    { contactIndex: 8, fecha: "2026-05-28", monto: 180000  }
];

function formatMonto(monto) {
    const abs = Math.abs(monto).toLocaleString("es-CL");
    return monto >= 0
        ? '<span class="tx-amount-in">+$' + abs + "</span>"
        : '<span class="tx-amount-out">-$' + abs + "</span>";
}

function formatFecha(fechaStr) {
    const [y, m, d] = fechaStr.split("-");
    return d + "/" + m + "/" + y;
}

function renderContact(c) {
    return $(
        '<li class="contact-item">' +
            '<div class="contact-avatar">' + c.nombre.charAt(0) + '</div>' +
            '<div class="contact-info">' +
                '<span class="contact-name">' + c.nombre + " " + c.apellido + "</span>" +
                '<span class="contact-account">' + c.cuenta + "</span>" +
            "</div>" +
        "</li>"
    );
}

$(document).ready(function () {

    $.each(transactions, function (i, tx) {
        const c = contacts[tx.contactIndex];
        const row = $("<tr>").addClass("tx-row").append(
            $("<td>").text(c.nombre + " " + c.apellido),
            $("<td>").text(formatFecha(tx.fecha)),
            $("<td>").addClass("text-end").html(formatMonto(tx.monto))
        );
        $("#tx-tbody").append(row);
    });

    $.each(contacts, function (i, c) {
        $("#contact-list").append(renderContact(c));
    });

    $("#cf-toggle").click(function () {
        const form = $("#contact-form");
        form.is(":visible") ? form.slideUp(200) : form.slideDown(200);
    });

    $("#cf-submit").click(function () {
        const nombre   = $("#cf-nombre").val().trim();
        const apellido = $("#cf-apellido").val().trim();
        const cuenta   = $("#cf-cuenta").val().trim();

        $("#cf-error").text("");

        if (!nombre || !apellido || !cuenta) {
            $("#cf-error").text("Completa todos los campos.");
            return;
        }
        if (contacts.length >= 15) {
            $("#cf-error").text("Límite de 15 contactos alcanzado.");
            return;
        }

        const nuevo = { nombre, apellido, cuenta };
        contacts.push(nuevo);
        $("#contact-list").append(renderContact(nuevo));

        $("#cf-nombre").val("");
        $("#cf-apellido").val("");
        $("#cf-cuenta").val("");
        $("#contact-form").slideUp(200);
    });

});
