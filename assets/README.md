# Ícono de la app (AN-02)

`npx capacitor-assets generate --android` toma estos archivos y genera los íconos de Android. Lo corre el workflow `Android`, porque `android/` no está en el repo.

- `icon-only.png`: el ícono completo (palitos y dado sobre verde paño), para Android viejo.
- `icon-foreground.png` + `icon-background.png`: ícono adaptativo. capacitor-assets los pone con `inset 16.7%`, así que la imagen de 1024 ocupa los 72 dp visibles (no los 108 dp de la capa). Los palitos y el dado ocupan el 52 % del ancho: radio máximo ≈ 20 dp contra el círculo seguro de 33 dp. Sobra margen; no hace falta agrandarlo más.

Las versiones con el nombre "Anotador" están en `taller/brain/promos/` (ficha de Play y anuncio cruzado). Vienen de Recraft (Flor, 17/12).

`public/splash/` tiene las mismas piezas de `icon-foreground.png` por separado (palitos, tachado y dado) para el splash animado. Si cambia el ícono, hay que rehacerlas.
