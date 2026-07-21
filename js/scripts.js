$(document).ready(function () {
  /* 1. Efecto Fade: aparición suave del contenido principal */
  $("main").hide().fadeIn(700);

  /* 2. Efecto Slide: mostrar y ocultar información adicional */
  $(".btn-desplegar").click(function () {
    var destino = $(this).data("destino");
    $(destino).slideToggle(400);
  });

  /* 3. Efecto Scroll: regresar al inicio de la página */
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".boton-arriba").fadeIn();
    } else {
      $(".boton-arriba").fadeOut();
    }
  });

  $(".boton-arriba").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* Activación de los tooltips de Bootstrap */
  var tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltips.forEach(function (elemento) {
    new bootstrap.Tooltip(elemento);
  });

  /* Modal reutilizable para los servicios */
  $(".btn-servicio").click(function () {
    $("#modalServicioTitulo").text($(this).data("titulo"));
    $("#modalServicioTexto").text($(this).data("texto"));
    $("#modalServicioImagen").attr("src", $(this).data("imagen"));
    $("#modalServicioImagen").attr("alt", $(this).data("alt"));
  });

  /* Formulario demostrativo con validación HTML5 y spinner */
  var formulario = document.getElementById("formContacto");

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      if (!formulario.checkValidity()) {
        formulario.classList.add("was-validated");
        return;
      }

      var boton = $("#btnEnviar");
      boton.prop("disabled", true);
      boton.find(".spinner-border").removeClass("d-none");

      setTimeout(function () {
        boton.prop("disabled", false);
        boton.find(".spinner-border").addClass("d-none");
        $("#alertaFormulario").hide().removeClass("d-none").fadeIn(500);
        formulario.reset();
        formulario.classList.remove("was-validated");
      }, 800);
    });
  }
});
