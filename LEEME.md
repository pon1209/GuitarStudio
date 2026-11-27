## Guitar Studio 11.1

Cambios: acorde actual más atractivo en modo oscuro y control de zoom simplificado con iconos.

# Guitar Studio 11.0 Pro — proyecto Tauri 2

Basado en la versión 10.3. Conserva BTC + CREMA, Spleeter y PDF. Funciones nuevas: biblioteca de canciones, copia local del audio, análisis por huella de contenido, preferencias, recuperación de sesión e instrumental, repetición A-B, forma de onda, tempo editable (mitad/doble), estimación de tonalidad, capo sugerido, simplificación visual y posiciones alternativas con digitación orientativa.

## Actualización en GitHub
Subir el contenido de esta carpeta, no la carpeta contenedora, a la raíz del repositorio. Conservar el workflow que ya funciona; opcionalmente agregar `node tests/pro.test.cjs` antes del build. No duplicar workflows. Ejecutar Build Guitar Studio Intel, descargar Artifacts y abrir el DMG.

## Datos
Las canciones guardadas tienen una copia local en el directorio de datos de la aplicación (`practice-v1`), no en Internet. El catálogo permite eliminar copias, no archivos originales. La caché de modelos sigue separada. El PDF conserva la armonía original, no la simplificación visual. El tempo corregido modifica el pulso estimado, no la velocidad. Los nombres de secciones, tonalidad, continuidad y digitación son estimaciones; el capo se evalúa entre 0 y 7. Límite de análisis profundo: 6 minutos.

## Verificación y límites
Pruebas Node (`node tests/pro.test.cjs`) y de interfaz aislada Chromium con WAV sintético, análisis simulado y almacenamiento simulado. No se ha compilado Rust/macOS ni probado la persistencia de extremo a extremo o inferencia real. El backend continúa con ONNX WASM y archivos JSON; SQLite e inferencia ONNX nativa no están incorporados. No requiere Python para uso normal.
