# Guitar Studio 12.3 — Practice & Languages

Basado en 12.2. Cambios de presentación limitados al área de Práctica, el título de Acordes y el menú de Preferencias de la cabecera. El selector de tema está dentro del engranaje de Preferencias. Español por defecto; English y 日本語 disponibles. El idioma se cambia sin reiniciar y se guarda en localStorage cuando el entorno lo permite. Se traducen las principales páginas, controles, diálogos y mensajes habituales (343 entradas de diccionario, más reglas dinámicas). Los nombres de acordes, modelos, datos de proyectos y símbolos musicales siguen siendo independientes del idioma. Algunos mensajes de error técnicos de las dependencias pueden continuar en su idioma original. El contenido de los PDFs exportados no ha sido localizado al japonés; la pantalla de exportación sí. No se añade ninguna dependencia.

Práctica: tarjetas de acorde actual/siguiente, pulsos, flechas de rasgueo más grandes, leyenda y distribución adaptada a ventanas de portátil. El patrón no guardado no se presenta como detectado. Se conserva la edición por compás y la recuperación de ajustes. Se mantiene el Audio HQ automático de 12.2.

**Verificación:** tests Node (digitaciones, armonía, proyectos, formas e idiomas), sintaxis de los JS/MJS, comparación binaria de 14 archivos de motores originales, navegación en Chromium con análisis y backend simulados (ES, EN, JA, cambio de tema, edición de rasgueos, diálogo de escucha, editor PDF). No se comprobó persistencia tras reiniciar la app nativa; tampoco el micrófono, los modelos reales ni la compilación de macOS. Las capturas de prueba usan datos sintéticos y el rasgueo fue editado manualmente. Conservar respaldo del proyecto 12.2 y de la biblioteca.

**Compilar:** descomprimir y subir el contenido de la carpeta Guitar_Studio_12_3, incluida `.github`, a la raíz de tu repositorio. Ejecutar Actions → Build Guitar Studio Intel → Run workflow. Descargar el DMG si la compilación termina correctamente.

## Documentación de 12.2 y anteriores

# Guitar Studio 12.2 — Shapes & Workspace

Versión basada en 12.1 para Mac Intel. Las páginas Acordes, Canciones, Afinador, Editar acordes y Exportar PDF ahora se muestran dentro del área principal. Práctica permanece integrada, con Audio HQ automático y rasgueos editables. El reproductor permanece abajo. Shapes añade círculo de quintas, tipos de acorde, búsqueda, digitaciones, escucha sintetizada, identificación por seis trastes, notas por cuerda y favoritos permanentes. Las alternativas de capo y los acordes de la canción están en pestañas independientes. Los favoritos de Shapes nuevos se guardan en `global/shapes.json` y se incluyen en la exportación/importación de biblioteca `.gstudio`; no incluyen audio. Los archivos de proyecto existentes siguen siendo compatibles. El PDF de acordes en orden usa nombres por defecto; los diagramas siguen siendo opcionales. Los motores BTC, CREMA, Hybrid y Smart Harmony no se alteran. No se incorporan dependencias nuevas.

**Compilar:** subir el contenido del proyecto a GitHub y ejecutar Actions → Build Guitar Studio Intel. El flujo mantiene las dependencias y preparación de la 12.1. Conservar respaldo del ZIP anterior y la biblioteca `.gstudio` antes de actualizar. Pruebas JS y de interfaz Chromium con análisis y backend simulados; pendiente compilación nativa, micrófono y audio real de macOS. Las digitaciones son propuestas algorítmicas, no verificación física de ejecución. Las formas adicionales de Shapes no amplían el vocabulario de los modelos neuronales. Las funciones de escucha reproducen tonos sintetizados, no grabaciones de guitarra.

## Documentación anterior (12.1 y precedentes)

# Guitar Studio 12.1 — Practice Flow & Smart Save

Proyecto fuente para Mac Intel, basado en 12.0. No contiene un DMG compilado. Los archivos BTC, CREMA y HybridCore se mantienen byte a byte.

## Uso
- Sesión: la letra del acorde activo queda anclada mientras disminuye el bloque y se desvanece al finalizar. Los acordes anteriores no permanecen en pantalla.
- Práctica: vista integrada en la ventana principal con acorde actual/siguiente, pulso, rasgueos editables por tiempo y contratiempo, apagados y acentos. Los patrones detectados son sugerencias, no transcripción fiable de la dirección. Se guardan por canción; se puede editar cada compás, copiar un patrón a toda la canción o volver a analizar los ataques manualmente. Reproductor inferior único para velocidad, navegación y A–B. Al salir se restaura la velocidad y el bucle de Sesión anteriores, conservando la posición actual.
- Audio HQ: activación automática de Signalsmith en Práctica o cuando la velocidad difiere del 100%; al volver a Sesión al 100% se usa la ruta directa. Si falla la carga, se conserva la reproducción normal con corrección de tono del sistema. No hay botón HQ. El AudioWorklet y su latencia no se han probado en WKWebView/macOS.
- Se eliminó la transcripción de arpegios y su exportación MIDI/CSV, TabCNN, su worker, su modelo y su descarga en el script de preparación. Basic Pitch sigue disponible para escuchar acordes; las herramientas de digitaciones del Chord Studio se conservan.

