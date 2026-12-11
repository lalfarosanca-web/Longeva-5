# LONGEVA 5 — Web de suscripción

Migración del proyecto PHP/MySQL a **Cloudflare Pages + Pages Functions + D1** (Cloudflare no ejecuta PHP).

| Antes (PHP) | Ahora (Cloudflare) |
|---|---|
| `views/home.php` | `public/index.html` (estático) |
| `public/css`, `public/js` | `public/css`, `public/js` |
| `controllers/` + `index.php?action=suscribir` | `functions/api/suscribir.js` → `POST /api/suscribir` |
| MySQL `longeva5_db` | D1 `longeva5-db` (`schema.sql`) |

## 1. Subir a GitHub
```bash
git init -b main && git add . && git commit -m "LONGEVA 5 web"
git remote add origin https://github.com/TU_USUARIO/longeva5-web.git
git push -u origin main
```

## 2. Crear la base de datos D1
```bash
npm i -g wrangler && wrangler login
wrangler d1 create longeva5-db          # copia el database_id en wrangler.toml
wrangler d1 execute longeva5-db --remote --file=schema.sql
```

## 3. Conectar Cloudflare Pages
Workers & Pages → Create → Pages → Connect to Git → repo `longeva5-web`:
- Framework preset: **None** · Build command: *(vacío)* · Output directory: **public**

Después: proyecto → **Settings → Bindings → Add → D1 database** → variable `DB` → `longeva5-db` (Production y Preview). Redespliega.

## 4. Ver las suscripciones
```bash
wrangler d1 execute longeva5-db --remote --command "SELECT * FROM suscriptores ORDER BY id_suscriptor DESC LIMIT 20"
```

## Probar en local
```bash
wrangler d1 execute longeva5-db --local --file=schema.sql
wrangler pages dev public
```

## Notas
- La web recoge datos personales: añade política de privacidad y aviso legal (RGPD).
- El pago de 89 € **no está implementado**: el formulario solo registra el alta. Para cobrar, integra Stripe.
