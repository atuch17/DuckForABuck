# DuckForABuck 🦆

**Cada donación añade un pato a la piscina.** Cuanto más donas, más grande, raro y
orgulloso es tu pato: del patito clásico de goma al cisne legendario, pasando por el
pato con gafas de sol, el fiestero, el capitán, el dorado y el pato real con corona.

👉 **Pruébalo aquí:** https://atuch17.github.io/DuckForABuck/

> 🎭 **Es una demo sin pagos reales.** No se cobra dinero, no se piden datos de tarjeta
> y nada sale de tu navegador: tu piscina, tus donantes y tu total se guardan en tu
> propio dispositivo con `localStorage`.

## Qué puedes hacer

- 🦆 **Añadir patos** con importes predefinidos o personalizados (de mentira, claro).
- 👑 **Subir de nivel de pato** según el importe: 1 € patito clásico, 3 € con gafas de
  sol, 5 € fiestero, 10 € capitán, 20 € dorado, 50 € real y 100 € cisne legendario.
- 🎯 **Completar hitos** de recaudación con barra de progreso, del «Primer chapuzón»
  a la «Dominación mundial (acuática)».
- 🏆 **Ranking completo de donantes** con buscador, medallas y mejor pato de cada uno.
- 💦 **Feed de últimas donaciones** con el tiempo transcurrido.
- 📤 **Compartir** la piscina con la Web Share API (o copiar el enlace si no está).
- 🔊 **Sonido de chapuzón y cuac** sintetizado con WebAudio, con botón para silenciarlo.
- 🔄 **Reiniciar la demo** cuando la piscina se llene demasiado.
- 🌊 Agua animada con ondas, burbujas, salpicaduras y patos que derivan y flotan.

## Cómo correrlo en local

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

Y abre la URL que te indique Vite (por defecto http://localhost:3000).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Despliegue

Cada push a `main` despliega automáticamente en GitHub Pages mediante GitHub Actions
(`.github/workflows/deploy.yml`): `npm ci`, `npm run build` y publicación de `dist/`
con las acciones oficiales de Pages.

## Tecnología

React 19 + Vite + TypeScript, con CSS propio (sin frameworks por CDN). Los patos son
SVG dibujados en código, cada variante con su color y accesorio.

---

Hecho con 🦆 por [Adrián](https://github.com/atuch17). Ningún pato de verdad ha sido
lanzado a ninguna piscina.

## Novedades

- 🌙 Modo noche del estanque (se recuerda tu elección; por defecto sigue tu sistema).
- 🏅 Logros desbloqueables y confeti de patos al conseguir un hito.
- 👆 Patos tocables: saludan con cuac y muestran quién los lanzó.
- 🎲 Alias de pato aleatorio, atajo de teclado `D`, compartir por WhatsApp y botón fijo en móvil.