## Biblioteca y proyectos
- Los análisis y ajustes se guardan de forma automática mediante el almacenamiento nativo local ya existente (`practice-v1`, dentro de Application Support). Se conserva el mismo identificador de la app y no se elimina la biblioteca de 12.0.
- Nuevas canciones: no se escribe una copia del MP3/WAV. El identificador deriva del contenido (hash SHA-256 por bloques, compatible con versiones anteriores); cambiar el nombre no obliga a analizar otra vez. En la biblioteca se puede abrir el archivo original, eligiéndolo cuando no esté disponible en memoria; se verifica su identidad. Las copias antiguas de audio no se eliminan automáticamente. El audio original debe conservarse aparte; esta versión no guarda un enlace persistente a una ruta arbitraria de macOS.
- Canciones → Exportar canción / Exportar biblioteca: crea un archivo JSON compacto `.gstudio` en Descargas con resultados, correcciones, voicings, BPM/compás, pulso, capo, vista, volumen, posición, velocidad, bucles y rasgueos. No incluye audio ni modelos. El tamaño depende de la canción. Exportación de biblioteca también guarda preferencias globales. Límite de archivo de intercambio: 64 MB. Se conservan las preferencias existentes si la biblioteca de destino ya contiene proyectos.
- Importar .gstudio: valida el formato y conserva los proyectos que ya existen para evitar sobrescribir ediciones. Reabre el mismo audio original para recuperar el proyecto sin volver a analizar. En un Mac formateado hay que restaurar tanto los archivos .gstudio como los audios originales.
- Limpiar caché: elimina solo las pistas instrumentales derivadas (también las antiguas) y la memoria temporal de análisis. No elimina modelos neuronales, proyectos, ajustes ni audios originales. Las pistas ya abiertas en memoria pueden continuar sonando hasta cerrar la canción. Los modelos que no estén instalados todavía necesitan la descarga inicial prevista por la aplicación anterior.
- Reanalizar canción: acción explícita en Canciones; omite el resultado guardado y la caché temporal. Conserva ediciones y ajustes existentes; revisa las correcciones tras un nuevo análisis. Un fallo no sustituye el archivo guardado por un resultado incompleto. Si el resultado almacenado no es válido, pide reanalizar en vez de hacerlo automáticamente.

## Compilar
Descomprime y sustituye la raíz del repositorio con el contenido de la carpeta, incluyendo `.github`. Elimina del repositorio los archivos TabCNN de 12.0 si todavía están presentes. Actions → Build Guitar Studio Intel → Run workflow. Descarga el artefacto DMG si finaliza correctamente. Las dependencias se preparan durante la compilación. No se añade Python.

## Verificación
Pruebas Node de armonía, digitaciones y formato de proyecto. Prueba Chromium aislada con scripts y estilos reales, resultado musical simulado y backend simulado: cambio Sesión/Práctica, restauración de velocidad, edición de patrón y reapertura sin llamar al analizador, exportación de biblioteca, ausencia de escritura de audio duplicado. No se ejecutó Rust/Tauri ni Signalsmith ni inferencia neuronal real. Conservar 12.0 de respaldo hasta comprobar esta versión en el Mac.

# Guitar Studio 12.0 — código fuente experimental para Mac Intel

Incluye el proyecto 11.8 completo y las integraciones nuevas. No contiene un DMG ni las dependencias binarias descargables. Mantén respaldo de 11.8 y de tus datos.

## Cómo compilar
1. Descomprime el ZIP y sube el contenido de la carpeta Guitar_Studio_12_0 a la raíz del repositorio GitHub, incluyendo `.github`.
2. Actions → Build Guitar Studio Intel → Run workflow. El workflow ejecuta los tests, instala dependencias y prepara los modelos antes de compilar Tauri.
3. Descarga el artefacto `Guitar-Studio-Intel` si la compilación termina correctamente. El DMG se encuentra en el artefacto.

La compilación requiere Internet. No requiere Python/PyTorch para el uso. Los modelos BTC, CREMA y voz mantienen su mecanismo original de descarga en el primer uso, si no están en caché. TabCNN, Beat This!, Basic Pitch y Signalsmith se preparan durante la compilación. No se ha verificado la compilación con acceso real a npm/Hugging Face en este entorno.

## Novedades de 12.0
- Sin modificar los archivos de inferencia BTC y CREMA ni el algoritmo original de fusión. `Simplificar` usa la progresión de fusión anterior y la simplificación de nombres existente. Sin marcarlo, usa la nueva interpretación detallada. Las canciones con análisis guardado de versiones anteriores se vuelven a analizar la primera vez; se conserva la sesión guardada.
- Verificación armónica espectral (HPCP/HPSS de implementación propia), estimación de bajo y afinación, comparación de evidencias de CREMA y BTC. Se preservan cambios breves y se añaden heurísticas conservadoras para sus2, sus4 y séptimas. No se garantiza el reconocimiento de todos los acordes complejos; no se amplía el vocabulario original a novenas, oncenas o trecenas.
- Rasgueos: detección de ataques de la mezcla, cuantización a tiempos/contratiempos y flechas de práctica editables, con seguimiento del tiempo. No es detección fiable de dirección real ni aislamiento de guitarra.
- Arpegios: TabCNN GuitarProFX ONNX con CQT (fragmentos de hasta 30 s), Basic Pitch alternativo, lista de notas, modificación de cuerda/traste equivalente, eliminación, tablatura dinámica y exportación PDF/MIDI/CSV. Resultados estimados en afinación estándar, sin compensar automáticamente el capo. La inferencia real queda pendiente. No hay reconocimiento garantizado de toda la canción en TabCNN.
- Audio HQ: procesamiento experimental Signalsmith Stretch WASM/AudioWorklet integrado en el mismo reproductor. Corrige el cambio de tono producido por la velocidad; a 100% utiliza el audio directo. Si el motor falla intenta volver al reproductor normal. Latencia, calidad y compatibilidad WKWebView pendientes de pruebas.
- Reproductor unificado, Smart Pulse, Chord Studio, ambas vistas, escucha de acordes y modo oscuro de 11.8 conservados.

