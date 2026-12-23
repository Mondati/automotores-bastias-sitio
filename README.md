# Automotores Bastias · versión mejorada

Réplica del sitio actual con los cambios de la revisión UX/UI. Son 4 archivos que reemplazan a los del sitio publicado. Las fotos, el logo y las fuentes no se tocaron: siguen en las carpetas `img/`, `autos/` y `mini/` del sitio actual.

## Cómo publicarlo
Subí `index.html`, `style.css`, `app.js`, `reviews.js` y `stock.js` en lugar de los actuales, en el mismo lugar donde están las carpetas `img/`, `autos/` y `mini/`. Para verlo antes de publicar, descomprimí el zip y abrí `index.html` con doble clic. Abierto así, toma las fotos y las fuentes del sitio publicado, así que necesita internet. Publicado en el hosting, usa sus propias carpetas.

## Qué cambió
1. **Portada:** sin botones en el banner (decisión de Agustin); el WhatsApp queda en el encabezado y en la franja de contacto.
2. **Encabezado:** se quitaron Instagram y Facebook (siguen en el pie). El botón de WhatsApp dice «Consultar» y conserva el texto en el celular.
3. **Menú:** la sección marcada sigue a la que se está mirando al desplazarse.
4. **Ficha:**
   - Nuevas acciones «Entregar mi usado» y «Consultar financiación», con mensaje que nombra el vehículo.
   - El texto pasa a «Precio de referencia. Confirmá la disponibilidad…».
   - «Compartir» copia el enlace de la ficha de este sitio, no el del sitio anterior.
5. **Ficha en celular:** barra fija abajo con el precio y «Consultar».
6. **Catálogo:**
   - Si el tope de precio es en dólares o en pesos, un aviso dice cuántos vehículos quedan fuera y ofrece verlos.
   - El orden por precio aclara «pesos, luego dólares».
   - Sin resultados, se muestran los filtros activos para quitarlos de a uno.
7. **Facundo:** se quitó de todos lados. Queda Daniel como único contacto.
   - El diálogo de WhatsApp ya no pide elegir asesor.
   - Se sacaron 2 reseñas que lo nombraban.
8. **Contacto y pie (variante E2 elegida):**
   - Franja azul «¿Te interesa algún vehículo?» con Daniel y los botones «Escribir por WhatsApp» y «Llamar al 2622 40 4916».
   - «Vení a conocernos» en fondo claro: dirección, horarios (con cartel de abierto o cerrado según la hora de Mendoza), y correo y redes con sus logos, en una columna. El mapa va en la columna de la derecha; en el celular queda arriba.
   - El mapa de Google se carga solo al tocar «Ver mapa», así no pesa ni atrapa el desplazamiento.
   - Pie final finito con el nombre de la agencia y la aclaración de precios.
9. **Banner de inicio:** la imagen ilustrativa de la Ranger se reemplazó por la foto real del frente que mandó Agustin. Está en **img/banner-frente.webp**: hay que subirla a la carpeta img/ del hosting junto con el resto. En computadora la foto ocupa la parte derecha y se funde con el azul, así el título no tapa el cartel. La foto está a 2400 px de ancho, nítida también en pantallas grandes.
10. **Para compartir y buscadores:**
   - Ícono de pestaña.
   - Etiquetas Open Graph para la vista previa en WhatsApp.
   - Datos estructurados de concesionaria (dirección, horarios, teléfono).

## Rama de prueba: 10 ajustes de diseño
Cada punto está en su propio commit, así se puede aceptar o descartar por separado.
1. Sin etiquetas sobre los títulos. En la ficha, el tipo de vehículo pasó a la lista de datos.
2. Sin la grilla de fondo del recuadro del mapa.
3. Sin el punto azul del título principal.
4. Tipografía Chivo en lugar de DM Sans. Está en **fonts/**: hay que subir esa carpeta al hosting.
5. Títulos que dicen qué muestra cada sección.
6. Esquinas rectas en cajas y fotos, 5 px en botones y campos (`--r-box` y `--r-control` en `style.css`).
7. Encabezado tomado del cartel del frente: panel blanco con el logo, corte en diagonal y azul con los enlaces. WhatsApp es un enlace más.
8. Interletrado normal; apenas ajustado en los títulos grandes.
9. Sin cambios: ningún título usaba degradé.
10. Textos en grises neutros cálidos.

## Para confirmar con la agencia
- **Horario del sábado.** Puse «Sábados por la tarde, coordiná tu visita por WhatsApp» en lugar de «Consultá por la tarde». Hay que confirmar que es eso lo que quieren decir.
- **Dominio.** Las URL absolutas de Open Graph y de los datos estructurados apuntan a `automotores-bastiass-mendoza.agustinmondati.chatgpt.site`. Si el sitio pasa a otro dominio, hay que cambiarlas en `index.html`.
- **Vista previa por ficha.** Como las fichas usan `#ficha/...`, al compartir una ficha la vista previa muestra la imagen general de la agencia y no la foto del vehículo. Para tener vista previa por vehículo, cada ficha necesitaría su propia página.
- **Datos del catálogo sin cambios:**
  - Corsa 2001 con 11.111 km.
  - Vehículos con «Km a confirmar».
  - Beta RR sin precio.
