# Prevel — Premoldeados Villa Elisa · Landing

Landing page estática y responsiva (escritorio / notebook / celular).

## Estructura
```
index.html      → estructura y secciones
styles.css      → estilos de marca (verde + hormigón) y componentes
app.js          → catálogo (data), carrusel, formulario→WhatsApp, tweaks
assets/         → fotos (recortadas del catálogo PDF)
```

## Abrir en VSCode
1. Abrí esta carpeta en VSCode (`File → Open Folder…`).
2. Para previsualizar: instalá la extensión **Live Server** y hacé clic derecho en `index.html → Open with Live Server`.
   - O simplemente abrí `index.html` en el navegador.

> Tailwind se carga por **CDN** para que la vista previa funcione sin build.
> Para producción conviene instalarlo como dependencia (ver más abajo).

## WhatsApp
El número está centralizado en `app.js`:
```js
const WA_NUMBER = "5492215611002"; // +54 9 221 561 1002
```
Todos los botones y el formulario abren WhatsApp con un mensaje prearmado.

## Catálogo administrable (PocketBase)
Los productos viven en el array `CATALOG` dentro de `app.js`.
Para administrarlos sin re-deploy, reemplazá ese array por un fetch a PocketBase
manteniendo las mismas claves (`nombre`, `img`, `estado`, `desc`):
```js
const pb = new PocketBase("https://TU-INSTANCIA.pockethost.io");
const CATALOG = await pb.collection("productos").getFullList();
```

## Desplegar en Vercel
Es un sitio estático, no necesita build:
1. Subí la carpeta a un repo de GitHub.
2. En Vercel: **New Project → Import** del repo.
3. Framework Preset: **Other** · Build Command: *(vacío)* · Output Directory: `./`
4. Deploy.

## (Opcional) Pasar Tailwind a build con pnpm
```bash
pnpm init
pnpm add -D tailwindcss @tailwindcss/cli
```
Reemplazá el `<script src="https://cdn.tailwindcss.com">` por tu CSS compilado
y movés la config del `<script>tailwind.config=…</script>` a `tailwind.config.js`.