## Verificación local
- Pruebas de lógica heredadas (545 digitaciones), pruebas sintéticas de armonía con cambios de 100 ms, FFT y decodificación TabCNN; comprobación de formato PDF/MIDI; sintaxis JS/MJS.
- Chromium: cambio de interpretación con resultados armónicos inyectados, vista detallada y simple, detección de ataques sobre audio sintético, apertura de diálogos nuevos. No se ejecutaron modelos reales ni audio HQ.
- No se pudo acceder a npm desde este entorno (EAI_AGAIN); no se verificó la descarga de dependencias, compilación nativa de Rust/Tauri, inferencia ONNX real, micrófono ni precisión en canciones reales. Es un proyecto de prueba, no una versión certificada. Si falla la compilación conserva 11.8 y revisa el registro de Actions.

---

# Guitar Studio 11.8 — código fuente para Mac Intel

Proyecto Tauri 2 actualizado a partir del ZIP 11.6 original. No contiene un DMG compilado ni los modelos descargables; el workflow original genera el instalador. Conservar una copia de la 11.6 y sus datos antes de instalar.

## Cambios de 11.8
- Simple y Detallado comparten el lienzo de acordes. Cursor fijo al 23%; los segmentos vencidos desaparecen y la parte pendiente del acorde actual comienza en el cursor. No se cambian los tiempos armónicos.
- Detallado: diagramas numerados de acorde actual y próximo, luces de compás y progresión móvil inferior; respeta las posiciones elegidas y la opción de mostrar próximos acordes. Ambos temas.
- Reproductor único inferior, forma de onda, saltos y controles A–B desplegables. Se eliminan los recuadros redundantes de sección y ubicación.
- Smart Pulse: diálogo adaptable, controles de mitad/doble tempo, prevención de sobrescritura de un tempo corregido durante el análisis neuronal, y actualización del metrónomo si no se ha ajustado manualmente y no está en marcha. El modelo Beat This! no cambia.
- Escuchar acorde: diagrama SVG de la posición actual, nombre y capo; captura de cinco segundos con indicador de entrada y comparación de notas Basic Pitch. Se pausa la canción al abrir y se cierra el diálogo de práctica para no apilar ventanas. La cancelación detiene la captura. No es una evaluación en vivo ni de técnica.
- Chord Studio: grupos de capo 0–12 ordenados de menor a mayor, omite grupos sin resultados, tres sugerencias iniciales por grupo con opción de expandir; todas mantienen el mismo sonido objetivo en modo Todos los trastes. Conserva búsqueda fija, favoritos, filtros y escucha sintetizada.
- BTC, CREMA, fusión, worker de ritmo, módulos de voz y backend Rust idénticos al original por comparación de bytes. Conserva el identificador de la app.

## Compilación de DMG
1. Descomprime y coloca el contenido de Guitar_Studio_11_8 en la raíz de tu repositorio GitHub (incluyendo .github).
2. Actions → Build Guitar Studio Intel → Run workflow.
3. Al finalizar correctamente, descarga el artefacto Guitar-Studio-Intel y abre el DMG. El workflow prepara las dependencias y modelos; requiere conexión a Internet en compilación. No requiere Python ni Homebrew en el equipo de uso.

## Verificación de esta entrega
- Sintaxis de JavaScript/MJS y dos suites de pruebas Node: correctas (545 posiciones).
- Chromium con audio sintético y resultados armónicos inyectados: cursor fijo al cambiar el tiempo, controles A–B, ambas vistas, cambio de tema, mitad/doble BPM, ausencia de desbordamiento del diálogo, SVG de escucha, un solo diálogo, capo ordenado y filtro individual. Sin errores JS durante la prueba.
- No se compiló un DMG, ni se ejecutó el backend macOS/WKWebView, el micrófono físico o inferencia neuronal real. Las capturas son de la interfaz real con datos de demostración. La precisión del pulso y del reconocimiento requiere probar canciones reales en Mac.

---

## Historial de versiones anteriores

# Guitar Studio 11.2 — proyecto Tauri 2 (Mac Intel)

Actualización incremental de la versión 11.1 adjunta. Conserva la interfaz, el backend, los modelos y la fusión armónica de la versión anterior. No se han sustituido ni modificado los archivos de inferencia BTC/CREMA, el estimador de tempo existente o la continuidad armónica. La nueva lógica se encuentra principalmente en extra-core.js, extra-ui.js y extra.css. Se conserva el identificador de la app y el directorio de datos existente. Mantén un respaldo de 11.1 y de tus datos.

## Novedades
- Acordes: buscador por nombre, forma o sonido real; capo fijo 0–12; digitaciones por el mástil validadas por notas reales; filtros, inversiones, tríadas, favoritos, búsqueda inversa, vista previa sintetizada y selección del acorde actual. Los dedos sugeridos son orientativos y deben verificarse físicamente. Se usan trastes relativos al capo y máximo absoluto 22. No incluye Chords-db ni Tonal.js: usa un generador propio, por falta de acceso a npm en el entorno de desarrollo.
- Capo: recomendación global preexistente y acceso al nuevo buscador de posiciones. No cambia el capo al buscar variantes.
- Compás: estimación de periodicidad de acentos en los pulsos existentes, no modelo neuronal de compás. Si es incierto se solicita selección manual. Puede confundir metros relacionados (p. ej. 3/4 y 6/8); revisar el primer tiempo. No modifica acordes ni BPM originales. Clic sincronizado aproximado en el menú Audio.
- Audio: velocidad de 25–150% con preservación de tono del reproductor del sistema, navegación, A–B y repetición de compás. No incorpora Signalsmith Stretch, transposición independiente ni ecualizador en esta entrega.
- Práctica: repetición progresiva de fragmentos con objetivo de velocidad, estado y recuperación local por canción, ejercicio básico de arpegio generado (no transcripción). No incluye evaluación por micrófono ni Basic Pitch en esta entrega.
- Sin nuevos servicios, modelos ni instalaciones en tiempo de ejecución; la primera descarga de los modelos ya existentes sigue siendo necesaria cuando no están en caché. La separación de voz existente sigue siendo opcional, no se ejecuta por defecto.

