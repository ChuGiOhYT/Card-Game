window.Game = window.Game || {};

/**
 * La Crónica de Aether’Num: la biblia del juego contada al jugador. Se abre al
 * terminar las tres historias secretas (raceSelect.cajaCronica).
 *
 * Fuentes: docs/BIBLIA.md y el libro (Episodios 0-IV). Orden de la línea de
 * tiempo: la campaña es la precuela y el libro va DESPUÉS (Oscar).
 *
 * Decisiones de Oscar (dic 2026): cuenta también el libro (la Alianza, Ül Dar,
 * los Vástagos, el encuentro), pero el secreto de Zhin y el de Yun se quedan
 * ocultos. Las [PROPUESTAS] sin confirmar de la biblia (Reanimados con memoria,
 * Persecutores = Segadores) NO se afirman aquí.
 *
 * Texto: comillas tipográficas (’) siempre; una recta rompe el archivo.
 * Cada capítulo: { id, titulo, sub, parrafos[] }. Un párrafo que empieza por
 * «## » es un subtítulo dentro de la página.
 */
window.Game.CRONICA = {
  titulo: 'Crónica de Aether’Num',
  capitulos: [
    {
      id: 'origen',
      titulo: 'El Primordial y los Eternos',
      sub: 'Antes de todo',
      parrafos: [
        'Antes de que el tiempo tejiera su primera hebra existía el Primordial: el que fue, es y será. Cuando su voluntad quiso descansar, dejó el peso de la Existencia en manos de sus hijos, los cuatro Eternos.',
        '## Los cuatro Eternos',
        'Vida, la eterna de los inicios, que hace crecer todo lo que empieza. Muerte, a la que los mortales llaman Fin, que da descanso. Orden, que da forma a las leyes y a la materia. Y Caos, que es la energía misma: el cambio que nunca se detiene.',
        '## Los Eternales',
        'Cada Eterno tuvo hijos: los Eternales, sembrados en las esferas del mundo para guardar el equilibrio. Cada uno lleva en el pecho una gema, un cristal cincelado con la esencia y la sangre de su Eterno.',
        '## La Caída',
        'Vida amó tanto a sus criaturas que no soportó la idea de dejarlas ir. Ese amor se torció en hambre de retener, y Vida se rebeló contra sus hermanos. Desde entonces quedan los Tres fieles: Muerte, Orden y Caos.',
        'Vida no odia. Ama sin saber ya distinguir el cuidado de la posesión, y en algún rincón de su ser, cada vez más enterrado, todavía siente vergüenza de lo que causa.',
        'Sus Eternales se corrompieron con ella. Unos fuerzan la vida donde no debe estar: muertos que caminan, quimeras de carne remendada. Otros, muy pocos y casi olvidados, intentan devolver la vida verdadera. Todos cargan la misma sangre enferma. La diferencia no está en el cristal, sino en lo que cada uno elige hacer con el dolor que el cristal le transmite.'
      ]
    },
    {
      id: 'lluvia',
      titulo: 'La Gran Lluvia',
      sub: 'Libro, Episodio 0',
      parrafos: [
        'Aether’Num, el mundo que una vez alzó un solo cántico al Primordial, quedó partido entre órdenes fanáticas, sectas, tribus perdidas y desterrados. Los Tres, lejos en el cosmos, hicieron un pacto: derramar sobre los mundos heridos una parte de su propia esencia.',
        'Su poder se condensó como nubes en el vacío y cayó. Aquella noche llovió como nunca: sangre y plata sobre toda la tierra. Los que alzaron las manos al cielo entendieron el propósito de la tormenta y aceptaron su nueva misión.',
        'La lluvia no cayó igual en todas partes. Cada pueblo atrajo la sangre del Eterno al que ya se parecía, como si la sangre supiera dónde caer.',
        '## Lunaria, hijos de la Muerte',
        'Elfos de los bosques altos, donde la luna se ve más grande que en ningún otro lugar. La sangre de Muerte cayó sobre ellos como plata líquida. Aprendieron lo que ningún otro pueblo comprendió tan bien: que dar descanso no es crueldad, sino el regalo más hondo para algo que sufre. No destruyen a los muertos: los liberan.',
        '## Desterrados, hijos del Orden',
        'Humanos que vieron caer sus reinos bajo raíces que no dejaban de crecer o bajo la marcha de sus propios muertos. En la sangre de Orden encontraron lo que la pérdida les quitó: un camino en medio de la ruina. Su luz revela la mentira y los puntos débiles, y también oculta: pliega la mirada del que caza.',
        '## Hijos del Caos',
        'Orcos, gnolls y félidos de los desiertos y las montañas, donde sobrevivir siempre fue adaptarse o morir. Su magia es feroz e imposible de prever. Contra la corrupción de Vida, que quiere que todo crezca para siempre igual, el Caos es veneno perfecto: nada en ellos se queda quieto el tiempo suficiente para ser devorado.',
        '## Los Poseídos',
        'No toda la sangre que cayó fue pura. Donde la esencia enferma de Vida se coló junto a la de sus hermanos, los hombres no recibieron un don, sino un hambre: negar la muerte a toda costa. Así nacieron los primeros nigromantes. No odiaban la vida; amaban demasiado para dejarla ir.',
        '## La plaga',
        'En la Forja de los Persecutores arden llamas de un verde muerto. Sus autómatas se infiltran en los reinos como juguetes y mascotas adorables, sin culpa ni lealtad, con una sola orden del Rey Caído: capturar a los desterrados y arrancarles la luz del corazón.',
        'Y bajo la metrópolis caída, la lluvia despertó corrientes prohibidas. Los muertos se alzaron, llamados por una voz que no les deja recordar quiénes fueron.',
        'Esa es la tragedia más honda de Aether’Num: los nigromantes y los Lunaria son dos respuestas opuestas a la misma pregunta, qué hacer frente a la muerte, nacidas del mismo cataclismo y condenadas a chocar.'
      ]
    },
    {
      id: 'eternales',
      titulo: 'Los cuatro Eternales',
      sub: 'La campaña',
      parrafos: [
        'Uno por cada Eterno, y los cuatro corrompidos: los de Vida, por su madre; los demás, por manos mortales que aprovecharon el desorden. Cuatro bandas, cada una por su lado y sin saber de las otras, fueron a su encuentro.',
        '## Iskar, del Bosque Nocturno',
        'Eternal del Orden, guardián de un bosque que fue hogar de sabios. Ya no oye a su padre: oye a los conspiradores, que le hablan cada día, y repite sus órdenes con una voz que todavía suena a justicia. Annia y los desterrados rompieron ese susurro y se llevaron el Cristal del Orden.',
        '## Brahma, del Oasis',
        'Eternal de la Muerte. El único lugar donde aún crece algo, y donde ya nada termina: ni el dolor ni el cansancio. Sadash y los Lunaria le devolvieron su trabajo y se llevaron el Cristal del Jardín.',
        '## A’tar, de las Forjas',
        'Eternal del Caos, encadenado por el Rey Caído: su fuego derretía y animaba el metal de los Persecutores. Desbordado, ya solo fundía. Pip y los suyos lo apagaron y se llevaron el Cristal de la Forja. Pero al apagarse A’tar, los Persecutores oyeron una voz nueva que les ordenaba capturar a todo el que hubiera recibido la lluvia.',
        '## Tarh Akh, de las Catacumbas',
        'Eternal de la Vida. Antes fuente de fertilidad, hoy de podredumbre: quiere dar vida incluso a lo que debe volver al polvo. Luh y los Reanimados lo enfrentaron y se llevaron el Cristal del Retorno. El nigromante Aj’Khul, consejero del rey y amante de la reina muerta, escapó entre la niebla.',
        '## Derrotar no es matar',
        'Ningún Eternal murió. Las bandas rompieron lo que los tenía presos y se llevaron sus gemas, que siguen enfermas.',
        '## La bendición de los que piden ayuda',
        'Con los cuatro cristales reunidos quedó claro que aún había esperanza: una ninfa capaz de usar la magia de la Vida con su propósito original y un joven ingeniero capaz de construir máquinas distintas de las de la Forja. Quien clama por ayuda recibe la bendición de su Eterno, a veces a través de alianzas que nadie esperaba.'
      ]
    },
    {
      id: 'alianza',
      titulo: 'La Alianza',
      sub: 'Libro, Episodio II',
      parrafos: [
        'Tiempo después, los desterrados huían por el bosque con los Persecutores detrás: un clic metálico que no se apuraba porque no lo necesitaba. Annia plegó la luz sobre el grupo; Thiana reveló un sendero oculto entre las raíces; Auram cargó a Axel; Erem los llevó hasta el río. Las máquinas no entraron al agua, pero tampoco dejaron de seguirlos por la orilla.',
        'Desde un claro, Axel vio un resplandor plateado: cientos de Lunaria luchando en un valle contra una marea de muertos, mandada por una figura envuelta en luz verde y enferma. El flanco izquierdo se rompía.',
        '—No es nuestra guerra —dijo Axel. —Sí lo es —respondió Thiana.',
        'Bajaron. Annia levantó un muro de luz frente a la línea rota de Delem; Thiana trazó en el aire los puntos débiles de cada cuerpo para que las lunas de hueso supieran dónde golpear. Seluah sintió por primera vez en la historia de su pueblo una magia ajena entrelazarse con la suya. Se decía que Muerte no camina con Orden. Esa noche caminaron juntos.',
        'En plena batalla, Delem descubrió algo que ningún anciano sabía: pidió a un herido que descansara, no que muriera, y la sangre dejó de manar. No era curación, pero era su pariente más cercano.',
        'El nigromante, perdiendo, fundió a sus propios caídos en una quimera de ocho cuerpos y tres rostros. Thiana iluminó sus costuras; Annia cegó sus tres caras; Seluah hundió su luna en la unión débil y su magia no atacó: preguntó a cada alma si quería descansar. Las ocho dijeron que sí. El nigromante se deshizo en la niebla jurando que Vida no permitiría que aquello terminara ahí.',
        'Entre los cuerpos, por fin en paz, Erem de los Desterrados estrechó la mano de Seluah de los Lunaria. Muy lejos, Muerte y Orden sintieron que sus magias se habían tocado sin que ellos lo planearan. Así nació, sin ceremonia, la primera Alianza de Aether’Num.'
      ]
    },
    {
      id: 'sepultado',
      titulo: 'El Bosque Sepultado',
      sub: 'Libro, Episodio III',
      parrafos: [
        'Cuando aquellas ocho almas se liberaron, Vida las sintió partir. No sintió rabia, sino un dolor tan hondo que por un instante volvió a ser quien había sido. Y en ese instante de claridad comprendió que sus Eternales eran las dos mitades de su alma: la que todavía amaba lo suficiente para dejar partir, y la que amaba demasiado para soltar.',
        '## Ül Dar',
        'En un valle que casi ningún mapa registra, donde la luz llega verde y dorada como bajo el agua, vive Ül Dar, Eternal de la Vida. La corrupción también lo alcanzó, pero en su soledad el hambre se dobló hacia dentro y se volvió una misión: devolver la vida verdadera, no la cáscara de un muerto que camina.',
        'Su rito necesita un cuerpo recién caído, las raíces blancas más antiguas del bosque y su propio cristal sobre el pecho del difunto, que no ordena, sino que pregunta: ¿quieres volver? ¿De verdad lo quieres? Si el alma duda, el rito falla. En siglos lo había logrado tres veces.',
        '## Yrving',
        'Un cazador herido, huyendo de los Segadores, cayó muerto al borde del Bosque Sepultado con el nombre de su hija en los labios: se la habían llevado. Ül Dar hizo el rito, sin saber si debía, y Yrving volvió, pero con una determinación tan afilada que dolía tocarla.',
        'Buscaron a la niña durante semanas. Ül Dar, que siente el pulso de todo lo vivo, no encontró nada: quien se llevan los Segadores deja de existir para cualquier magia. —No está muerta —dijo—. Si lo estuviera, lo sentiría.',
        'Yrving se fue una noche, con su arco y una sola pregunta para cada enemigo: ¿sabes a dónde van los que ellos se llevan? Nadie, hasta ahora, ha sabido responder.'
      ]
    },
    {
      id: 'vastagos',
      titulo: 'La ninfa y el constructor',
      sub: 'Libro, Episodio III',
      parrafos: [
        '## Lyla',
        'Tres estaciones después llegó una ninfa: Lyla, de una estirpe más antigua que la lluvia, hija menor de Vida desde antes de la Caída. No venía a ser salvada. Venía por amor a la magia pura y para entender cómo alguien podía practicarla sin caer en el hambre.',
        '—Tu magia no suena rota —le dijo a Ül Dar—. Suena triste. Se quedó como su contrapeso: donde él dudaba, ella empujaba. Juntos devolvieron la vida a un pájaro caído. Antes Ül Dar solo tenía una pregunta para ofrecer; ahora las almas tenían también un motivo para responder que sí.',
        '## Tilos',
        'En las ruinas de Forjaris, el reino de los artesanos donde la corrupción convirtió las herramientas en los primeros Segadores, trabajaba el último de su estirpe: Tilos, de dieciséis inviernos. Intentaba construir un núcleo para una máquina que no cazara. Una tubería mal calculada estalló y su corazón se detuvo.',
        'Lyla sintió esa muerte como una cuerda que se rompe. Forjaris estaba a días de distancia, lejos de las raíces blancas. —Yo llevo la raíz hasta él —dijo—. Hazlo a través de mí. Con las manos hundidas en la tierra, fue el puente: un hilo dorado cruzó bosques y montañas hasta el pecho del joven. Su alma dudó, no por cansancio, sino por furia de preguntas. Quiero volver. Tengo que entender.',
        '## Los Vástagos',
        'Tilos siguió el hilo hasta el Bosque Sepultado y vio lo que nadie había pensado: un Segador funciona con Vida corrompida como combustible y preserva devorando. Con Vida pura como motor, una máquina no tendría que devorar nada.',
        'Así nacieron los Vástagos: cuerpos mecánicos que alojan por un tiempo a las almas que dudan en el umbral, sin obligarlas a nada. —Mis Vástagos preguntan primero, igual que tu rito. Construiré exactamente lo contrario de lo que mató a mi gente, o no construiré nada.'
      ]
    },
    {
      id: 'encuentro',
      titulo: 'El encuentro',
      sub: 'Libro, Episodio IV',
      parrafos: [
        'Cruzando un bosque quemado, Yrving se topó con una figura menuda, del tamaño de una niña, de metal pulido con vetas doradas que latían como si algo respirara debajo. Llevó la mano al arco. —No hace falta —dijo ella—. Solo camino.',
        'Era una Vástago: un alma que no sabía si quería volver a un cuerpo. Su voz sonaba a dos voces a la vez, una metálica y otra cálida, casi infantil. Yrving, que llevaba años sin compañía, no la ahuyentó. Caminaron juntos dos semanas.',
        '—Tengo recuerdos —le dijo una noche junto al fuego—. Un lugar. Alguien que me buscaba, creo. Pero se sienten lejanos. —¿Tú volviste? —preguntó, y a Yrving se le cerró la garganta sin saber por qué.',
        'La última noche ella decidió: no volvería a un cuerpo todavía, pero tampoco caminaría sin rumbo. Iría a Forjaris, con el constructor que cree que los Vástagos pueden ser algo bueno. Levantó una mano hacia el rostro de Yrving y se detuvo justo antes de tocarlo. —Espero que la encuentres. Sea lo que sea.',
        'En Forjaris, Tilos la recibió sin levantar la vista del trabajo: —Aquí nadie te va a preguntar quién fuiste. Solo qué quieres ser ahora.',
        'Varias jornadas al sur, en una posada que olía a cerveza rancia, Yrving desenrolló un contrato nuevo: algo que no dejaba de moverse aunque le faltaran las piernas. En la última línea, el noble mencionaba a un joven constructor de Forjaris. El camino, parece, pasa por ahí de todos modos.'
      ]
    },
    {
      id: 'lugares',
      titulo: 'Lugares',
      sub: 'El mapa',
      // El mapa de Oscar (Gemini, sin letras): los nombres los pone el juego.
      // x / y en % de la imagen; el texto de cada punto es el párrafo que
      // sigue a su «## nombre» de abajo.
      mapa: 'assets/cronica/mapa.webp',
      puntos: [
        { nombre: 'Bosque Sepultado', x: 49, y: 15 },
        { nombre: 'Thurbalam', x: 79, y: 21 },
        { nombre: 'Ilvenhal', x: 63.5, y: 30 },
        { nombre: 'El Oasis', x: 22.5, y: 46 },
        { nombre: 'Bosque Nocturno', x: 45, y: 50 },
        { nombre: 'Valle de la Alianza', x: 75, y: 47 },
        { nombre: 'Las Forjas', x: 24, y: 71 },
        { nombre: 'Forjaris', x: 43, y: 77 },
        { nombre: 'Solaria', x: 84, y: 60 },
        { nombre: 'Las Catacumbas', x: 70, y: 74 }
      ],
      parrafos: [
        'Toca un lugar del mapa para leer sobre él.',
        '## Bosque Nocturno',
        'Antiguo hogar de sabios, hoy escondrijo de bestias, bandidos y conspiradores. Lo guardaba Iskar, el Eternal del Orden. Por él huyeron los desterrados hasta el río.',
        '## Valle de la Alianza',
        'Al otro lado del río, donde los Lunaria luchaban contra la marea de muertos. Allí Erem y Seluah se dieron la mano y nació la primera Alianza de Aether’Num.',
        '## El Oasis',
        'El único lugar donde aún crece algo en medio del desierto de los Hijos del Caos; desde hace milenios da descanso a los afligidos. Lo guardaba Brahma.',
        '## Las Forjas',
        'Dominio del Rey Caído, el hombre que se condenó a la soledad. Allí se fabrican los Persecutores entre llamas verdes, y allí ardía A’tar, encadenado.',
        '## Forjaris',
        'Reino de artesanos e ingenieros, hoy en ruinas. Allí nacieron los primeros Segadores, y allí Tilos construye lo contrario.',
        '## Las Catacumbas',
        'Bajo la metrópolis caída, donde los muertos se alzaron con la lluvia. Dominio de Tarh Akh.',
        '## Bosque Sepultado',
        'Un valle escondido entre los montes, un paso por debajo del mundo, de raíces blancas y luz verde y dorada. Ni los Segadores se atreven a cruzar su linde. Hogar de Ül Dar.',
        '## Thurbalam',
        'Los bosques altos de los Lunaria, donde la luna se ve más grande y más cerca que en ningún otro lugar.',
        '## Ilvenhal',
        'Los archivos donde estudió Annia, y donde leyó por primera vez sobre los Lunaria.',
        '## Solaria',
        'La orden a la que sirvió Thila en vida; su templo del sol se hunde en la niebla, junto a la metrópolis.'
      ]
    },
    {
      id: 'personajes',
      titulo: 'Quiénes son',
      sub: 'Los nombres',
      parrafos: [
        '## Desterrados',
        'Annia, la aprendiz que duda y luego se atreve; su luz oculta. Thiana, impulsiva y luminosa; su luz revela. Axel, el vigía, el más joven. Erem, el maestro de pocas palabras. Lydia, la sabia que enseña. Auram, herrero y defensor.',
        '## Lunaria',
        'Sadash, la guardiana. Delem, la vanguardia joven que aprendió a calmar a los vivos. Seluah, el oráculo de la calma imposible. Fälum, el consejero de voz de muchedumbre. Lirhym, la reina. Y los espíritus acompañantes, enviados por la diosa lunar.',
        '## Oxitrón',
        'Pip, que finge ser juguete. Kaw, Krag, Brawl, Krox, y Kratox, el único que explica a los prisioneros por qué se los llevan.',
        '## Reanimados',
        'Luh, cuyo amor nunca volvió de la muerte. Vyla, la primera en levantarse entre los escombros. Gurh, la última de su pueblo en caer. Zabar, que vive para vengar a su hija. Thila, que recuerda los ritos de Solaria pero no a su amo.',
        '## Mercenarios',
        'Yrving, el cazador que volvió de la muerte, con Ceniza a su lado. Lyla, la ninfa de las luciérnagas, con Lis, la verdadera vida. Tilos, el último de Forjaris, con Chispa.',
        'Yun, acróbata de las seis nieblas, y Zhin, el encantador de ratas, guardan cada uno un secreto que esta crónica no cuenta. Errante, el guardián de la puerta, todavía no ha dicho de dónde viene.'
      ]
    }
  ]
};
