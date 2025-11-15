$(document).ready(function () {

    if (localStorage.getItem("modo") === "oscuro") {
        $("body").addClass("oscuro");
    }

    $(".modo").click(function () {

        $("body").toggleClass("oscuro");

        if ($("body").hasClass("oscuro")) {
            localStorage.setItem("modo", "oscuro");
        } else {
            localStorage.setItem("modo", "claro");
        }
    });
});

$(document).ready(function () {

    $("#cajaform").submit(function (e) {
        e.preventDefault();

        let ok = true;

        $(".error").text("");

        if ($("input[name='fname']").val().trim() === "") {
            $("input[name='fname']").next(".error").text("Ingrese su nombre.");
            ok = false;
        }

        // Edad
        if ($("input[name='edad']").val().trim() === "") {
            $("input[name='edad']").next(".error").text("Ingrese su edad.");
            ok = false;
        }

        // Email
        let email = $("input[name='email']").val().trim();
        if (email === "") {
            $("input[name='email']").next(".error").text("Ingrese su email.");
            ok = false;
        } else if (!email.includes("@")) {
            $("input[name='email']").next(".error").text("Email inválido.");
            ok = false;
        }

        // Comentario
        if ($("textarea[name='comentario']").val().trim() === "") {
            $("textarea[name='comentario']").next(".error").text("Ingrese un comentario.");
            ok = false;
        }

        // Si todo correcto → mensaje de éxito
        if (ok) {
            alert("¡Mensaje enviado exitosamente!");
            this.reset();
        }
    });

});