## Compilar en GitHub (igual que 11.1)
1. Descomprime el ZIP y sube el contenido de la carpeta interior a la raíz de tu repositorio, incluyendo `.github` (archivos ocultos). No borres tu respaldo de la versión anterior.
2. En Actions, ejecuta manualmente **Build Guitar Studio Intel**. El workflow incluye las pruebas Node y `npm run build:mac-intel -- --ci`.
3. Si termina correctamente, descarga `Guitar-Studio-Intel`, descomprime el artefacto y abre el DMG. No hay DMG compilado dentro de este ZIP.

Alternativa en tu Mac: con Node, Rust y Xcode Command Line Tools ya instalados, `rustup target add x86_64-apple-darwin`, `npm install`, `npm run build:mac-intel`. La ruta del DMG es `src-tauri/target/x86_64-apple-darwin/release/bundle/dmg/`.

## Pruebas y límites
- `node tests/pro.test.cjs` y `node tests/extra.test.cjs`: pruebas de lógica; 545 posiciones verificadas en diferentes acordes y capos.
- Chromium aislado: apertura y cierre de cuatro ventanas, búsqueda G con capo 2, sin errores JavaScript en esa prueba. No es una prueba del backend Tauri ni de la inferencia real.
- No se ha compilado macOS/DMG ni probado WebKit, reproducción de canciones reales, seguimiento de bucles o compás con grabaciones reales. Comprueba en tu Mac y conserva 11.1 antes de sustituirla.

## 11.3 — Integraciones experimentales
Proyecto fuente. Antes de Tauri, `npm run prepare:pro` copia las dependencias de Signalsmith Stretch 1.3.2, Basic Pitch 1.0.1 y ONNX Runtime Web 1.22, empaqueta Basic Pitch con esbuild, y descarga y verifica por SHA-256 los dos modelos de ritmo de la conversión small0 de Beat This! (unos 15 MB). Esto requiere Internet durante la compilación, no durante el uso de estas herramientas una vez empaquetadas. Los motores anteriores conservan su procedimiento de instalación original. No instala Python ni Homebrew. Si falla la descarga/compilación, Actions marca error en lugar de producir un instalador incompleto. Los binarios nuevos no están incluidos en este ZIP: no se pudieron descargar desde el entorno de creación.

- Compás → Análisis rítmico avanzado: procesa la canción en un worker independiente, por ventanas con contexto. Marca pulsos y comienzos detectados. Si falla mantiene la estimación previa. El compás sigue siendo una estimación; el denominador no se deduce únicamente de comienzos de compás. No cambia los segmentos ni los modelos de acordes. La nueva cuadrícula es de sesión, no se persiste todavía.
- Audio → Aplicar audio: procesamiento de tono mediante AudioWorklet de Signalsmith, EQ de una banda. La velocidad continúa usando la función del reproductor nativo con conservación de afinación. La transposición del audio es independiente de los diagramas (estos siguen en el tono original). Restaurar original activa el bypass. No se verificó aún latencia ni el comportamiento de WKWebView.
- Práctica → Comprobar acorde con micrófono: graba cinco segundos y compara las clases de altura estimadas por Basic Pitch con el acorde actual y el capo. No puntúa ritmo, técnica ni digitación; no es evaluación en vivo. La entrada debe estar aislada. La grabación no sale del dispositivo. Requiere autorización del micrófono.
- Las herramientas están en las ventanas actuales. No se ha ejecutado inferencia de los nuevos modelos, probado el AudioWorklet ni compilado DMG en macOS. Pruebas locales: sintaxis JavaScript, 545 digitaciones y comparación byte a byte de módulos neuronales existentes. Conservar 11.2 de respaldo.

Fuentes y licencias: https://github.com/CPJKU/beat_this (MIT); conversión https://huggingface.co/nilsbc/beat-this-onnx (MIT), https://github.com/Signalsmith-Audio/signalsmith-stretch (MIT), https://github.com/spotify/basic-pitch-ts (Apache 2.0). Revisar licencias antes de redistribuir. El código de integración es experimental.

La prueba visual de 11.3 en Chromium no pudo completarse porque la política del entorno bloqueó el acceso a localhost y a archivos locales. No se afirma que las nuevas ventanas se hayan probado. Los tests de acordes heredados y la comprobación de sintaxis sí pasaron.

## 11.6 — revisión de la versión 11.4
- Pulso compacto, sin numeración sobre los bloques ni sobre los puntos. El acorde actual y los siguientes mantienen sus coordenadas mientras dura el acorde; el cursor avanza y la ventana se actualiza al cambiar de acorde.
- Player Pro retirado. Se conserva el reproductor habitual, volumen, velocidad, saltos y A–B.
- Practice Studio: acordes del fragmento en orden, resumen de velocidad y repeticiones, sin gráfico de etapas. Arpegios y comprobación de notas por micrófono dentro de Más herramientas.
- Se preservan los archivos de reconocimiento de acordes, Chord Studio, capo y análisis rítmico. La configuración del proceso de compilación y sus dependencias se conservan; el procesamiento de transposición de Player Pro ya no tiene interfaz activa.
- Pruebas locales: sintaxis JS, pruebas musicales y 545 digitaciones, interfaz Chromium con audio y análisis de prueba (no inferencia neuronal real). La compilación DMG sigue siendo responsabilidad del workflow de macOS.

## 12.5 — Edición visual y biblioteca adaptable

- Acordes: diseño adaptable al ancho real del Main Workspace, círculo de quintas sin solapamientos.
- Editar acordes: pulsa una aparición para abrir un diálogo, revisar su SVG, cambiar el nombre y elegir una digitación. La digitación se guarda para ese intervalo y capo; no altera las demás apariciones.
- Se retira el separador de cuatro pistas y sus archivos. Al iniciar se intenta retirar exclusivamente sus antiguos modelos y cachés, no el audio instrumental de Spleeter. El runtime ONNX sigue siendo necesario para los motores existentes.
- Quitar voz sigue en el reproductor, con panel lateral.
- Se conserva el identificador de aplicación y la biblioteca existente.


