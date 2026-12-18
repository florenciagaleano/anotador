# Ícono de la app (AN-02)

`npx capacitor-assets generate --android` toma estos archivos y genera los íconos de Android. Lo corre el workflow `Android`, porque `android/` no está en el repo.

- `icon-only.png`: el ícono completo (palitos y dado sobre verde paño), para Android viejo.
- `icon-foreground.png` + `icon-background.png`: ícono adaptativo. Los palitos y el dado ocupan el 52 % del ancho, así que entran en la zona que Android nunca recorta (círculo de 66 %).

Las versiones con el nombre "Anotador" están en `taller/brain/promos/` (ficha de Play y anuncio cruzado). Vienen de Recraft (Flor, 17/12).
