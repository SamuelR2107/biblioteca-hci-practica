document.addEventListener("DOMContentLoaded", () => {
  initBuscar();
  initReservas();
  initDevoluciones();
});

/* =========================
   PANTALLA 1: BUSCAR
   ========================= */
function initBuscar() {
  const listaLibrosEl = document.getElementById("lista-libros");
  const detalleLibroEl = document.getElementById("detalle-libro");
  const formBuscar = document.getElementById("form-buscar");
  const campoBusqueda = document.getElementById("campo-busqueda");
  const estadoBusqueda = document.getElementById("estado-busqueda");

  const btnSugerir = document.getElementById("btn-sugerir");
  const panelSugerencia = document.getElementById("panel-sugerencia");
  const sugerenciaTitulo = document.getElementById("sugerencia-titulo");
  const sugerenciaMotivo = document.getElementById("sugerencia-motivo");
  const btnVerSugerencia = document.getElementById("btn-ver-sugerencia");
  const btnDescartarSugerencia = document.getElementById("btn-descartar-sugerencia");

  if (!listaLibrosEl || !detalleLibroEl) return;

  const libros = [
    {
      id: "lib-1",
      titulo: "No me hagas pensar",
      autor: "Steve Krug",
      anio: 2014,
      sede: "Sede Central",
      estado: "Disponible",
      tema: "usabilidad web diseño",
      resumen: "Guía práctica sobre usabilidad web, jerarquía visual y pruebas con usuarios.",
      motivoIA: "Recomendado porque está disponible hoy en Sede Central y coincide con consultas frecuentes sobre usabilidad."
    },
    {
      id: "lib-2",
      titulo: "El diseño de las cosas cotidianas",
      autor: "Don Norman",
      anio: 2013,
      sede: "Sede Norte",
      estado: "Disponible",
      tema: "diseño interacción hci",
      resumen: "Explora cómo la visibilidad, la correspondencia y el feedback hacen comprensibles los objetos e interfaces.",
      motivoIA: "Recomendado por su enfoque directo en visibilidad, correspondencia y prevención de errores."
    },
    {
      id: "lib-3",
      titulo: "Accesibilidad web en la práctica",
      autor: "Laura Gómez",
      anio: 2022,
      sede: "Sede Central",
      estado: "Prestado",
      tema: "accesibilidad inclusivo teclado",
      resumen: "Manual aplicado para diseñar interfaces navegables con teclado, etiquetas claras y contraste adecuado.",
      motivoIA: "Recomendado como referencia práctica sobre foco de teclado y diseño inclusivo."
    },
    {
      id: "lib-4",
      titulo: "Arquitectura de información para la web",
      autor: "Louis Rosenfeld y Peter Morville",
      anio: 2015,
      sede: "Sede Sur",
      estado: "Disponible",
      tema: "arquitectura información navegación",
      resumen: "Estrategias para organizar contenidos, rotular menús y facilitar la búsqueda en sistemas digitales.",
      motivoIA: "Recomendado porque está disponible en Sede Sur y aborda navegación enfocada y rotulado claro."
    }
  ];

  let librosFiltrados = [...libros];
  let libroSeleccionadoId = libros[0].id;
  let indiceSugerencia = 0;
  let libroSugeridoActual = null;

  function renderLista() {
    listaLibrosEl.innerHTML = "";

    if (librosFiltrados.length === 0) {
      const vacio = document.createElement("li");
      vacio.textContent = "No se encontraron libros con ese criterio.";
      listaLibrosEl.appendChild(vacio);
      detalleLibroEl.innerHTML = "<p>Selecciona o busca otro título para ver su detalle.</p>";
      return;
    }

    librosFiltrados.forEach((libro) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "book-item-btn";
      btn.setAttribute("aria-pressed", String(libro.id === libroSeleccionadoId));

      btn.innerHTML = `
        <span class="book-title">${libro.titulo}</span>
        <span class="book-meta">${libro.autor} · ${libro.sede}</span>
        <span class="badge">Estado: ${libro.estado}</span>
      `;

      btn.addEventListener("click", () => {
        libroSeleccionadoId = libro.id;
        renderLista();
        renderDetalle(libro);
      });

      li.appendChild(btn);
      listaLibrosEl.appendChild(li);
    });
  }

  function renderDetalle(libro) {
    if (!libro) return;

    detalleLibroEl.innerHTML = `
      <h3>${libro.titulo}</h3>
      <p class="detail-meta">${libro.autor} (${libro.anio})</p>
      <p><span class="badge">Estado: ${libro.estado}</span></p>
      <p>${libro.resumen}</p>
      <ul class="detail-list">
        <li><strong>Sede:</strong> ${libro.sede}</li>
        <li><strong>Código de catálogo:</strong> ${libro.id.toUpperCase()}</li>
      </ul>
      <details class="detail-disclosure">
        <summary>Ver requisitos de préstamo</summary>
        <p>Presenta tu carné vigente en la sede indicada. El plazo estándar de préstamo es de 14 días calendario.</p>
      </details>
    `;
  }

  formBuscar.addEventListener("submit", (event) => {
    event.preventDefault();
    const consulta = campoBusqueda.value.trim().toLowerCase();

    if (!consulta) {
      librosFiltrados = [...libros];
      estadoBusqueda.textContent = `Mostrando todos los libros (${librosFiltrados.length}).`;
    } else {
      librosFiltrados = libros.filter((libro) =>
        `${libro.titulo} ${libro.autor} ${libro.tema} ${libro.sede}`
          .toLowerCase()
          .includes(consulta)
      );
      estadoBusqueda.textContent = `Resultados para «${campoBusqueda.value.trim()}»: ${librosFiltrados.length}.`;
    }

    if (librosFiltrados.length > 0) {
      libroSeleccionadoId = librosFiltrados[0].id;
      renderLista();
      renderDetalle(librosFiltrados[0]);
    } else {
      renderLista();
    }
  });

  btnSugerir.addEventListener("click", () => {
    const consulta = campoBusqueda.value.trim().toLowerCase();
    const candidatos = librosFiltrados.length > 0 ? librosFiltrados : libros;
    libroSugeridoActual = candidatos[indiceSugerencia % candidatos.length];
    indiceSugerencia += 1;

    sugerenciaTitulo.textContent = `${libroSugeridoActual.titulo} — ${libroSugeridoActual.autor}`;
    sugerenciaMotivo.textContent = consulta
      ? `Motivo: coincide con tu búsqueda «${campoBusqueda.value.trim()}». ${libroSugeridoActual.motivoIA}`
      : `Motivo: ${libroSugeridoActual.motivoIA}`;

    panelSugerencia.hidden = false;
    estadoBusqueda.textContent = "Sugerencia de libro generada mediante simulación de IA.";
    btnVerSugerencia.focus();
  });

  btnVerSugerencia.addEventListener("click", () => {
    if (!libroSugeridoActual) return;
    if (!librosFiltrados.some((l) => l.id === libroSugeridoActual.id)) {
      librosFiltrados = [...libros];
    }
    libroSeleccionadoId = libroSugeridoActual.id;
    renderLista();
    renderDetalle(libroSugeridoActual);
    estadoBusqueda.textContent = `Mostrando el detalle de «${libroSugeridoActual.titulo}».`;
  });

  btnDescartarSugerencia.addEventListener("click", () => {
    panelSugerencia.hidden = true;
    libroSugeridoActual = null;
    estadoBusqueda.textContent = "Sugerencia descartada. Puedes seguir explorando o pedir otra sugerencia.";
    btnSugerir.focus();
  });

  renderLista();
  renderDetalle(libros[0]);
}