## 13.0 — Professional Edition · Gary Castro
- Sesión conserva Simple y Detallado; Concentración es una tercera vista opcional con acordes actual y siguiente, digitación y pulso.
- Preferencias: español por defecto para instalaciones nuevas; inglés y japonés; apariencia de sistema, paneles plegables, cuenta regresiva y velocidad progresiva. Se guardan en el almacenamiento nativo, no solo en localStorage (el puerto interno cambia).
- Edición: Deshacer/Rehacer de correcciones y posiciones de acordes, hasta 60 operaciones por canción durante la sesión; Cmd/Ctrl+Z y Cmd/Ctrl+Shift+Z en el editor. Espacio reproduce/pausa y flechas saltan 5 segundos fuera de controles de texto y diálogos modales.
- Práctica: opcionalmente cuenta regresiva de un compás antes del inicio manual; el aumento de velocidad se aplica tras N repeticiones A–B completas. Salir restaura ajustes de Sesión.
- Canciones: Continuar última sesión abre el proyecto más reciente; si el audio original no está disponible, seleccionar el archivo correcto (identificación por contenido). No reanaliza.
- Guardado automático configurable; desactivarlo omite el guardado diferido, pero se guarda al cambiar canción, cerrar y al respaldar. Guardar sesión permite escribir de inmediato.
- Respaldo local diario (mientras la aplicación esté abierta): un archivo backup.json con biblioteca .gstudio, sin audio, hasta 64 MB. Preferencias permite crear y exportar el último respaldo. Importar .gstudio desde Canciones para recuperar; no sobrescribe proyectos existentes. Exportar el respaldo a un disco externo antes de formatear.
- El límite de caché afecta instrumental.wav de derived-v1, no archivos de modelos ni proyectos ni copias heredadas. Se eliminan los instrumentales más antiguos según modificación. El tamaño de ventana se guarda al redimensionar, se recupera con límites de seguridad al iniciar.
- Optimizaciones: capa de forma de onda precalculada, no redibujar canvas de Sesión oculto, omitir render de práctica/detalle en pestaña oculta, liberar caché de análisis en memoria al cambiar canción, no reescribir análisis recuperado. No se han medido las mejoras de CPU/RAM en Mac.
- No se modifican archivos de motores BTC, CREMA, Hybrid, Smart Harmony, Beat This!, Basic Pitch o Spleeter. Tampoco se añade ningún plugin ni se reemplaza Signalsmith. El crédito Gary Castro es atribución dentro de la aplicación, no firma criptográfica de Apple.
- Validado con pruebas de lógica y Chromium con backend simulado y audio de prueba. Falta compilar y verificar backend Rust, almacenamiento, caché, micrófono, Signalsmith y precisión con canciones reales en macOS Intel. Las traducciones de mensajes técnicos de dependencias y PDF japonés siguen siendo limitaciones de la base 12.5.

## 13.1 — Refinamiento y ayuda

- Concentración conserva los dos diagramas y los pulsos; la barra azul se reemplaza por miniaturas de los próximos acordes. Pulsarlas desplaza el reproductor al tiempo correspondiente. Simple y Detallado permanecen sin cambios.
- Acordes: selector local de capo (0–12) y búsqueda por sonido real o forma relativa. No altera el capo de la canción. Los diagramas usan trastes relativos al capo; la escucha y las notas por cuerda representan el sonido real.
- PDF: tarjetas con editor modal de nombre, sección, exclusión y digitación. El borrador no modifica el proyecto. Los diagramas opcionales en la secuencia respetan las posiciones elegidas; por defecto se exportan nombres.
- Volumen: ganancia maestra compartida por reproducción normal, instrumental y ruta HQ, con fallback al volumen del elemento de audio cuando Web Audio no se inicializa. El metrónomo sigue siendo independiente.
- Ayuda: icono de interrogación en la cabecera (también F1), cinco capítulos consultables en el Workspace y manuales PDF locales en español, inglés y japonés. Los PDF se guardan en Descargas mediante el mecanismo de exportación existente.
- Crédito discreto en Preferencias: Gary Castro. No es una firma digital de Apple.

### Validación 13.1
`node --test tests/*.test.cjs` y `python tests/ui131_optional.py` (esta última prueba de desarrollo opcional necesita Playwright y Chromium; no son requisitos de la aplicación). Se comprobaron la señal RMS del audio de demostración al 100 %, 25 % y 0 %, el capo, el borrador PDF, la generación de un PDF real, la ayuda, y la navegación. Pruebas de interfaz con almacenamiento y guardado nativo simulados. Los manuales incluyen imágenes de la interfaz española con datos de demostración. No se compiló ni ejecutó la aplicación nativa en macOS; falta validar el comportamiento real de Signalsmith, Spleeter y el volumen en WKWebView. La traducción de los PDF musicales conserva las limitaciones de la versión anterior; los manuales de ayuda sí están traducidos.

## 13.2 — Concentration Flow, Strumming Coach y Tab Studio

