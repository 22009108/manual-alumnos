// =============================================
// AVENTURA DIGITAL · PRIMARIA JUSTO SIERRA
// app.js — Contenido y lógica de navegación
// Licenciatura en Sistemas Computacionales - UAN
// =============================================

const modules = [

  // ── 0. INTRODUCCIÓN ──────────────────────────────────────────────────────
  {
    id: 'intro',
    label: 'Bienvenida',
    render: () => `
      <div class="module-hero intro-hero">
        <span class="big-emoji">🚀</span>
        <h1>¡Bienvenido a tu Aventura Digital!<br>Domina la computadora como un experto</h1>
        <p class="intro-sub">
          Una guía interactiva, práctica y divertida hecha especialmente para los
          alumnos de 5.° y 6.° grado de la Primaria Justo Sierra.
        </p>
        <div class="pills-row">
          <span class="pill" onclick="goToModule(1)">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
              <rect width="48" height="48" rx="10" fill="#2B7CD3"/>
              <rect x="6" y="6" width="24" height="36" rx="3" fill="#1a5ea8"/>
              <rect x="18" y="6" width="24" height="36" rx="3" fill="white"/>
              <text x="30" y="31" font-size="22" font-weight="900" fill="#2B7CD3" text-anchor="middle" font-family="Arial Black, sans-serif">W</text>
            </svg>
            Microsoft Word
          </span>
          <span class="pill" onclick="goToModule(4)">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
              <rect width="48" height="48" rx="10" fill="#1D6F42"/>
              <rect x="6" y="6" width="24" height="36" rx="3" fill="#155230"/>
              <rect x="18" y="6" width="24" height="36" rx="3" fill="white"/>
              <text x="30" y="31" font-size="22" font-weight="900" fill="#1D6F42" text-anchor="middle" font-family="Arial Black, sans-serif">X</text>
            </svg>
            Microsoft Excel
          </span>
          <span class="pill" onclick="goToModule(7)">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
              <rect width="48" height="48" rx="10" fill="#D04423"/>
              <rect x="6" y="6" width="24" height="36" rx="3" fill="#a33318"/>
              <rect x="18" y="6" width="24" height="36" rx="3" fill="white"/>
              <text x="30" y="31" font-size="22" font-weight="900" fill="#D04423" text-anchor="middle" font-family="Arial Black, sans-serif">P</text>
            </svg>
            PowerPoint
          </span>
          <span class="pill" onclick="goToModule(8)">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
              <rect width="48" height="48" rx="10" fill="#6B5FD4"/>
              <circle cx="24" cy="24" r="13" stroke="white" stroke-width="2.5" fill="none"/>
              <ellipse cx="24" cy="24" rx="5.5" ry="13" stroke="white" stroke-width="2" fill="none"/>
              <line x1="11" y1="24" x2="37" y2="24" stroke="white" stroke-width="2"/>
              <line x1="14" y1="17" x2="34" y2="17" stroke="white" stroke-width="1.5"/>
              <line x1="14" y1="31" x2="34" y2="31" stroke="white" stroke-width="1.5"/>
            </svg>
            Internet Seguro
          </span>
        </div>
      </div>

      <div class="section-card">
        <div class="intro-quote">
          ¿Sabías que una computadora puede ser tu mejor aliada para hacer tareas increíbles?
          Muchas veces sabemos usar el celular para jugar o ver videos, pero cuando nos piden
          un reporte en la escuela, una presentación con diapositivas o una tabla con gráficas,
          no sabemos por dónde empezar y nos da miedo descomponer algo.
        </div>
        <p>
          En este taller interactivo descubrirás que usar <strong>Microsoft Office</strong>
          es tan fácil como jugar tu videojuego favorito cuando conoces los trucos correctos.
        </p>
        <p>
          Aquí no hay palabras difíciles ni lecciones aburridas. Vamos a aprender mediante
          <strong>misiones y retos escolares reales</strong>: hacer cuentos limpios, crear
          diapositivas para tus exposiciones de Ciencias e Historia, y crear gráficas mágicas en Excel.
        </p>
        <p>
          La computadora es una máquina a tu servicio: <strong>tú tienes el control y tú das las órdenes</strong>.
        </p>
      </div>

      <div class="section-card">
        <div class="section-title">
          <div class="section-title-icon">⭐</div>
          Regla de Oro: ¡Prohibido tener miedo!
        </div>
        <div class="intro-quote">
          En la informática el error es parte del juego. Ninguna tecla va a romper la computadora.
          Si algo sale mal, ¡siempre hay un botón mágico para regresar en el tiempo y arreglarlo!
        </div>
        <p>
          Siéntate derecho, toma el ratón con confianza, abre bien los ojos y dale clic al botón
          <strong>Siguiente</strong>. ¡Comienza tu misión digital! 🎮
        </p>
      </div>
    `
  },

  // ── 1. WORD: PRIMER DOCUMENTO ────────────────────────────────────────────
  {
    id: 'mod1',
    label: 'Word · Misión 1: Mi Primer Reporte Escolar',
    tag: '📄 Word — Misión 1',
    logoKey: 'word',
    tagBg: 'var(--color-word-pale)',
    tagColor: 'var(--color-word)',
    tagBorder: 'var(--color-word-border)',
    heroBg: 'var(--color-word-pale)',
    heroBorder: 'var(--color-word-border)',
    heroEmoji: '"📄"',
    title: 'Mi primer reporte escolar sin borrones',
    subtitle: 'Dile adiós a repetir hojas a mano por un error en la última línea. Escribe resúmenes, cuentos e investigaciones de 10.',
    paraQueSirve: `
      <p>¿Te ha pasado que terminas de escribir una tarea en tu libreta y al final se te mancha con tinta o te equivocas de palabra? Da mucho coraje tener que arrancar la hoja y empezar todo de nuevo.</p>
      <p>Word es simplemente como una <strong>hoja de papel infinita y mágica</strong>: te permite escribir, corregir sin tachones, cambiar el tamaño de letra e imprimir las copias que necesites. ¡Tus tareas se verán impecables!</p>
    `,
    steps: [
      { t: '<strong>Abre tu cuaderno digital:</strong> Busca en la pantalla un icono azul con una "W" blanca. Dale doble clic rápido con el ratón.' },
      { t: '<strong>Saca una hoja limpia:</strong> Haz clic en <strong>Documento en blanco</strong>. Aparecerá una página blanca lista para tus ideas.' },
      { t: '<strong>Escribe sin miedo al error:</strong> Si te equivocas al escribir, presiona la tecla de borrar (la flecha apuntando a la izquierda, arriba de la tecla grande Enter) y la letra desaparecerá limpia.' },
      { t: '<strong>Títulos que resaltan:</strong> Pasa el ratón sobre el título para pintarlo de gris. Busca arriba la letra <strong>N</strong> gordita (Negrita) y haz clic. Luego busca la <strong>A con barrita de color</strong> y ponle tu color preferido.' },
      { t: '<strong>Guarda tu trabajo bajo llave:</strong> Ve a <strong>Archivo → Guardar como</strong>. Ponle un nombre claro (ejemplo: <em>"Mi_Cuento_Español"</em>) y presiona <strong>Guardar</strong>. ¡Tu tarea no se perderá!' }
    ],
    tip: {
      title: '🧙‍♂️ El Truco Mágico de la Flecha Atrás (Deshacer)',
      text: 'Si borraste por error todo tu párrafo o se movió algo raro, ¡no entres en pánico! Busca arriba a la izquierda una <strong>flechita curva que apunta hacia la izquierda</strong> (o presiona las teclas <strong>Ctrl + Z</strong>). Tu texto regresará exactamente como estaba. ¡Es tu máquina del tiempo escolar!'
    },
    closing: {
      emoji: '🏅',
      text: '¡Misión 1 completada! Ya sabes cómo crear, escribir y guardar tus documentos sin manchar ninguna hoja. <strong>¡Eres genial frente a la pantalla!</strong>'
    }
  },

  // ── 2. WORD: FORMATO PROFESIONAL ─────────────────────────────────────────
  {
    id: 'mod2',
    label: 'Word · Misión 2: Formato de 10',
    tag: '📄 Word — Misión 2',
    logoKey: 'word',
    tagBg: 'var(--color-word-pale)',
    tagColor: 'var(--color-word)',
    tagBorder: 'var(--color-word-border)',
    heroBg: 'var(--color-word-pale)',
    heroBorder: 'var(--color-word-border)',
    heroEmoji: '"✏️"',
    title: 'Formato de 10: tareas parejitas y ordenadas',
    subtitle: 'Aprende a justificar texto, cambiar tipo de letra y usar la famosa brochita para trabajar el doble de rápido.',
    paraQueSirve: `
      <p>Cuando los maestros de 5.° y 6.° te piden un trabajo formal, se fijan mucho en que no se vea chueco ni amontonado. Este módulo te enseña los <strong>secretos de los editores de libros</strong>.</p>
      <p>Aprenderás a alinear párrafos, separar renglones para que se lean con gusto y usar atajos que te ahorrarán muchísimo tiempo.</p>
    `,
    steps: [
      { t: '<strong>Tipo y tamaño de letra escolar:</strong> Selecciona tu texto. Arriba busca el recuadro de fuente y elige <strong>Arial</strong> o <strong>Times New Roman</strong>. Al ladito pon el número <strong>12</strong>. Esa es la medida formal para cualquier reporte escolar.' },
      { t: '<strong>Texto parejito (Justificar):</strong> En la barra de arriba busca los botones con rayitas horizontales. El <strong>cuarto botón</strong> (Justificar) alinea el texto por los dos lados, como en los libros de texto de la SEP.' },
      { t: '<strong>Espacio para respirar (Interlineado):</strong> Al lado de las rayitas hay un icono con flechitas arriba y abajo. Haz clic y elige <strong>1.5</strong>. Los renglones se separarán un poco para que no se canse la vista al leer.' },
      { t: '<strong>Párrafo con estilo (Sangría):</strong> Haz clic justo antes de la primera letra de tu párrafo. Presiona una sola vez la tecla <strong>Tab</strong> (está a la izquierda, tiene dos flechas contrarias) para dar el clásico pasito adelante.' },
      { t: '<strong>La Brochita Copiona:</strong> Si ya decoraste un título bonito, píntalo de gris, haz clic en el icono de la <strong>Brochita de pintar</strong> arriba, y luego pinta otro título. ¡El diseño se copiará solo sin repetir pasos!' }
    ],
    tip: {
      title: '🔗 Enlaces a tus fuentes de información',
      text: 'Si investigaste en internet para tu tarea, selecciona una palabra, dale clic derecho y elige <strong>Vínculo</strong>. Pega la dirección web. La palabra se pondrá azul: al hacer clic, llevará directo a la página de consulta.'
    },
    closing: {
      emoji: '🎯',
      text: 'Tus tareas acaban de pasar de nivel principiante a nivel profesional. Los maestros notarán de inmediato el orden y la limpieza de tus trabajos. <strong>¡Sigue así!</strong>'
    }
  },

  // ── 3. WORD: TABLAS E IMÁGENES ───────────────────────────────────────────
  {
    id: 'mod3',
    label: 'Word · Misión 3: Tareas con Imágenes y Tablas',
    tag: '📄 Word — Misión 3',
    logoKey: 'word',
    tagBg: 'var(--color-word-pale)',
    tagColor: 'var(--color-word)',
    tagBorder: 'var(--color-word-border)',
    heroBg: 'var(--color-word-pale)',
    heroBorder: 'var(--color-word-border)',
    heroEmoji: '"🖨️"',
    title: 'Ilustrando tareas y cuadros comparativos',
    subtitle: 'Listas con viñetas, tablas sin usar regla y cómo acomodar imágenes sin que se te desordene toda la hoja.',
    paraQueSirve: `
      <p>Un buen trabajo escolar necesita dibujos, esquemas o cuadros comparativos (por ejemplo: diferencias entre animales vertebrados e invertebrados).</p>
      <p>Olvídate de recortar monografías con tijeras y resistol: aprenderás a insertar fotos en Word y hacer tablas con medidas perfectas sin usar regla de plástico.</p>
    `,
    steps: [
      { t: '<strong>Listas con viñetas:</strong> Arriba busca el botón con tres puntitos apilados. Haz clic. Cada vez que escribas algo y des Enter, Word pondrá un nuevo puntito automático para tu lista de ideas o materiales.' },
      { t: '<strong>Cuadros comparativos (Tablas):</strong> Ve a <strong>Insertar → Tabla</strong>. Mueve el ratón sobre los cuadritos para elegir cuántas columnas y filas necesitas. Haz clic y aparecerá tu cuadro listo para rellenar.' },
      { t: '<strong>Meter una foto o dibujo:</strong> Ve a <strong>Insertar → Imágenes → Este dispositivo</strong>. Selecciona tu imagen y presiona Insertar. Aparecerá en tu hoja.' },
      { t: '<strong>El secreto de la foto rebelde:</strong> Para que la foto se mueva a donde tú quieras, haz clic en ella, busca el cuadrito chiquito que sale a su lado derecho (Opciones de diseño) y elige <strong>"Delante del texto"</strong> o <strong>"Cuadrado"</strong>. ¡Ahora arrástrala libremente!' },
      { t: '<strong>Imprimir sin sorpresas:</strong> Ve a <strong>Archivo → Imprimir</strong>. Verás una vista previa de cómo saldrá la hoja real antes de gastar tinta y papel.' }
    ],
    tip: {
      title: '📐 Cuidado al cambiar el tamaño de fotos',
      text: 'Nunca hagas una foto más chica jalándola de los lados, porque los personajes quedarán aplastados o gorditos. ¡Siempre cámbiale el tamaño jalando de las <strong>cuatro esquinitas</strong> para que no se deforme!'
    },
    closing: {
      emoji: '🌟',
      text: '¡Felicidades! Ya dominas Microsoft Word: textos, formatos, fotos y tablas. Tus proyectos de Ciencias y Español se verán insuperables. <strong>¡Avanza a Excel!</strong>'
    }
  },

  // ── 4. EXCEL: PRIMEROS PASOS ─────────────────────────────────────────────
  {
    id: 'mod4',
    label: 'Excel · Misión 4: La Libreta Mágica de Cuadritos',
    tag: '📊 Excel — Misión 4',
    logoKey: 'excel',
    tagBg: 'var(--color-excel-pale)',
    tagColor: 'var(--color-excel)',
    tagBorder: 'var(--color-excel-border)',
    heroBg: 'var(--color-excel-pale)',
    heroBorder: 'var(--color-excel-border)',
    heroEmoji: '"📊"',
    title: 'Perdiéndole el miedo a Excel: tu calculadora gigante',
    subtitle: 'No le temas a los cuadritos verdes. Es una libreta inteligente que sabe sumar y promediar por ti en un parpadeo.',
    paraQueSirve: `
      <p>Cuando abres Excel y ves miles de cuadritos verdes, parece un laberinto. Pero cada cuadrito se llama <strong>Celda</strong> y tiene su propia dirección (como Calle A, Número 1 = Celda A1).</p>
      <p>Excel te servirá para resolver problemas de matemáticas, llevar la cuenta del dinero de la cooperativa o del ahorro escolar, ¡haciendo que la máquina sume sola sin equivocarse!</p>
    `,
    steps: [
      { t: '<strong>Conoce las calles y casas:</strong> Las letras arriba (A, B, C...) son columnas. Los números a la izquierda (1, 2, 3...) son filas. Haz clic en la primera casilla: esa es la celda <strong>A1</strong>.' },
      { t: '<strong>Hacer espacio (Columnas anchas):</strong> Si una palabra no cabe en el cuadrito, lleva el ratón a la línea divisoria entre la letra A y la B arriba. El puntero se volverá una cruz con flechas. Arrastra a la derecha y la columna se hará ancha.' },
      { t: '<strong>Escribe tus datos:</strong> Escribe en A1: <em>"Ahorro Enero"</em>, en A2: <em>"Ahorro Febrero"</em>. En B1 pon <em>50</em> y en B2 pon <em>40</em>.' },
      { t: '<strong>El hechizo de la suma automática:</strong> En la celda vacía de abajo escribe: <strong>=SUMA(</strong> selecciona los dos números con el ratón y cierra con <strong>)</strong>. Presiona Enter. ¡El total aparece mágicamente!' },
      { t: '<strong>El truco del promedio:</strong> Si quieres sacar el promedio de tus calificaciones, escribe <strong>=PROMEDIO(</strong> selecciona las notas y da Enter.' }
    ],
    tip: {
      title: '⚡ Siempre empieza con el signo igual (=)',
      text: 'Para que Excel sepa que quieres hacer matemáticas y no solo escribir texto, <strong>siempre debes empezar con el signo igual (=)</strong>. Si no pones el igual, la computadora no hará la cuenta.'
    },
    closing: {
      emoji: '🧮',
      text: '¡Descubriste el secreto de Excel! Ya no necesitas contar con los dedos ni usar calculadora de bolsillo: tú mandas y la computadora calcula. <strong>¡Bien hecho!</strong>'
    }
  },

  // ── 5. EXCEL: GRÁFICAS DE COLORES ────────────────────────────────────────
  {
    id: 'mod5',
    label: 'Excel · Misión 5: Gráficas de Colores',
    tag: '📊 Excel — Misión 5',
    logoKey: 'excel',
    tagBg: 'var(--color-excel-pale)',
    tagColor: 'var(--color-excel)',
    tagBorder: 'var(--color-excel-border)',
    heroBg: 'var(--color-excel-pale)',
    heroBorder: 'var(--color-excel-border)',
    heroEmoji: '"🎨"',
    title: 'La tiendita escolar y gráficas con un solo clic',
    subtitle: 'Bordes que sí se impriman, colores bonitos y la magia de convertir números en gráficas de barras automáticas.',
    paraQueSirve: `
      <p>En materias como Geografía o Matemáticas te piden representar datos: ¿cuántos alumnos prefieren fútbol, cuántos básquetbol? ¿Cuál es el clima de Nayarit por mes?</p>
      <p>En este módulo aprenderás a transformar aburridas listas de números en <strong>gráficas de barras coloridas</strong> que dejarán boquiabiertos a todos en tu salón.</p>
    `,
    steps: [
      { t: '<strong>Ponle líneas reales (Bordes):</strong> Las rayitas grises de Excel no salen si imprimes la hoja. Selecciona tu tabla, busca arriba el botón que parece una ventana de cuatro vidrios y elige <strong>Todos los bordes</strong>.' },
      { t: '<strong>Dale vida con colores:</strong> Para pintar los títulos, usa el botón del <strong>botecito de pintura</strong>. Elige un color suave para los encabezados y resalta tus datos importantes.' },
      { t: '<strong>Ordenar de la A a la Z:</strong> Selecciona tus nombres de productos o compañeros. Arriba a la derecha dale clic a <strong>Ordenar y filtrar → Ordenar de A a Z</strong>. Todo se acomodará alfabéticamente al instante.' },
      { t: '<strong>¡Crear la gráfica mágica!:</strong> Pinta de gris tu tabla completa (nombres y números). Ve al menú <strong>Insertar → Gráficos recomendados</strong> (o el icono de barras). Elige la primera gráfica y dale Aceptar.' },
      { t: '<strong>Tu gráfica en acción:</strong> ¡Aparecerá una gráfica de barras en tu pantalla! Si cambias un número en tu tabla, ¡la barra de la gráfica crecerá o bajará sola en tiempo real!' }
    ],
    tip: {
      title: '➕ La Cruz Negra Copiona (Relleno rápido)',
      text: 'En cualquier celda, en su esquina inferior derecha hay un <strong>puntito verde chiquito</strong>. Si pones el ratón ahí se convierte en una cruz negra delgadita. Arrástrala hacia abajo: si escribiste "Lunes", ¡pondrá Martes, Miércoles y Jueves automáticamente!'
    },
    closing: {
      emoji: '📊',
      text: 'Convertir datos en gráficas es una habilidad de científicos e ingenieros. ¡Y tú lo acabas de lograr en 5 minutos! <strong>¡Estás listo para el siguiente reto!</strong>'
    }
  },

  // ── 6. EXCEL: FÓRMULAS INTELIGENTES ──────────────────────────────────────
  {
    id: 'mod6',
    label: 'Excel · Misión 6: Fórmulas Inteligentes',
    tag: '📊 Excel — Misión 6',
    logoKey: 'excel',
    tagBg: 'var(--color-excel-pale)',
    tagColor: 'var(--color-excel)',
    tagBorder: 'var(--color-excel-border)',
    heroBg: 'var(--color-excel-pale)',
    heroBorder: 'var(--color-excel-border)',
    heroEmoji: '"🏆"',
    title: 'Fórmulas inteligentes: tablas que piensan por ti',
    subtitle: 'Colores automáticos para calificaciones aprobatorias o reprobatorias y contadores que trabajan solos.',
    paraQueSirve: `
      <p>Imagina que tienes una lista de calificaciones de un examen y quieres que los números menores a 6 se pinten de rojo solitos para saber quién necesita ayuda, sin revisar uno por uno.</p>
      <p>Eso se llama <strong>Formato Condicional</strong> y es el truco favorito de los expertos en computación.</p>
    `,
    steps: [
      { t: '<strong>Selecciona tus calificaciones:</strong> Pinta de gris la columna con los números de las calificaciones.' },
      { t: '<strong>El semáforo inteligente:</strong> Ve a <strong>Inicio → Formato condicional → Reglas para resaltar celdas → Es menor que...</strong>' },
      { t: '<strong>Pon la regla:</strong> Escribe el número <strong>6</strong> y elige relleno rojo claro con texto rojo oscuro. Dale Aceptar. ¡Todos los reprobados se pintarán de rojo solos!' },
      { t: '<strong>El contador automático:</strong> Para contar cuántos alumnos sacaron 10 sin ir contando con los dedos, usa: <strong>=CONTAR.SI(</strong> selecciona las notas <strong>, 10)</strong> y da Enter. Te dirá el total exacto.' },
      { t: '<strong>Guarda tu plantilla:</strong> Guarda este archivo como <em>"Calculadora_Escolar"</em>. Podrás usarla en cualquier momento cambiando solo los nombres.' }
    ],
    tip: {
      title: '💡 Deshacer también funciona en Excel',
      text: 'Si borraste una fórmula sin querer, recuerda la regla de oro: presiona <strong>Ctrl + Z</strong> o la flecha curva de arriba y todo regresará sin problemas.'
    },
    closing: {
      emoji: '🎓',
      text: '¡Graduado de Excel! Ya dominas celdas, sumas, promedios, gráficas y reglas de color. ¡Eres oficialmente el genio de las matemáticas digitales de tu salón!'
    }
  },

  // ── 7. POWERPOINT: HORA DE EXPONER ───────────────────────────────────────
  {
    id: 'mod7',
    label: 'PowerPoint · Misión 7: ¡Hora de Exponer!',
    tag: '📽️ PowerPoint — Misión 7',
    logoKey: 'ppt',
    tagBg: 'var(--color-ppt-pale)',
    tagColor: 'var(--color-ppt)',
    tagBorder: 'var(--color-ppt-border)',
    heroBg: 'var(--color-ppt-pale)',
    heroBorder: 'var(--color-ppt-border)',
    heroEmoji: '"📽️"',
    title: 'Diapositivas increíbles para tus exposiciones',
    subtitle: 'Dile adiós a las cartulinas arrugadas. Crea presentaciones con plantillas, imágenes y pon tu trabajo en pantalla completa.',
    paraQueSirve: `
      <p>En 5.° y 6.° grado las exposiciones en equipo son muy comunes: exponer sobre la Revolución Mexicana, el cuidado del agua o los ecosistemas.</p>
      <p>PowerPoint son tus <strong>cartulinas digitales</strong>: puedes proyectarlas en el proyector del aula, agregarles fotos gigantes y lucirte frente a tu maestro y compañeros.</p>
    `,
    steps: [
      { t: '<strong>Usa plantillas ya decoradas:</strong> Al abrir PowerPoint (icono naranja con la letra P), no elijas en blanco: mira todas las plantillas coloridas. Elige una que combine con tu tema y haz clic en <strong>Crear</strong>.' },
      { t: '<strong>Escribe título y equipo:</strong> Haz clic en el recuadro grande para escribir el tema (ej. <em>"Los Ecosistemas de Nayarit"</em>) y abajo pon tu nombre y el de tus compañeros.' },
      { t: '<strong>Agrega otra diapositiva:</strong> Arriba a la izquierda haz clic en el botón grande <strong>Nueva diapositiva</strong> para tener otra hoja para tus subtemas.' },
      { t: '<strong>Ilustra con fotos:</strong> Ve a <strong>Insertar → Imágenes</strong>. Acomoda fotos bonitas que ayuden a explicar lo que vas a decir con tu voz.' },
      { t: '<strong>¡El gran show (Pantalla completa)!:</strong> Cuando te toque pasar al frente a exponer, presiona la tecla mágica <strong>F5</strong> en el teclado. ¡La presentación cubrirá toda la pantalla! Avanza con la flecha derecha y sal con la tecla <strong>Esc</strong>.' }
    ],
    tip: {
      title: '📏 La Regla de Oro del Expositores: Menos texto, más imágenes',
      text: 'El error más común es llenar la diapositiva con una copia entera de Wikipedia. ¡Nadie lee letras diminutas! Pon títulos grandes, fotos llamativas y viñetas con 3 o 4 palabras clave. La exposición la haces tú hablando, la diapositiva es solo tu apoyo visual.'
    },
    closing: {
      emoji: '🎤',
      text: '¡Tienes el poder de atrapar la atención de todo tu grupo! Con PowerPoint tus exposiciones serán dinámicas, claras y entretenidas. <strong>¡A triunfar al frente de la clase!</strong>'
    }
  },

  // ── 8. INTERNET SEGURO ──────────────────────────────────────────────────
  {
    id: 'mod8',
    label: 'Internet · Misión 8: Investigador Escolar Seguro',
    tag: '🌐 Internet — Misión 8',
    logoKey: 'web',
    tagBg: 'var(--color-web-pale)',
    tagColor: 'var(--color-web)',
    tagBorder: 'var(--color-web-border)',
    heroBg: 'var(--color-web-pale)',
    heroBorder: 'var(--color-web-border)',
    heroEmoji: '"🌐"',
    title: 'Investigación escolar segura y cómo enviar tareas',
    subtitle: 'Encuentra información confiable, no caigas en botones falsos y aprende a adjuntar tus archivos en correos escolares.',
    paraQueSirve: `
      <p>Internet es como una biblioteca mundial abierta las 24 horas, pero también tiene laberintos y publicidad engañosa.</p>
      <p>Aprenderás a buscar como un verdadero investigador escolar, a descargar imágenes limpias sin virus y a enviar tus archivos de Word y PowerPoint a tus maestros.</p>
    `,
    steps: [
      { t: '<strong>Buscar con inteligencia en Google:</strong> No escribas preguntas largas. Sé directo. En lugar de <em>"Hola qué comían los aztecas en el año 1500"</em>, busca: <em>"Alimentación civilización mexica resumen primaria"</em>. Encontrarás artículos escolares seguros.' },
      { t: '<strong>Guardar imágenes para tus tareas:</strong> Cuando encuentres una imagen que te sirva, dale <strong>clic derecho → Guardar imagen como...</strong> Elige la carpeta "Imágenes" y ponle un nombre claro.' },
      { t: '<strong>El correo escolar (Para y Asunto):</strong> Entra a tu correo. Haz clic en <strong>Redactar</strong>. En "Para:" escribe con cuidado el correo de tu maestro. En "Asunto" pon tu nombre y trabajo (ej. <em>"Tarea Historia - Alumno Juan Pérez 5B"</em>).' },
      { t: '<strong>El botón del clip (Adjuntar):</strong> Busca abajo el icono de un <strong>clip de papel metálico</strong>. Haz clic, busca tu archivo de Word o presentación y dale Abrir. El archivo se subirá al mensaje.' },
      { t: '<strong>Despegar (Enviar):</strong> Haz clic en el botón azul <strong>Enviar</strong> con el dibujo de un avioncito de papel. ¡Tu tarea llegó a su destino sin gastar hojas ni transporte!' }
    ],
    tip: {
      title: '🚨 Cuidado con los botones falsos de "DESCARGAR"',
      text: 'Si en una página ves botones gigantes y parpadeantes que dicen "DESCARGAR AHORA" o "GANASTE UN PREMIO", <strong>¡no les des clic!</strong> Son anuncios con trampas o virus. Los botones de descarga seguros son sencillos y discretos.'
    },
    closing: {
      emoji: '🏆',
      text: '¡Misión Cumplida! Has completado todas las misiones de la Aventura Digital en la Escuela Primaria Justo Sierra. Ahora dominas Word, Excel, PowerPoint e Internet como un verdadero experto. <strong>¡Mucho éxito en la secundaria y en tu futuro digital!</strong>'
    }
  }

];