/* =========================
   PANTALLA 2: RESERVAS
   ========================= */
function initReservas() {
  const listaReservasEl = document.getElementById("lista-reservas");
  const estadoReservasEl = document.getElementById("estado-reservas");

  if (!listaReservasEl) return;

  const reservas = [
    {
      id: "res-1",
      titulo: "No me hagas pensar",
      fecha: "12 de diciembre de 2026",
      sede: "Sede Central",
      estado: "Confirmada",
      confirmando: false,
      mensaje: ""
    },
    {
      id: "res-2",
      titulo: "El diseño de las cosas cotidianas",
      fecha: "16 de diciembre de 2026",
      sede: "Sede Norte",
      estado: "Confirmada",
      confirmando: false,
      mensaje: ""
    },
    {
      id: "res-3",
      titulo: "Arquitectura de información para la web",
      fecha: "19 de diciembre de 2026",
      sede: "Sede Sur",
      estado: "Confirmada",
      confirmando: false,
      mensaje: ""
    }
  ];

  function renderReservas(focusSelector) {
    listaReservasEl.innerHTML = "";

    reservas.forEach((reserva) => {
      const li = document.createElement("li");
      li.className = "item-card";

      const badgeClass = reserva.estado === "Cancelada" ? "badge badge-cancelled" : "badge";

      li.innerHTML = `
        <div class="item-info">
          <h3 class="item-title">${reserva.titulo}</h3>
          <p class="item-meta"><strong>Fecha:</strong> ${reserva.fecha}</p>
          <p class="item-meta"><strong>Sede:</strong> ${reserva.sede}</p>
          <span class="${badgeClass}">Estado: ${reserva.estado}</span>
        </div>
        <div class="item-actions">
          ${
            reserva.estado === "Confirmada"
              ? `<button type="button" class="btn-primary" data-accion="pedir-cancelacion" data-id="${reserva.id}">Cancelar</button>`
              : `<button type="button" class="btn-secondary" disabled>Cancelada</button>`
          }
        </div>
      `;

      if (reserva.confirmando && reserva.estado === "Confirmada") {
        const confirmBox = document.createElement("div");
        confirmBox.className = "confirm-box";
        confirmBox.setAttribute("role", "region");
        confirmBox.setAttribute("aria-label", `Confirmar cancelación de ${reserva.titulo}`);
        confirmBox.innerHTML = `
          <p>¿Seguro que deseas cancelar la reserva de «${reserva.titulo}» (${reserva.fecha}, ${reserva.sede})?</p>
          <div class="item-actions">
            <button type="button" class="btn-primary" data-accion="confirmar-cancelacion" data-id="${reserva.id}">Confirmar cancelación</button>
            <button type="button" class="btn-secondary" data-accion="mantener-reserva" data-id="${reserva.id}">Mantener reserva</button>
          </div>
        `;
        li.appendChild(confirmBox);
      }

      if (reserva.mensaje) {
        const feedback = document.createElement("p");
        feedback.className = "item-feedback";
        feedback.textContent = reserva.mensaje;
        li.appendChild(feedback);
      }

      listaReservasEl.appendChild(li);
    });

    if (focusSelector) {
      const target = listaReservasEl.querySelector(focusSelector);
      if (target) target.focus();
    }
  }

  listaReservasEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-accion]");
    if (!btn) return;

    const { accion, id } = btn.dataset;
    const reserva = reservas.find((r) => r.id === id);
    if (!reserva) return;

    if (accion === "pedir-cancelacion") {
      reserva.confirmando = true;
      reserva.mensaje = "";
      renderReservas(`button[data-accion="confirmar-cancelacion"][data-id="${id}"]`);
    }

    if (accion === "mantener-reserva") {
      reserva.confirmando = false;
      reserva.mensaje = "La reserva se mantiene activa.";
      estadoReservasEl.textContent = `Se mantuvo la reserva de «${reserva.titulo}».`;
      renderReservas(`button[data-accion="pedir-cancelacion"][data-id="${id}"]`);
    }

    if (accion === "confirmar-cancelacion") {
      reserva.confirmando = false;
      reserva.estado = "Cancelada";
      reserva.mensaje = "Reserva cancelada correctamente.";
      estadoReservasEl.textContent = `Reserva de «${reserva.titulo}» cancelada.`;
      renderReservas();
    }
  });

  renderReservas();
}