- Concentración: miniaturas SVG en una escala temporal continua de 8.5 s (o zoom de sesión), anchos proporcionales a la duración, desplazamiento desde el reloj real del audio, clic para buscar, eliminación de acordes pasados. En intervalos muy breves se prioriza el nombre frente a un diagrama ilegible.
- Práctica: panel lateral con sugerencias (compás, tempo y ataques disponibles). Elige compás, sección estimada o canción completa; se requiere confirmación si se aplican varios compases. No es un detector exacto de dirección de púa. El analizador anterior y los ajustes manuales siguen disponibles.
- Tab Studio: editor manual de diapasón de 24 trastes, selector de notas sobre pentagrama y entrada numérica de tablatura; sincronización con la partitura, duración, silencios, acordes simultáneos, capo, alternativas de cuerda/traste, deshacer/rehacer. Para editar, selecciona un evento del score; para seguir componiendo, usa Añadir al final. Reproduce con timbre sintetizado, velocidad ajustable y repetición. El metronómo del panel es independiente. Importar acordes de canción crea un acompañamiento aproximado, cuantizado a semicorcheas, no una transcripción de melodía.
- PDF vectorial (pentagrama, tablatura o ambos), MIDI, MusicXML, TXT y .gstudio. La notación es básica y propia, sin alphaTab ni nuevas dependencias; técnicas como bend, slide y vibrato son anotaciones visuales, no efectos de audio o MusicXML completos. El título de los PDF musicales usa una fuente occidental y no admite todos los caracteres japoneses. No se promete compatibilidad completa con todos los editores de partituras.
- Biblioteca de composiciones independiente, global/tabs.json, sin audio duplicado; máximo 150 proyectos, 1000 eventos por proyecto y 3.8 MiB de JSON. Se incluye en exportaciones y respaldos de biblioteca y se importa sin sobrescribir existentes. Guardado automático configurable y guardado explícito.
- Ayuda: se añade un capítulo 06 y un apéndice al PDF existente en los tres idiomas.
- Los archivos de los modelos y de Spleeter no se modificaron. Los cambios del backend habilitan el almacenamiento de las composiciones y los formatos de exportación nuevos.

### Validación 13.2

Ejecutar `node --test tests/*.test.cjs` y, opcionalmente, `python tests/ui132_optional.py` (Playwright y Chromium de desarrollo). Las pruebas de UI usan datos de demostración y almacenamiento simulado; no son una prueba del backend nativo. Se verificaron entrada por las tres modalidades, deshacer/rehacer, temporización de la franja, sugerencias de rasgueo, guardado, exportaciones y cambio de idioma. La compilación, reproducción y almacenamiento nativos en macOS Intel deben verificarse.

## 13.3 — Precision & Acoustic Edition

- Regla superior de cambios de acorde sincronizada con el tiempo y el zoom, en Sesión y Concentración; clic para desplazarse. Se conservan las tres vistas.
- Análisis de ataques de rasgueo con Worker independiente, cancelación y progreso. El audio se convierte a mono 11,025 Hz antes de transferirlo al Worker. Las sugerencias no son una transcripción exacta de la guitarra. Smart Strumming Coach aplica por defecto a toda la canción, también admite compás y sección, conserva el patrón global y muestra el número de compases actualizados.
- Tab Studio: nombres de notas, octavas, intervalos, escalas, notas equivalentes, modo estudio sin añadir notas y quiz. Las notas muertas aparecen como X en TAB y con cabeza cruzada en pentagrama. H/P, slide, bend, vibrato, palm mute y let ring se anotan como técnicas; la interpretación y los intercambios MIDI/MusicXML de técnicas avanzadas son aproximados.
- Motor acústico local: únicamente Meta Steel Guitar v1.0.0 (CC0). `scripts/prepare-guitar.mjs` descarga 30 muestras de acero de la versión oficial (cinco por cuerda), convierte a AAC mono con ffmpeg durante la compilación y escribe un manifiesto. GitHub Actions instala ffmpeg si falta. El usuario final no necesita ffmpeg, Python ni conexión a internet para reproducir estas muestras. Si la descarga o la conversión falla, la compilación informa del error y no empaqueta un banco incompleto. Las muestras no están incluidas en el ZIP fuente: el acceso a la red del entorno de desarrollo está bloqueado. Se carga cada muestra según necesidad, con caché por contexto de audio. Las técnicas se aproximan mediante envolvente, filtro y modulación, no grabaciones específicas de cada articulación. Los archivos .mid siguen siendo exportables (programa GM acústica de acero).
- Ayuda integrada en español, inglés y japonés. Se eliminaron los tres PDF del manual y su botón de descarga; se mantiene la exportación de PDFs musicales.
- El ZIP se verificó con `node tests/*.test.cjs` ejecutado individualmente y `python tests/ui133_optional.py` (Chromium, datos de demostración, almacenamiento simulado, Worker ejecutado desde Blob de la fuente y muestras de audio sintéticas de prueba). Las grabaciones reales, la compilación macOS Intel y WKWebView no se han probado aquí. No se han medido velocidad ni consumo de memoria en el Mac.
- Para compilar localmente: instala ffmpeg antes de `npm run build:mac-intel`. Para GitHub Actions: sube el proyecto completo y ejecuta **Build Guitar Studio Intel**, que instala ffmpeg automáticamente si hace falta.


## Corrección de compilación 13.3 (manuales antiguos)
Si se actualiza un repositorio copiando los archivos encima de una versión anterior, los PDF retirados pueden seguir presentes. La compilación limpia exclusivamente `frontend/help/manual-es.pdf`, `manual-en.pdf` y `manual-ja.pdf` antes de las pruebas y al preparar los recursos. Para eliminarlos también del historial activo del repositorio, ejecutar `git rm -f --ignore-unmatch frontend/help/manual-es.pdf frontend/help/manual-en.pdf frontend/help/manual-ja.pdf` y confirmar el cambio. La ayuda integrada y la exportación de PDF musicales no se modifican.

## 13.4 — Practice Flow
- Concentración: cursor fijo al 45% y tarjetas de ancho temporal constante; la regla utiliza el mismo origen.
- Práctica: el audio usa conservación de tono nativa del reproductor, sin reconexiones HQ al pausar ni aplicar patrones. Signalsmith permanece disponible para velocidad alterada fuera de Práctica.
- Aplicación directa de rasgueos sin diálogo bloqueante; análisis separado de las correcciones guardadas. Preescucha solo cuando la canción está en pausa.
- Sin cambios en modelos, dependencias ni formatos de proyecto.

## 14.1 — Master Edition