// =============================================
// RENDER ENGINE
// =============================================
let currentIndex = 0;

function renderModule(index) {
  const mod = modules[index];
  const contentArea = document.getElementById('contentArea');

  let html = '';

  if (mod.id === 'intro') {
    html = mod.render();
  } else {
    const stepsHTML = mod.steps.map((step, i) => `
      <li class="step-item">
        <div class="step-number">${i + 1}</div>
        <div class="step-content">${step.t}</div>
      </li>
    `).join('');

    // Logos SVG por herramienta
    const logos = {
      word: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="10" fill="#2B7CD3"/>
        <rect x="6" y="6" width="24" height="36" rx="3" fill="#1a5ea8"/>
        <rect x="18" y="6" width="24" height="36" rx="3" fill="white"/>
        <rect x="18" y="6" width="24" height="36" rx="3" fill="white" opacity="0.95"/>
        <text x="30" y="30" font-size="20" font-weight="900" fill="#2B7CD3" text-anchor="middle" font-family="Arial Black, sans-serif">W</text>
      </svg>`,
      excel: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="10" fill="#1D6F42"/>
        <rect x="6" y="6" width="24" height="36" rx="3" fill="#155230"/>
        <rect x="18" y="6" width="24" height="36" rx="3" fill="white" opacity="0.97"/>
        <text x="30" y="30" font-size="20" font-weight="900" fill="#1D6F42" text-anchor="middle" font-family="Arial Black, sans-serif">X</text>
      </svg>`,
      ppt: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="10" fill="#D04423"/>
        <rect x="6" y="6" width="24" height="36" rx="3" fill="#a33318"/>
        <rect x="18" y="6" width="24" height="36" rx="3" fill="white" opacity="0.97"/>
        <text x="30" y="30" font-size="20" font-weight="900" fill="#D04423" text-anchor="middle" font-family="Arial Black, sans-serif">P</text>
      </svg>`,
      web: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="10" fill="#6B5FD4"/>
        <circle cx="24" cy="24" r="13" stroke="white" stroke-width="2.5" fill="none"/>
        <ellipse cx="24" cy="24" rx="5.5" ry="13" stroke="white" stroke-width="2" fill="none"/>
        <line x1="11" y1="24" x2="37" y2="24" stroke="white" stroke-width="2"/>
        <line x1="14" y1="17" x2="34" y2="17" stroke="white" stroke-width="1.5"/>
        <line x1="14" y1="31" x2="34" y2="31" stroke="white" stroke-width="1.5"/>
      </svg>`
    };

    const logoKey = mod.logoKey || 'web';
    const logoSVG = logos[logoKey];

    html = `
      <div class="module-hero"
           style="background:${mod.heroBg}; border-color:${mod.heroBorder};">
        <div class="hero-content">
          <div class="module-tag"
               style="background:${mod.tagBg}; color:${mod.tagColor}; border-color:${mod.tagBorder};">
            ${mod.tag}
          </div>
          <h1>${mod.title}</h1>
          <p class="hero-subtitle">${mod.subtitle}</p>
        </div>
        <div class="hero-logo-wrap">${logoSVG}</div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <div class="section-title-icon">🎯</div>
          ¿Para qué me sirve esta misión?
        </div>
        ${mod.paraQueSirve}
      </div>

      <div class="section-card">
        <div class="section-title">
          <div class="section-title-icon">📋</div>
          El paso a paso
        </div>
        <ol class="steps-list">
          ${stepsHTML}
        </ol>
      </div>

      <div class="tip-block">
        <div class="tip-label">💡 Truco de Poder Digital</div>
        <p><strong>${mod.tip.title}</strong><br/>${mod.tip.text}</p>
      </div>

      <div class="closing-block">
        <span class="closing-emoji">${mod.closing.emoji}</span>
        <p>${mod.closing.text}</p>
      </div>
    `;
  }

  // Animate
  contentArea.style.transition = 'none';
  contentArea.style.opacity = '0';
  contentArea.style.transform = 'translateY(14px)';

  requestAnimationFrame(() => {
    contentArea.innerHTML = html;
    requestAnimationFrame(() => {
      contentArea.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      contentArea.style.opacity = '1';
      contentArea.style.transform = 'translateY(0)';
    });
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNav(index) {
  const total = modules.length;
  const mod = modules[index];

  // Active sidebar item
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.querySelector(`[data-module="${mod.id}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
    activeBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // Breadcrumb
  document.getElementById('topbarBreadcrumb').textContent = mod.label || 'Bienvenida';

  // Progress
  const pct = ((index + 1) / total) * 100;
  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('progressText').textContent = `${index + 1} / ${total}`;

  // Buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  nextBtn.textContent = index === total - 1 ? '¡Misión Completa! ✓' : 'Siguiente →';
}

function goToModule(index) {
  if (index < 0 || index >= modules.length) return;
  currentIndex = index;
  renderModule(currentIndex);
  updateNav(currentIndex);
  closeSidebar();
}

// =============================================
// SIDEBAR TOGGLE
// =============================================
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// =============================================
// EVENT LISTENERS
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  renderModule(0);
  updateNav(0);

  document.getElementById('sidebarNav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-module]');
    if (!btn) return;
    const id = btn.getAttribute('data-module');
    const idx = modules.findIndex(m => m.id === id);
    if (idx !== -1) goToModule(idx);
  });

  document.getElementById('prevBtn').addEventListener('click', () => goToModule(currentIndex - 1));
  document.getElementById('nextBtn').addEventListener('click', () => goToModule(currentIndex + 1));
  document.getElementById('menuToggle').addEventListener('click', openSidebar);
  document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
  document.getElementById('overlay').addEventListener('click', closeSidebar);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToModule(currentIndex + 1);
    if (e.key === 'ArrowLeft')  goToModule(currentIndex - 1);
  });

  // Scroll to Top Logic
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 250) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
