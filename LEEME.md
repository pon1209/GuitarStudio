## Guitar Studio 10.1

Cambios: continuidad armónica en la progresión, afinador más ancho y panel de práctica por secciones.

# Guitar Studio 10.0 — Tauri 2 / Spleeter

Proyecto fuente experimental para macOS Intel. No contiene un .app o DMG compilado. La interfaz es nueva; los motores BTC, CREMA, Spleeter, BPM y PDF provienen de 9.22. La inferencia sigue en ONNX Runtime Web (WASM), dentro de la ventana WKWebView; Rust administra archivos, descarga y servicio loopback, no realiza inferencia nativa. No abre Safari ni necesita Node/Python una vez compilado. No incluye modelos; descarga inicial desde las URLs fijadas en Rust, verifica SHA-256 de los modelos. La caché de Tauri es independiente de 9.22.

## Compilar en Mac sin Homebrew
1. Instala Xcode Command Line Tools (`xcode-select --install`), Rust desde https://rustup.rs y Node.js LTS desde https://nodejs.org (solo para compilar).
2. Abre Terminal en esta carpeta y ejecuta:
```
rustup target add x86_64-apple-darwin
npm install
npm run build:mac-intel
```
3. Busca el DMG en `src-tauri/target/x86_64-apple-darwin/release/bundle/dmg/`. Sin certificado Apple Developer, la compilación puede requerir autorización de Gatekeeper según el sistema. No se incluye firma/notarización de distribución.

Alternativa: subir el proyecto completo a un repositorio privado de GitHub, activar Actions, ejecutar manualmente **Build Guitar Studio Intel** y descargar el artefacto si la compilación termina correctamente. No se ha ejecutado este workflow aquí.

## Uso
Abre canción, analiza en profundidad (hasta seis minutos), utiliza los accesos laterales, ajusta capo y velocidad en el reproductor fijo, activa el afinador o metrónomo en el panel derecho. El PDF y WAV se guardan en Descargas con un sufijo único. No se envía audio por Internet: el servidor interno escucha únicamente 127.0.0.1. Primera descarga de Spleeter: aprox. 79 MB más runtime compartido. La biblioteca muestra acordes de la sesión, no un catálogo persistente. No se añaden letras, seguimiento de progreso ni tonalidad inventada.

## Estado
Frontend sujeto a pruebas de sintaxis y visualización en Chromium. La compilación Rust/Tauri, WebKit real, permisos de micrófono, exportación local y la inferencia real quedan pendientes en macOS. Mantener 9.22 como respaldo. La disponibilidad de los modelos depende de sus repositorios originales y sus licencias; revisar antes de distribuir comercialmente.

## 10.2
Corrección de carga y reproducción independiente; continuidad visual estimada en huecos cortos, sin alterar el PDF ni las detecciones originales. Afinador en ventana modal.

## 10.3
- Barra de sesión compacta, sin etiqueta del motor vocal ni tarjeta de análisis.
- Zoom de la línea de acordes: de 4 a 32 segundos visibles; los controles + y − acercan y alejan.
- Capo en diálogo emergente, trastes 0–12, con actualización del diagrama y PDF.
- Metrónomo con cuatro timbres sintetizados: Clásico, Madera, Suave y Digital.
- Botón de tema claro/oscuro en la cabecera. La preferencia se conserva en el almacenamiento de la sesión/origen web; el puerto local dinámico puede impedir conservarla entre reinicios.
- Motores BTC, CREMA y Spleeter, continuidad armónica y exportación sin cambios.
- Pruebas de interfaz Chromium con WAV sintético y resultados de inferencia simulados; no se ha compilado ni ejecutado en macOS desde este entorno.