- Las tres vistas de Sesión comparten ancla al 45 %, una escala temporal constante, bloques con duración real, y regla de cambios alineada. Las letras se desplazan con sus bloques; al terminar se retiran. No se recalcula el ancho según el tiempo restante.
- Smart Capo (Sesión): compara los trastes 0–12, valora dificultad de las formas y transiciones, y aplica solo cuando se elige. La puntuación es orientativa. Digitación inteligente (Práctica/Concentración): abre la tarjeta plegable del Tools Panel; una posición elegida se guarda por intervalo.
- Compás → Editor visual de pulso: selecciona marcas, corrige el tiempo, fija la fase y regenera la cuadrícula con BPM manual o Tap BPM. Los cambios se guardan sin alterar los acordes. Una edición de pulso impide que una inferencia anterior la sobrescriba.
- Editar acordes → Editar intervalo: define inicio/final y acorde relativo al capo; permite dividir, insertar una corrección o extender un acorde, escuchar el intervalo y deshacer. No modifica el resultado neuronal base.
- Práctica → Smart Loop: repite un compás o una sección estimada, con 3/5/10 repeticiones o sin límite. Mi progreso registra segundos en reproducción y evaluaciones orientativas completadas del micrófono; no guarda audio.
- Tab Studio: CAGED para tríadas mayores, copiar/pegar/duplicar compases completos sin eventos que atraviesen sus límites; importar MIDI de una pista melódica y MusicXML de una parte, con cuantización a semicorcheas. No admite importación multivoz, cambios de tempo/compás ni Guitar Pro. En una nota seleccionada, duración por cuerda permite que el bajo y la melodía tengan duraciones distintas. MIDI y MusicXML representan las duraciones, PDF las anota (no grabado polifónico avanzado). Técnicas acústicas aproximadas; el banco real se prepara en CI como antes.
- Ayuda integrada actualizada en ES/EN/JA. Sin nuevas dependencias. Se conserva el identificador de aplicación y el formato de proyectos. El informe se guarda dentro de las preferencias.

Validación: `node tests/master14.test.cjs` y los ocho conjuntos anteriores. Pruebas visuales opcionales `tests/ui140_optional.py` y `tests/ui134_optional.py` con Chromium, almacenamiento y audio de demostración. No son pruebas nativas de macOS ni una nueva evaluación de la precisión neuronal o calidad de grabaciones acústicas. Conservar el respaldo anterior antes de instalar. GitHub Actions: Build Guitar Studio Intel. 

## 14.1 — Professional Tab Edition
- Tab Studio: herramientas contextuales en panel derecho, tres modos, diapasón compacto, zoom, técnicas por iconos, añadir compás, vista previa y exportación PDF.
- Mezclador en el reproductor: volumen canción (mismo control que Vol.), notas/acordes, metrónomo y composición acústica (canales de ganancia independientes). Los tres últimos se conservan en preferencias locales. No es separación de instrumentos.
- Hammer-on/pull-off/slide se representan entre notas compatibles dentro de una línea de tablatura; las técnicas nuevas usan el motor de notación actual, no alphaTab. Algunas son anotaciones y no articulaciones acústicas fieles. La impresión se realiza desde el PDF exportado.
- Pendiente: afinaciones alternativas, selección múltiple y arrastre de notas, tresillos/puntillos, digitación PIMA, notación polifónica avanzada y comprobación nativa en macOS. No se han añadido dependencias. Pruebas opcionales de interfaz: `python tests/ui141_optional.py` (Chromium y Playwright, solo desarrollo).

## 14.2 — Lines Edition
- Sesión → Líneas: ocho tiempos musicales por fila, con los colores originales de los acordes y marcas de compás. Las duraciones se representan según la cuadrícula de pulsos detectados/corregidos; un acorde que cruza una fila continúa en la siguiente.
- El cursor azul avanza solamente por la fila activa, siguiendo el reloj de audio; al cambiar de fila se desplaza automáticamente la lista si es necesario. Pulsa un bloque para ir al comienzo de ese fragmento. La lista conserva las filas anteriores.
- En esta vista el ancho representa siempre ocho tiempos, por eso se ocultan los controles de zoom horizontal y de próximos acordes; siguen disponibles en las otras tres vistas.
- Se conservan capo, correcciones, diagrama actual, posiciones personalizadas y selección de vista por proyecto. Ayuda integrada en tres idiomas. Sin nuevas dependencias.
- Prueba: `node tests/lines142.test.cjs`. Prueba de interfaz opcional: `python tests/ui142_optional.py` (Playwright y Chromium; almacenamiento simulado). No sustituye la prueba nativa de macOS.

## 14.3 — Líneas adaptables y teclado de Tab Studio

- En Líneas: selecciona Auto, 8, 12, 16 o 24 pulsos por fila. Auto mide el ancho musical disponible (sin el margen de numeración), no el tamaño de pantalla; el ajuste se recuerda localmente. Al cambiar el número de pulsos, se recalcula la distribución, no el análisis ni la posición de audio.
- En Tab Studio / Componer: ← selecciona el evento anterior y → el siguiente; después del último, → deja la posición de inserción al final. Los campos de texto y selectores mantienen sus teclas normales. Las flechas en Tab Studio no desplazan el reproductor de canciones.
- Las pruebas opcionales de navegador requieren Playwright/Chromium, no son dependencias de la aplicación.

## 14.4 — Lines Edition

- Secuencia monocromática de altura completa, diagrama SVG plegable en Tools, mezclador Canción/Metrónomo y nombres de notas internacionales. La importación PDF experimental de 14.4 se retiró en 14.5.

## 14.5 — Chord Text Edition

