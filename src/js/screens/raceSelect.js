window.Game = window.Game || {};
window.Game.Screens = window.Game.Screens || {};

window.Game.Screens.seleccionRaza = {
  seleccionada: null,

  render(contenedor, params = {}) {
    this.seleccionada = window.Game.State.perfil.razaSeleccionada || null;
    this.ultimaVoz = null;

    const tarjetas = window.Game.RACE_ORDER.map((id, i) => {
      const r = window.Game.RACES[id];
      const progreso = window.Game.State.progresoDe(id);
      const disponible = window.Game.State.calabozoDisponible(id);
      const completo = window.Game.State.calabozoCompleto(id);
      const req = window.Game.State.requisitoDe(id);
      const cal = window.Game.calabozoDe(id);
      const total = cal ? cal.etapas.length : 0;

      const estado = !disponible
        ? `🔒 Termina ${req.calabozo || req.nombre}`
        : completo
          ? `✓ Completado`
          : progreso > 0
            ? `Etapa ${progreso} de ${total}`
            : 'Sin comenzar';

      // El líder de la estirpe (el primero con quien empieza su calabozo),
      // de pie sobre el tapete de su tierra. Cerrada, se ve en silueta.
      const lider = cal && cal.personajesIniciales
        .map((pid) => window.Game.CHARACTERS_BY_ID[pid])
        .find((c) => c && c.imagenFlotante);

      return `
        <button class="raza-tarjeta ${disponible ? '' : 'bloqueada'}
                      ${completo ? 'completada' : ''}"
                data-raza="${id}" data-disponible="${disponible ? '1' : '0'}"
                style="--raza-primario:${r.colorPrimario};--raza-secundario:${r.colorSecundario}">
          <span class="rt-tapete" style="background-image:url('assets/tapetes/${id}.webp')"></span>
          ${lider ? `<img class="rt-lider" src="${lider.imagenFlotante}" alt="" draggable="false">` : ''}
          <span class="raza-orden">${i + 1}</span>
          ${disponible ? '' : '<span class="rt-candado" aria-hidden="true">🔒</span>'}
          <span class="rt-texto">
            <span class="raza-sigil">${window.Game.emblema(r)}</span>
            <span class="raza-nombre">${r.nombre}</span>
            <span class="raza-lema">${r.lema}</span>
            <span class="raza-progreso">${estado}</span>
          </span>
          ${
            // La gema del Eternal caído. Se marca en la tarjeta porque es donde
            // se ve la campaña entera de un vistazo.
            window.Game.State.tieneGema(id)
              ? `<span class="raza-gema" title="${
                  window.Game.gemaDe(id).nombre
                }">${window.Game.gemaImg(window.Game.gemaDe(id), 30)}</span>`
              : ''
          }
        </button>
      `;
    }).join('');

    contenedor.innerHTML = `
      <div class="fondo-estirpe" id="fondo-estirpe" aria-hidden="true"></div>
      <div class="pantalla">
        <header class="pantalla-cabecera">
          <button class="btn-volver" id="btn-volver" aria-label="Volver"><svg class="volver-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg><span class="volver-txt">Volver</span></button>
          <h2 class="pantalla-titulo">Elige tu estirpe</h2>
          <p class="pantalla-sub">
            La campaña es lineal: cada estirpe se abre al terminar la
            anterior. Los 6 mercenarios pueden acompañar a cualquiera.
          </p>
        </header>

        <div class="raza-rejilla">${tarjetas}</div>

        <!-- Abajo, tres cajas de lo que se gana; la ficha de la estirpe es
             una ventana aparte (Oscar), así aquí cabe todo sin desplazar. -->
        <div class="raza-bajo">
          ${this.bloqueGemas()}
          ${this.cajaHistorias()}
          ${this.cajaCronica()}
        </div>

        ${this.bloqueRecompensaFinal()}

        <footer class="pantalla-pie">
          <button class="btn-secundario" id="btn-ficha" type="button" disabled>
            Ficha de la estirpe
          </button>
          <button class="btn-primario" id="btn-confirmar" disabled>
            Comenzar historia
          </button>
        </footer>
      </div>
    `;

    contenedor.querySelectorAll('.raza-tarjeta').forEach((el) => {
      el.addEventListener('click', () => {
        // Una estirpe cerrada se puede mirar, pero no elegir.
        this.seleccionar(contenedor, el.dataset.raza, el.dataset.disponible === '1');
        // Su protagonista dice su frase (si es una estirpe que ya puedes jugar
        // y no la acaba de decir: volver a pulsar la misma no la repite).
        if (el.dataset.disponible === '1' && this.ultimaVoz !== el.dataset.raza) {
          this.ultimaVoz = el.dataset.raza;
          window.Game.VocesPersonajes?.estirpe(el.dataset.raza);
        }
      });
    });

    contenedor.querySelector('#btn-volver').addEventListener('click', () => {
      window.Game.Router.ir('mainMenu');
    });

    // La ventana de la recompensa: la primera vez sale sola; después se
    // vuelve a abrir siempre con «Ver cartas» (Oscar).
    this.conectarRecompensa(contenedor.querySelector('#recompensa-final'));
    contenedor.querySelector('#btn-ver-cartas')?.addEventListener('click', () => this.abrirCartas(contenedor));
    contenedor.querySelector('#btn-historias')?.addEventListener('click', () => this.abrirHistorias(contenedor));
    contenedor.querySelector('#btn-cronica')?.addEventListener('click', () => this.abrirCronica(contenedor));
    contenedor.querySelector('#btn-ficha').addEventListener('click', () => this.abrirFicha(contenedor));

    this.conectarHistoriaFinal(contenedor, params);

    contenedor.querySelector('#btn-confirmar').addEventListener('click', () => {
      if (!this.seleccionada) return;
      window.Game.State.perfil.razaSeleccionada = this.seleccionada;
      window.Game.State.sesion.raza = this.seleccionada;
      window.Game.State.guardar();
      // Entrar a un calabozo pasa por su pantalla de carga: precarga el mapa,
      // el vídeo y el ambiente mientras se lee una frase de la campaña.
      if (this.entrando) return;
      this.entrando = true;
      const raza = this.seleccionada;
      const C = window.Game.Carga;
      const ir = () => { this.entrando = false; window.Game.Router.ir('historia', { raza }); };
      if (C) C.mostrar({ raza, recursos: C.recursosDeCalabozo(raza), minMs: 2200 }).then(ir);
      else ir();
    });

    if (this.seleccionada) this.seleccionar(contenedor, this.seleccionada);
  },

  /**
   * Las cuatro gemas: las conseguidas y los huecos de las que faltan.
   *
   * Es solo registro —no se usan para nada—, así que se enseña como una
   * vitrina: qué llevas y qué queda. Con las cuatro se anuncia la historia
   * final, que todavía no tiene contenido; no se pinta ningún botón que no
   * lleve a ninguna parte.
   */
  bloqueGemas() {
    const S = window.Game.State;
    const todas = window.Game.gemasTotales();
    if (!todas.length) return '';
    const tengo = S.gemas().length;

    // Con los cuatro reunidos y el aviso ya cerrado, la vitrina no informa de
    // nada: es un trofeo. Se encoge a una línea porque esta pantalla no se
    // desplaza —`.pantalla` es `overflow: hidden`— y lo único flexible es la
    // ficha de la estirpe, que es para lo que se entra aquí. Medido: la versión
    // completa se comía 161 px y dejaba la ficha en 157 de los 322 que necesita.
    if (S.historiaFinalDesbloqueada() && S.historiaFinalVista()) {
      return this.bloqueGemasCompacto(todas);
    }

    const piezas = todas
      .map(({ raza, gema }) => {
        const mia = S.tieneGema(raza);
        const r = window.Game.RACES[raza];
        return `
          <div class="gema ${mia ? 'conseguida' : 'pendiente'}"
               title="${mia ? gema.mensaje : 'Derriba al Eternal de ' + r.nombre}"
               style="--raza-primario:${r.colorPrimario}">
            ${mia
              ? `<span class="gema-piedra con-imagen">${window.Game.gemaImg(gema, 38)}</span>`
              : '<span class="gema-piedra"><span class="gema-sigil">?</span></span>'}
            <span class="gema-nombre">${mia ? gema.nombre : r.nombre}</span>
          </div>`;
      })
      .join('');

    // Sin ningún cristal todavía, la caja está cerrada: gris y con candado.
    const cerrada = tengo === 0;
    return `
      <section class="gemas caja ${cerrada ? 'bloqueada' : ''}">
        ${cerrada ? this.candado('Derriba al primer Eternal') : ''}
        <div class="gemas-cab">
          <strong>Cristales de los Eternals</strong>
          <span class="nota">${tengo} de ${todas.length}</span>
        </div>
        <div class="gemas-fila">${piezas}</div>
        ${
          S.historiaFinalDesbloqueada()
            ? `<div class="gemas-final">
                 <div>
                   <strong>${window.Game.HISTORIA_FINAL.titulo}</strong>
                   <p class="nota">
                     Los cuatro cristales están reunidos.
                     ${S.historiaFinalVista() ? 'Puedes volver a leerla.' : 'Historia secreta desbloqueada.'}
                   </p>
                 </div>
                 <button class="btn-primario" id="btn-historia-final" type="button">
                   ${S.historiaFinalVista() ? 'Leerla de nuevo' : 'Leer la historia secreta'}
                 </button>
                 ${S.historiaFinalVista()
                   ? '<button class="btn-secundario" id="btn-ver-cartas" type="button">Ver cartas</button>'
                   : ''}
               </div>`
            : `<p class="nota gemas-pie">
                 Cada Eternal derribado deja el suyo. Los cuatro juntos abren
                 una última historia.
               </p>`
        }
      </section>`;
  },

  /** El candado de una caja cerrada, con lo que falta para abrirla. */
  candado(texto) {
    return `
      <span class="caja-candado" aria-hidden="true">
        <svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.3" r="1.4"/></svg>
        <span>${texto}</span>
      </span>`;
  },

  /**
   * Las historias secretas de los mercenarios: se abren con la recompensa
   * final (leer la historia de los cuatro cristales).
   */
  cajaHistorias() {
    const G = window.Game;
    const S = G.State;
    const historias = Object.values(G.HISTORIAS_SECRETAS || {});
    if (!historias.length) return '';
    const abierta = S.desbloqueado();
    const hechas = historias.filter((h) => S.calabozoCompleto(h.id)).length;
    const caras = historias
      .map((h) => G.CHARACTERS_BY_ID[h.protagonista])
      .filter((c) => c && c.imagenFlotante)
      .map((c) => `<img src="${c.imagenFlotante}" alt="${c.nombre}" title="${c.nombre}" draggable="false">`)
      .join('');
    return `
      <section class="caja caja-historias ${abierta ? '' : 'bloqueada'}">
        ${abierta ? '' : this.candado('Lee la historia de los cuatro cristales')}
        <div class="gemas-cab">
          <strong>Historias secretas</strong>
          <span class="nota">${hechas} de ${historias.length}</span>
        </div>
        <div class="caja-caras">${caras}</div>
        ${abierta
          ? '<button class="gemas-releer" id="btn-historias" type="button">Abrir</button>'
          : ''}
      </section>`;
  },

  /**
   * La Crónica de Aether’Num: la biblia del juego (data/cronica.js), que se
   * abre al terminar las tres historias secretas.
   */
  cajaCronica() {
    const G = window.Game;
    const S = G.State;
    const historias = Object.values(G.HISTORIAS_SECRETAS || {});
    if (!historias.length) return '';
    const hechas = historias.filter((h) => S.calabozoCompleto(h.id)).length;
    const abierta = S.desbloqueado() && hechas >= historias.length;
    return `
      <section class="caja caja-cronica ${abierta ? '' : 'bloqueada'}">
        ${abierta ? '' : this.candado('Termina las tres historias secretas')}
        <div class="gemas-cab">
          <strong>Crónica de Aether’Num</strong>
          <span class="nota">${hechas} de ${historias.length}</span>
        </div>
        <div class="caja-libro" aria-hidden="true">
          <svg viewBox="0 0 64 48"><path d="M32 10C24 4 12 4 4 7v35c8-3 20-3 28 3 8-6 20-6 28-3V7c-8-3-20-3-28 3z"/><path d="M32 10v35"/><path d="M10 15c6-1.5 12-1 17 1.5M10 22c6-1.5 12-1 17 1.5M10 29c6-1.5 12-1 17 1.5M37 16.5c5-2.5 11-3 17-1.5M37 23.5c5-2.5 11-3 17-1.5M37 30.5c5-2.5 11-3 17-1.5"/></svg>
        </div>
        <p class="nota caja-pie">La historia del mundo, de los Eternos a la Alianza.</p>
        ${abierta && G.CRONICA
          ? '<button class="gemas-releer" id="btn-cronica" type="button">Leer</button>'
          : ''}
      </section>`;
  },

  /**
   * Engancha el botón de leer la historia oculta. Está aparte porque la sección
   * se puede sustituir en caliente al cerrar el aviso, y entonces hay que
   * volver a conectarlo: el oyente se va con el nodo viejo.
   */
  conectarHistoriaFinal(contenedor, params) {
    contenedor.querySelector('#btn-historia-final')?.addEventListener('click', async () => {
      await window.Game.Cinematica.mostrar(window.Game.HISTORIA_FINAL.texto);
      window.Game.State.marcarHistoriaFinalVista();
      // Repinta para que aparezcan la recompensa y el nuevo rótulo. Si el
      // jugador se fue de la pantalla durante la cinemática, no hay nada que
      // repintar.
      if (window.Game.Router.actual === 'seleccionRaza') this.render(contenedor, params);
    });
  },

  /** La vitrina ya completa, en una línea: los cuatro sigilos y la relectura. */
  bloqueGemasCompacto(todas) {
    const sigilos = todas
      .map(({ raza, gema }) => {
        const r = window.Game.RACES[raza];
        return `<span class="gema-sigil" title="${gema.nombre}"
                      style="--raza-primario:${r.colorPrimario}">${window.Game.gemaImg(gema, 40)}</span>`;
      })
      .join('');

    return `
      <section class="gemas caja es-completa">
        <div class="gemas-cab">
          <strong>Cristales de los Eternals</strong>
          <span class="nota">${todas.length} de ${todas.length}</span>
        </div>
        <span class="gemas-sigilos">${sigilos}</span>
        <span class="caja-pie nota">${window.Game.HISTORIA_FINAL.titulo}</span>
        <span class="gemas-botones">
          <button class="gemas-releer" id="btn-ver-cartas" type="button">Ver cartas</button>
          <button class="gemas-releer" id="btn-historia-final" type="button">Leerla de nuevo</button>
        </span>
      </section>`;
  },

  /**
   * La recompensa de la historia oculta, ya cobrada: los mercenarios y los dos
   * modos. Se enseña DESPUÉS de leerla, no antes, porque es el premio del final
   * y no una promesa —y porque leerla es justamente lo que la concede.
   *
   * Es de UN SOLO USO: se cierra con «Entendido» y no vuelve. Fijo ocupaba
   * tanto que hundía la ficha de la estirpe fuera de la pantalla, y esa ficha
   * es para lo que se entra aquí.
   */
  bloqueRecompensaFinal({ reabierta = false } = {}) {
    const S = window.Game.State;
    if (!reabierta && !S.recompensaPorAnunciar()) return '';

    const mercenarios = window.Game.HISTORIA_FINAL.desbloquea.personajes
      .map((id) => window.Game.CHARACTERS_BY_ID[id])
      .filter(Boolean);

    const gemas = window.Game.gemasTotales()
      .map(({ raza, gema }) => `<span class="rf-gema" title="${gema.nombre}"
        style="--raza-primario:${window.Game.RACES[raza].colorPrimario}">${window.Game.gemaImg(gema, 52)}</span>`)
      .join('');

    // Ventana grande (Oscar: en una casilla pequeña no se podían revisar).
    return `
      <div class="rf-velo" id="recompensa-final" role="dialog" aria-modal="true" aria-labelledby="rf-titulo">
        <div class="rf-caja">
          <div class="rf-gemas">${gemas}</div>
          <h2 class="rf-titulo" id="rf-titulo">${reabierta ? 'Cartas desbloqueadas' : 'Recompensa recibida'}</h2>
          <p class="rf-sub">${reabierta
            ? 'Los mercenarios que se unieron a tu causa: acompañan a cualquier estirpe. Toca una carta para leerla entera.'
            : 'Los cuatro cristales están reunidos. Los mercenarios se unen a tu causa y pueden acompañar a cualquier estirpe. Toca una carta para leerla entera.'}</p>
          <div class="rf-cartas">
            ${mercenarios
              .map(
                (c, i) => `
              <figure class="rf-carta" style="--i:${i}" data-personaje="${c.id}">
                <img src="${c.imagen}" alt="${c.nombre}" draggable="false">
                <figcaption>${c.nombre}</figcaption>
              </figure>`
              )
              .join('')}
          </div>
          <div class="rf-modos">
            <div class="rf-modo"><span class="rf-modo-ico">⚔</span><div><strong>Modo solo</strong><span>Duelos rápidos contra la máquina con cualquier estirpe.</span></div></div>
            <div class="rf-modo"><span class="rf-modo-ico">🃏</span><div><strong>Constructor de equipos</strong><span>Arma tus propios mazos de 5 personajes y 8 acciones.</span></div></div>
          </div>
          <button class="btn-primario rf-ok" id="btn-recompensa-vista" type="button">${reabierta ? 'Cerrar' : 'Entendido'}</button>
        </div>
      </div>`;
  },

  /**
   * Engancha la ventana de las cartas desbloqueadas: se cierra con su botón,
   * con Esc o tocando fuera. Cerrarla la marca como anunciada (la primera vez
   * es la que sale sola). Tocar una carta la amplía.
   */
  conectarRecompensa(ventana) {
    if (!ventana) return;
    const cerrar = () => {
      window.Game.State.marcarRecompensaAnunciada();
      ventana.classList.add('cerrando');
      setTimeout(() => ventana.remove(), 260);
      document.removeEventListener('keydown', alTeclear, true);
    };
    // En captura, para ver la lupa ANTES de que su propio Esc la cierre:
    // con una carta ampliada, Esc cierra solo la carta.
    const alTeclear = (e) => {
      const lupa = document.getElementById('lupa-grande');
      if (e.key === 'Escape' && !(lupa && !lupa.classList.contains('oculto'))) cerrar();
    };
    document.addEventListener('keydown', alTeclear, true);
    ventana.querySelectorAll('.rf-carta').forEach((f) => f.addEventListener('click', () => {
      const img = f.querySelector('img');
      window.Game.Lupa.ampliar(img.getAttribute('src'), img.alt);
    }));
    ventana.querySelector('#btn-recompensa-vista').addEventListener('click', cerrar);
    ventana.addEventListener('click', (e) => { if (e.target === ventana) cerrar(); });
  },

  /**
   * «Ver cartas»: vuelve a abrir la ventana de las cartas desbloqueadas,
   * siempre que se quiera (Oscar). Cada carta lleva `data-personaje`: el
   * sitio donde colgar su historia jugable cuando exista.
   */
  abrirCartas(contenedor) {
    if (contenedor.querySelector('#recompensa-final')) return;
    const raiz = contenedor.querySelector('.pantalla') || contenedor;
    raiz.insertAdjacentHTML('beforeend', this.bloqueRecompensaFinal({ reabierta: true }));
    this.conectarRecompensa(contenedor.querySelector('#recompensa-final'));
  },

  /**
   * Historias secretas (data/historiasSecretas.js): la recompensa de terminar
   * la campaña. Una tarjeta por historia con el mercenario y su mascota, su
   * avance y «Jugar»; las aún no escritas, como «Próximamente».
   */
  abrirHistorias(contenedor) {
    if (contenedor.querySelector('#historias-secretas')) return;
    const G = window.Game;
    const C = G.CHARACTERS_BY_ID;
    const S = G.State;
    const tarjeta = ({ protagonista, mascota, nombre, id = null, total = 0 }) => {
      const p = C[protagonista], m = C[mascota];
      const hechas = id ? S.progresoDe(id) : 0;
      return `
        <article class="hs-tarjeta ${id ? '' : 'proxima'}">
          <div class="hs-cartas">
            ${[p, m].filter(Boolean).map((c) => `<img src="${c.imagen}" alt="${c.nombre}" data-lupa="${c.imagen}" data-lupa-nombre="${c.nombre}" draggable="false">`).join('')}
          </div>
          <strong class="hs-nombre">${nombre}</strong>
          <span class="nota">${id ? (hechas >= total ? 'Completada' : `${hechas} de ${total} etapas`) : 'Próximamente'}</span>
          ${id ? `<button class="btn-primario hs-jugar" data-historia="${id}" type="button">${hechas >= total ? 'Volver a jugar' : hechas ? 'Continuar' : 'Jugar'}</button>` : ''}
        </article>`;
    };
    const lista = [
      ...Object.values(G.HISTORIAS_SECRETAS || {}).map((h) => tarjeta({ ...h, total: h.etapas.length })),
      ...(G.HISTORIAS_PROXIMAS || []).map((h) => tarjeta(h))
    ].join('');
    const raiz = contenedor.querySelector('.pantalla') || contenedor;
    raiz.insertAdjacentHTML('beforeend', `
      <div class="rf-velo" id="historias-secretas" role="dialog" aria-modal="true" aria-labelledby="hs-titulo">
        <div class="rf-caja">
          <h2 class="rf-titulo" id="hs-titulo">Historias secretas</h2>
          <p class="rf-sub">Después de la campaña, cada mercenario guarda su propio relato. Lo juegas solo, con su compañero. Mantén pulsada una carta para verla en grande.</p>
          <div class="hs-lista">${lista}</div>
          <button class="btn-primario rf-ok" id="btn-historias-cerrar" type="button">Cerrar</button>
        </div>
      </div>`);
    const ventana = contenedor.querySelector('#historias-secretas');
    const cerrar = () => {
      ventana.classList.add('cerrando');
      setTimeout(() => ventana.remove(), 260);
      document.removeEventListener('keydown', alTeclear, true);
    };
    const alTeclear = (e) => {
      const lupa = document.getElementById('lupa-grande');
      if (e.key === 'Escape' && !(lupa && !lupa.classList.contains('oculto'))) cerrar();
    };
    document.addEventListener('keydown', alTeclear, true);
    ventana.querySelector('#btn-historias-cerrar').addEventListener('click', cerrar);
    ventana.addEventListener('click', (e) => { if (e.target === ventana) cerrar(); });
    ventana.querySelectorAll('[data-historia]').forEach((b) => b.addEventListener('click', () => {
      if (this.entrando) return;
      this.entrando = true;
      const id = b.dataset.historia;
      const Cg = G.Carga;
      const ir = () => { this.entrando = false; G.Router.ir('historia', { raza: id }); };
      if (Cg) Cg.mostrar({ raza: id, recursos: Cg.recursosDeCalabozo(id), minMs: 2200 }).then(ir);
      else ir();
    }));
  },

  seleccionar(contenedor, razaId, disponible = true) {
    this.seleccionada = disponible ? razaId : null;
    const r = window.Game.RACES[razaId];

    contenedor.querySelectorAll('.raza-tarjeta').forEach((el) => {
      el.classList.toggle('activa', el.dataset.raza === razaId);
    });

    // El ambiente sigue a la estirpe que se está mirando, esté disponible o
    // no: enseñar su bosque es parte de dar ganas de llegar hasta ella. Su
    // tema hace lo mismo, y por el mismo motivo.
    window.Game.Audio.ponerMusica(razaId);

    window.Game.Ambiente.aplicar(contenedor.querySelector('#fondo-estirpe'), r);

    // Se resuelve ANTES de pintar la ficha: si el detalle falla al
    // renderizarse, el jugador no debe quedarse sin poder continuar.
    const btn = contenedor.querySelector('#btn-confirmar');
    btn.disabled = !disponible;
    if (disponible) {
      btn.textContent = window.Game.State.calabozoCompleto(razaId)
        ? 'Volver a jugar'
        : 'Comenzar historia';
    } else {
      const req = window.Game.State.requisitoDe(razaId);
      btn.textContent = `🔒 Termina primero ${req.calabozo || req.nombre}`;
    }

    // La ficha ya no ocupa la pantalla: se abre en su ventana (Oscar).
    this.mirada = razaId;
    const bf = contenedor.querySelector('#btn-ficha');
    bf.disabled = false;
    bf.textContent = `Ficha de ${r.nombre}`;
  },

  /**
   * La Crónica, como un libro: el índice a la izquierda y la página a la
   * derecha. Se pasa de capítulo con el índice, con «Anterior/Siguiente» o con
   * las flechas; se cierra con ✕, Esc o tocando fuera.
   */
  abrirCronica(contenedor) {
    const C = window.Game.CRONICA;
    if (!C || contenedor.querySelector('#cronica')) return;
    const caps = C.capitulos;
    const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const indice = caps
      .map((c, i) => `<li><button type="button" data-cap="${i}"><span>${esc(c.sub)}</span>${esc(c.titulo)}</button></li>`)
      .join('');
    const raiz = contenedor.querySelector('.pantalla') || contenedor;
    raiz.insertAdjacentHTML('beforeend', `
      <div class="rf-velo cronica-velo" id="cronica" role="dialog" aria-modal="true" aria-labelledby="cronica-titulo">
        <div class="cronica-libro">
          <button class="ficha-cerrar" type="button" aria-label="Cerrar">✕</button>
          <nav class="cronica-indice">
            <h2 id="cronica-titulo">${esc(C.titulo)}</h2>
            <ol>${indice}</ol>
          </nav>
          <article class="cronica-pagina">
            <div class="cronica-texto"></div>
            <footer class="cronica-pie">
              <button class="gemas-releer" type="button" data-paso="-1">‹ Anterior</button>
              <span class="nota cronica-num"></span>
              <button class="gemas-releer" type="button" data-paso="1">Siguiente ›</button>
            </footer>
          </article>
        </div>
      </div>`);
    const ventana = contenedor.querySelector('#cronica');
    const texto = ventana.querySelector('.cronica-texto');
    let actual = 0;
    const ir = (i) => {
      actual = Math.max(0, Math.min(caps.length - 1, i));
      const c = caps[actual];
      // El capítulo con mapa: los puntos encima de la imagen y, debajo, el
      // texto del lugar tocado (el párrafo que sigue a su «## nombre»).
      const textoDe = (nombre) => c.parrafos[c.parrafos.indexOf('## ' + nombre) + 1] || '';
      const mapa = c.mapa
        ? `<figure class="cronica-mapa">
             <div class="cronica-mapa-lienzo">
               <img src="${c.mapa}" alt="Mapa de Aether’Num" draggable="false">
               ${c.puntos.map((pt, k) => `<button type="button" class="mapa-punto" data-punto="${k}"
                   style="left:${pt.x}%;top:${pt.y}%"><span>${esc(pt.nombre)}</span></button>`).join('')}
             </div>
             <figcaption class="mapa-leyenda"></figcaption>
           </figure>`
        : '';
      texto.innerHTML = `<span class="cronica-sub">${esc(c.sub)}</span><h3>${esc(c.titulo)}</h3>` + mapa +
        (c.mapa ? '' : c.parrafos.map((p) => p.startsWith('## ') ? `<h4>${esc(p.slice(3))}</h4>` : `<p>${esc(p)}</p>`).join(''));
      if (c.mapa) {
        const leyenda = texto.querySelector('.mapa-leyenda');
        const elegir = (k) => {
          texto.querySelectorAll('.mapa-punto').forEach((b) => b.classList.toggle('activo', +b.dataset.punto === k));
          const pt = c.puntos[k];
          leyenda.innerHTML = pt
            ? `<strong>${esc(pt.nombre)}</strong><span>${esc(textoDe(pt.nombre))}</span>`
            : `<span>${esc(c.parrafos[0])}</span>`;
        };
        texto.querySelectorAll('.mapa-punto').forEach((b) => b.addEventListener('click', () => elegir(+b.dataset.punto)));
        elegir(-1);
      }
      texto.scrollTop = 0;
      ventana.querySelectorAll('[data-cap]').forEach((b) => b.classList.toggle('activo', +b.dataset.cap === actual));
      ventana.querySelector('[data-paso="-1"]').disabled = actual === 0;
      ventana.querySelector('[data-paso="1"]').disabled = actual === caps.length - 1;
      ventana.querySelector('.cronica-num').textContent = `${actual + 1} de ${caps.length}`;
    };
    const cerrar = () => {
      ventana.classList.add('cerrando');
      setTimeout(() => ventana.remove(), 260);
      document.removeEventListener('keydown', alTeclear, true);
    };
    const alTeclear = (e) => {
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'ArrowRight') ir(actual + 1);
      else if (e.key === 'ArrowLeft') ir(actual - 1);
    };
    document.addEventListener('keydown', alTeclear, true);
    ventana.querySelectorAll('[data-cap]').forEach((b) => b.addEventListener('click', () => ir(+b.dataset.cap)));
    ventana.querySelectorAll('[data-paso]').forEach((b) => b.addEventListener('click', () => ir(actual + +b.dataset.paso)));
    ventana.querySelector('.ficha-cerrar').addEventListener('click', cerrar);
    ventana.addEventListener('click', (e) => { if (e.target === ventana) cerrar(); });
    ir(0);
  },

  /** La ficha de la estirpe que se está mirando, en una ventana. */
  abrirFicha(contenedor) {
    const razaId = this.mirada;
    if (!razaId || contenedor.querySelector('#raza-ficha')) return;
    const r = window.Game.RACES[razaId];
    // La sangre es igual para todos; lo que distingue a una raza es su
    // plantilla propia (los mercenarios los comparten todas, así que no
    // cuentan para describirla).
    const propios = window.Game.CHARACTERS.filter((c) => c.raza === razaId);
    const media = (campo) =>
      (propios.reduce((s, p) => s + p[campo], 0) / propios.length).toFixed(1);

    // Curva de costes: cuántas cartas hay en cada escalón.
    const escalones = [...new Set(window.Game.CHARACTERS.map((c) => c.coste))]
      .filter((c) => c !== 5) // el 5 es exclusivo de los mercenarios
      .sort((a, b) => a - b);
    const curva = escalones
      .map((coste) => {
        const n = propios.filter((p) => p.coste === coste).length;
        return `<li class="${n ? '' : 'vacio'}">
                  <span>${coste}</span><strong>${n || '—'}</strong>
                </li>`;
      })
      .join('');

    const raiz = contenedor.querySelector('.pantalla') || contenedor;
    raiz.insertAdjacentHTML('beforeend', `
      <div class="rf-velo ficha-velo" id="raza-ficha" role="dialog" aria-modal="true" aria-label="Ficha de ${r.nombre}">
        <div class="rf-caja ficha-caja" style="--raza-primario:${r.colorPrimario};--raza-secundario:${r.colorSecundario}">
          <button class="ficha-cerrar" type="button" aria-label="Cerrar">✕</button>
          <section class="raza-detalle">
      <div class="detalle-columna">
        <h3 class="detalle-nombre">${window.Game.emblema(r)} ${r.nombre}</h3>
        <p class="detalle-desc">${r.descripcion}</p>
        <div class="detalle-etiquetas">
          ${r.afinidad.map((a) => `<span class="etiqueta">${a}</span>`).join('')}
          <span class="etiqueta">dificultad ${'◆'.repeat(r.dificultad)}</span>
        </div>
      </div>
      <div class="detalle-columna">
        <div class="detalle-pasiva">
          <span class="detalle-etiqueta-titulo">Curva de coste</span>
          <ul class="detalle-curva">${curva}</ul>
          <p>Cartas propias en cada escalón de sangre derramada.</p>
        </div>
        <ul class="detalle-stats">
          <li><span>Sangre</span><strong>${window.Game.SANGRE_TOTAL}</strong></li>
          <li><span>Personajes propios</span><strong>${propios.length}</strong></li>
          <li><span>Ataque medio</span><strong>${media('ataque')}</strong></li>
          <li><span>Defensa medio</span><strong>${media('defensa')}</strong></li>
        </ul>
      </div>
          </section>
        </div>
      </div>`);
    const ventana = contenedor.querySelector('#raza-ficha');
    const cerrar = () => {
      ventana.classList.add('cerrando');
      setTimeout(() => ventana.remove(), 260);
      document.removeEventListener('keydown', alTeclear, true);
    };
    const alTeclear = (e) => { if (e.key === 'Escape') cerrar(); };
    document.addEventListener('keydown', alTeclear, true);
    ventana.querySelector('.ficha-cerrar').addEventListener('click', cerrar);
    ventana.addEventListener('click', (e) => { if (e.target === ventana) cerrar(); });
  }
};
