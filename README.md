# Crisalé

Sitio de la marca de moda circular Crisalé, en Bogotá. La Colección 001 presenta cuatro piezas de denim —chaqueta, bolso, billetera y tarjetero— con preventa por WhatsApp. No hay cuenta ni pago en línea.

El idioma inicial es español de Colombia. Un control con el ícono de globo, en la navegación, alterna entre español e inglés.

## Arranque local

```bash
npm install
npm run dev
```

El servidor de desarrollo queda en [http://127.0.0.1:3847](http://127.0.0.1:3847).

```bash
npm run build
npm start
```

## Contacto

Instagram y WhatsApp salen de variables de entorno, no de datos inventados. Copia `.env.example` a `.env.local` y completa los valores reales:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_INSTAGRAM_URL=
```

`NEXT_PUBLIC_WHATSAPP_NUMBER` es el indicativo de país más el número, solo dígitos. Si queda vacío, WhatsApp abre el mensaje para que la persona elija el chat. Si Instagram queda vacío, el nombre se muestra y no apunta a un perfil falso.

En Vercel, las mismas variables se definen en la configuración del proyecto.

## Catálogo

Las piezas viven en `lib/products.ts`. Esa función es el límite para un futuro catálogo en Supabase: se puede reemplazar `getProducts()` por una consulta sin cambiar los componentes.

Cada pieza tiene `status` (`preorder` o `coming_soon`) y `preorderEnabled`. Con `preorderEnabled` en `true`, el botón abre la preventa aunque la pieza siga en «Próximamente». En `false`, el botón registra interés. La chaqueta pide talla. El resto no.

No hay precios, existencias, fechas de entrega ni cifras de impacto. No los agregues hasta que sean reales.

## Imágenes

Las fotografías en `public/images` son referencias editoriales, listas para sustituirse por la campaña y el producto reales. Mantén el nombre del archivo o actualiza la ruta en `lib/products.ts` y en los componentes de historia y proceso.

Créditos de las referencias:

- Campaña: Matthew Jackson, Pexels
- Textura, costura, taller y pliegues de denim: Pexels
- Chaqueta, pila de jeans y perchas: Unsplash

## Moneda

Cuando existan precios, la moneda es COP. El MVP no muestra precios.
