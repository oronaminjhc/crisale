# Crisalé

Sitio de la marca de moda circular Crisalé, en Bogotá. La Colección 001 presenta cuatro piezas de denim —chaqueta, bolso, billetera y tarjetero— con preventa por WhatsApp. La chaqueta y el bolso aceptan preventa. La billetera y el tarjetero están en próximamente. La Colección 002, Reimagined Workwear, está en desarrollo: muestra un pantalón y un bolso utilitarios como imágenes conceptuales, sin precio ni preventa. No hay cuenta ni pago en línea.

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

Instagram y WhatsApp aparecen como texto en la navegación, el menú y el pie. Abren las cuentas oficiales:

- Instagram: https://www.instagram.com/crisale_official/
- WhatsApp: https://wa.me/573107732464

Esas direcciones viven en `lib/config.ts`. Una variable de entorno las reemplaza si hace falta otra cuenta:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=573107732464
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/crisale_official/
```

`NEXT_PUBLIC_WHATSAPP_NUMBER` es el indicativo de país más el número, solo dígitos. El mensaje de preventa se adjunta a ese chat.

En Vercel, las mismas variables se definen en la configuración del proyecto.

## Catálogo

Las piezas viven en `lib/products.ts`. Esa función es el límite para un futuro catálogo en Supabase: se puede reemplazar `getProducts()` por una consulta sin cambiar los componentes.

Cada pieza tiene `status` (`preorder` o `coming_soon`) y `preorderEnabled`. Con `preorderEnabled` en `true`, el botón abre la preventa aunque la pieza siga en «Próximamente». En `false`, el botón registra interés. La chaqueta pide talla. El resto no.

No hay precios, existencias, fechas de entrega ni cifras de impacto. No los agregues hasta que sean reales.

## Imágenes

Las fotografías de las cuatro piezas en `public/images` son las de la Colección 001. El resto, en campaña, taller y proceso, sigue siendo referencia editorial. Mantén el nombre del archivo o actualiza la ruta en `lib/products.ts`.

Créditos de las referencias:

- Campaña del héroe: imagen generada con la chaqueta y el bolso reales de Crisalé
- Textura de concreto del héroe: generada, marfil cálido
- Costura, taller y pliegues de denim: Pexels
- Pila de jeans y perchas del proceso: Unsplash
- Chaqueta, bolso, billetera y tarjetero: fotografías de producto de Crisalé
- Pantalón y bolso de la Colección 002: imágenes conceptuales de Crisalé. El diseño puede cambiar.

## Moneda

Cuando existan precios, la moneda es COP. El MVP no muestra precios.