/* =========================
   PANTALLA 3: DEVOLUCIONES
   ========================= */
function initDevoluciones() {
  const listaPrestamosEl = document.getElementById("lista-prestamos");
  const estadoDevolucionesEl = document.getElementById("estado-devoluciones");

  if (!listaPrestamosEl) return;

  const prestamos = [
    {
      id: "pre-1",
      titulo: "Accesibilidad web en la práctica",
      sede: "Sede Central",
      fechaISO: "2026-12-14",
      renovado: false,
      mensaje: ""
    },
    {
      id: "pre-2",
      titulo: "No me hagas pensar",
      sede: "Sede Norte",
      fechaISO: "2026-12-18",
      renovado: false,
      mensaje: ""
    },
    {
      id: "pre-3",
      titulo: "El diseño de las cosas cotidianas",
      sede: "Sede Sur",
      fechaISO: "2026-12-21",
      renovado: false,
      mensaje: ""
    }
  ];

  function formatearFecha(fechaISO) {
    const [anio, mes, dia] = fechaISO.split("-").map(Number);
    const fecha = new Date(anio, mes - 1, dia);
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(fecha);
  }

  function sumarDias(fechaISO, dias) {
    const [anio, mes, dia] = fechaISO.split("-").map(Number);
    const fecha = new Date(anio, mes - 1, dia);
    fecha.setDate(fecha.getDate() + dias);
    const nuevoAnio = fecha.getFullYear();
    const nuevoMes = String(fecha.getMonth() + 1).padStart(2, "0");
    const nuevoDia = String(fecha.getDate()).padStart(2, "0");
    return `${nuevoAnio}-${nuevoMes}-${nuevoDia}`;
  }

  function renderPrestamos() {
    listaPrestamosEl.innerHTML = "";

    prestamos.forEach((prestamo) => {
      const li = document.createElement("li");
      li.className = "item-card";

      const estadoTexto = prestamo.renovado ? "Renovado" : "En préstamo";
      const fechaLegible = formatearFecha(prestamo.fechaISO);

      li.innerHTML = `
        <div class="item-info">
          <h3 class="item-title">${prestamo.titulo}</h3>
          <p class="item-meta"><strong>Sede:</strong> ${prestamo.sede}</p>
          <p class="item-meta"><strong>Fecha de devolución:</strong> ${fechaLegible}</p>
          <span class="badge">Estado: ${estadoTexto}</span>
        </div>
        <div class="item-actions">
          ${
            prestamo.renovado
              ? `<button type="button" class="btn-secondary" disabled>Renovado</button>`
              : `<button type="button" class="btn-primary" data-accion="renovar" data-id="${prestamo.id}">Renovar</button>`
          }
        </div>
      `;

      if (prestamo.mensaje) {
        const feedback = document.createElement("p");
        feedback.className = "item-feedback";
        feedback.textContent = prestamo.mensaje;
        li.appendChild(feedback);
      }

      listaPrestamosEl.appendChild(li);
    });
  }

  listaPrestamosEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-accion='renovar']");
    if (!btn) return;

    const prestamo = prestamos.find((p) => p.id === btn.dataset.id);
    if (!prestamo || prestamo.renovado) return;

    prestamo.fechaISO = sumarDias(prestamo.fechaISO, 14);
    prestamo.renovado = true;
    const nuevaFecha = formatearFecha(prestamo.fechaISO);
    prestamo.mensaje = `Préstamo renovado. Nueva fecha de devolución: ${nuevaFecha}.`;
    estadoDevolucionesEl.textContent = `«${prestamo.titulo}» renovado hasta el ${nuevaFecha}.`;

    renderPrestamos();
  });

  renderPrestamos();
}