- Líneas: «Alinear al pulso» alinea visualmente los límites de acordes que quedan a 0,30 pulsos o menos del tiempo entero más cercano, usando la cuadrícula existente. Conserva subdivisiones alejadas del pulso y evita colapsar notas cortas. Desactívalo para ver la posición exacta del análisis. Los límites de audio, cursor, análisis y correcciones permanecen en segundos originales; cerca de un cambio alineado, la posición gráfica puede diferir ligeramente del instante de cambio original.
- «Editar acordes» o clic derecho en un bloque abre un editor de su intervalo completo, incluso si cruza filas. Eliminar escribe N.C. en ese intervalo (sin desplazar el resto). Se guarda con las correcciones existentes y se puede deshacer en el editor de acordes. Los huecos explícitos quedan vacíos y se pueden volver a editar.
- Tab Studio > Edición > Agregar acordes: escribe `C Am F G` (un compás por acorde de forma predeterminada) o `C G | Am F` (cada grupo ocupa un compás, dividido en partes iguales compatibles con la resolución de semicorcheas). Puedes escoger duración individual si no usas barras. Acepta acordes e inversiones compatibles con la biblioteca y `N.C.` para silencios. La vista previa muestra los primeros cuatro sistemas y se agregan todos los eventos al final del proyecto, sin sobrescribir notas anteriores. La digitación se calcula con la biblioteca existente; no genera una melodía fingerstyle original. Las duraciones que requieran más de un valor de nota se descomponen en eventos, y el límite es de 1000 eventos por composición. Se respetan el compás y capo actuales. La importación de partituras PDF/MIDI/MusicXML y desde canción se retiró de Edición; se conservan la importación de proyectos .gstudio y las exportaciones PDF, MIDI, MusicXML y TXT. Se eliminan PDF.js y su preparación.
- Reproducción Tab: iconos SVG de reproducir/detener, velocidad y repetición conservadas. Metrónomo plegable, estado recordado localmente, sin detener el clic.
- Pruebas: `node --test tests/*.test.cjs`; `python tests/ui145_optional.py` (Chromium y Playwright opcionales para desarrollo). Capturas de Chromium con análisis y almacenamiento de demostración, no ejecución nativa en Mac. Pendiente build DMG Intel y verificación en WKWebView. Los motores neuronales y preparación de modelos se mantienen intactos.
- Si actualizas un repositorio por carga de archivos encima de la versión anterior, puedes eliminar `frontend/sheet-import-144.js`, `scripts/prepare-pdf.mjs`, `tests/sheet144.test.cjs` y `tests/ui144_optional.py`. No se usan en el nuevo build.

## 14.6 — Studio View

Nueva interfaz de Sesión con selector visual de cuatro modos (Simple, Detallado, Concentración, Líneas), accesible mediante flechas al enfocar el selector. Los botones de la barra superior abren y contraen los paneles laterales usando las preferencias existentes. Concentración incorpora un indicador del progreso del acorde, y el metrónomo muestra un indicador de actividad incluso plegado. Los tamaños se ajustan a la ventana; se mantienen la cuadrícula monocromática, las ediciones no destructivas, el mezclador de dos canales y el editor de acordes por texto. No se modifican los modelos ni el procesamiento musical. Prueba opcional de interfaz: `python tests/ui146_optional.py` (Playwright y Chromium; datos de demostración, no requiere descargar modelos). Las pruebas nativas de macOS se realizan al compilar mediante GitHub Actions.

## 15.0 — Professional Workspace (Mac Intel)

- Los cuatro modos, la separación de voz, BTC/CREMA y Smart Harmony se conservan. No se añadió ninguna dependencia npm o crate: iconos SVG, búsqueda local tolerante a errores, menús con límites de ventana, arrastre nativo y almacenamiento de preferencias aprovechan el código existente.
- Pantalla siempre activa: icono de monitor en la cabecera o Preferencias. Desactivado por defecto; permanece activo durante la ejecución aunque se pause la música. El backend local valida Host, Origin y cabecera de solicitud; inicia `/usr/bin/caffeinate -d -i -w <PID de Guitar Studio>`, no ejecuta comandos arbitrarios. Al desactivar, cerrar la ventana o salir, se libera la solicitud. No cambia permanentemente las preferencias energéticas, no impide dormir manualmente ni cerrar la tapa y aumenta el consumo de batería. No se debe interpretar como 'ventana siempre encima'.
- Pantalla completa nativa mediante Tauri y Control+⌘+F. Se recuerda el tamaño y posición de la ventana normal al cerrarla, comprobando los monitores disponibles al restaurarla.
- ⌘K: buscar funciones, acordes y canciones guardadas; ↑/↓ y Enter. ⌘1–4 cambia de modo; ⌘O abre, ⌘S guarda, ⌘Z/⌘⇧Z deshace/rehace en edición y Tab Studio.
- Organizar herramientas: icono de controles en el panel derecho; arrastrar o usar flechas y restablecer. Persiste en preferencias de la biblioteca, no en el análisis de la canción.
- Tab Studio: Shift selecciona rango, ⌘ selecciona eventos; arrastra entre eventos o usa flechas de movimiento. Conserva las duraciones individuales, pero reordena la secuencia musical; no es un editor de tiempos libres. Eliminar actúa sobre la selección. Reproducción desde la primera posición seleccionada, zoom de diapasón independiente, menú contextual y contador de historial con deshacer/rehacer. Las técnicas y duraciones siguen usando el editor original; la selección múltiple se utiliza para reordenar/eliminar, no para edición polifónica avanzada.
- Verificación: suites Node y pruebas Chromium con backend musical de demostración, incluyendo simulación de respuestas de pantalla activa/pantalla completa. La prueba opcional `tests/ui150_optional.py` no requiere Python para el producto ni para la compilación. La compilación nativa, la solicitud de energía, restauración de geometría y pantalla completa reales necesitan verificarse en macOS. Tras compilar, activar pantalla siempre activa y comprobar `pmset -g assertions` muestra caffeinate; desactivar y comprobar que desaparece. Cerrar con ⌘Q y verificar la liberación. 
