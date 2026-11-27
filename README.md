# Calculadora de Consumo Energético

Sitio web estático en español. Calcula el consumo mensual de un aparato con la fórmula:

```text
(potencia en W ÷ 1 000) × horas al día × días al mes = kWh al mes
```

No requiere Node.js, base de datos ni servidor. Los archivos de la página son `index.html`, `styles.css`, `script.js` y `favicon.svg`.

## Activar GitHub Pages

1. En el repositorio, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`, y guarda.
4. Espera a que GitHub publique el sitio; la URL aparecerá en la misma sección.

La página usa rutas relativas, así que funciona tanto en un sitio de usuario como en un repositorio de proyecto.
