# LONGEVA 5

Web estática del proyecto **LONGEVA 5 NUTRICIÓN, S.L.** — *Tu nutrición diaria completa, en 5 dosis de comida real.*

## Estructura

```
.
├── index.html            # Página principal
├── styles.css            # Estilos
├── netlify.toml          # Configuración de Netlify
├── assets/
│   ├── img/              # Imágenes del proyecto
│   └── video/            # Vídeo (comprimido) y póster
└── docs/                 # Plan de negocio y Modelo Entidad-Relación (.docx)
```

## Ver en local

Abre `index.html` en el navegador, o:

```bash
python3 -m http.server 8000   # y visita http://localhost:8000
```

## Despliegue

Publicado en Netlify, enlazado a este repositorio. Cada `git push` a la rama `main` despliega automáticamente.
Sin comando de build; directorio de publicación: `.`
