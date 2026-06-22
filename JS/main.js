

// Abrir sidebar al hacer click en el ícono 
$(".nav-icon").click(function(e) {
    e.stopPropagation(); 
    $("#nav-sidebar").fadeIn(300);
});


$(document).click(function(e) {
    if (!$(e.target).closest("#nav-sidebar, .nav-icon").length) {
        $("#nav-sidebar").fadeOut(300);
    }
});


$("#nav-sidebar li:first-child").click(function() {
    $("#nav-sidebar").fadeOut(300);
});


$('#toggle-in').click(function() {
    $(this).toggleClass('rotated');
    $('#sidebar').toggleClass('close');
});

//ANIMACIÓN 
function animateCounter($el) {
    const target = parseInt($el.data("value"));
    let current = 0;
    const steps = 40;
    const increment = target / steps;
    const interval = 800 / steps;

    const timer = setInterval(function () {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        $el.text("$" + Math.round(current).toLocaleString("es-CL"));
    }, interval);
}

$(document).ready(function () {
    $(".metric-value[data-value]").each(function () {
        animateCounter($(this));
    });
});


