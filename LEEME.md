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
