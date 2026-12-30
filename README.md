# Patagonia Summer Camp 2027

Sitio institucional y landing page de conversión para el Summer Camp 2027 de Villa La Angostura, Patagonia Argentina.

## Stack

- Next.js 16 con App Router
- React 19 y TypeScript estricto
- Tailwind CSS 4 con design tokens en `app/globals.css`
- Motion para animaciones accesibles y GPU-friendly
- Lucide React para iconografía

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Comandos

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run start      # servidor de producción
npm run lint       # ESLint
npm run typecheck  # TypeScript sin emitir
```

## Rutas públicas

- `/`
- `/programa-ingles`
- `/programa-ingles/ninos`
- `/programa-ingles/adolescentes`
- `/destino/villa-la-angostura`
- `/itinerario-y-actividades`
- `/seguridad-y-coordinacion`
- `/preguntas-frecuentes`
- `/guia-familias`
- `/sobre-nosotros`
- `/contacto`
- `/agenda`
- `/agenda/cancelar`

## Contacto por correo

El formulario de `/contacto` usa Gmail SMTP mediante `POST /api/contact`. Las variables de configuración son:

```bash
GMAIL_USER=cuenta@gmail.com
GMAIL_APP_PASSWORD=app-password-de-16-caracteres
CONTACT_TO_EMAIL=cuenta-destino@gmail.com
CONTACT_FROM_NAME="Patagonia Summer Camp 2027"
```

`CONTACT_TO_EMAIL` es opcional; si se omite, el mensaje se envía a `GMAIL_USER`. `CONTACT_FROM_NAME` también es opcional. La app password de Google requiere verificación en dos pasos y no debe versionarse.

Para desarrollo local, copiá esas variables a `.env.local` (ya está ignorada por Git). Para producción, configuralas como variables de entorno de Vercel:

```bash
vercel env add GMAIL_USER production
vercel env add GMAIL_APP_PASSWORD production
vercel env add CONTACT_TO_EMAIL production
vercel env add CONTACT_FROM_NAME production
```

El endpoint público está protegido por una regla WAF de Vercel que limita las solicitudes por IP. Para recrearla:

```bash
vercel firewall rules add "Contact form rate limit" \
  --condition '{"type":"path","op":"eq","value":"/api/contact"}' \
  --action rate_limit \
  --rate-limit-requests 5 \
  --rate-limit-window 600 \
  --rate-limit-keys ip \
  --rate-limit-action rate_limit \
  --yes
vercel firewall publish
```

## Google Calendar

La agenda de `/agenda` usa una cuenta de servicio de Google Calendar. La cuenta de servicio debe tener permiso para modificar eventos sobre el calendario configurado:

```bash
GOOGLE_CALENDAR_ID=patagoniacamp2027@gmail.com
GOOGLE_SERVICE_ACCOUNT_EMAIL=agenda-web@static-concept-519119-e0.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

`GOOGLE_PRIVATE_KEY` conserva los `\n` escapados; el servidor los restaura con `.replace(/\\n/g, "\n")` antes de firmar el token. La cuenta de servicio debe estar compartida con el calendario con permiso **Make changes to events**. No se usa `calendarList.list()`: la integración apunta directamente a `GOOGLE_CALENDAR_ID`.

La disponibilidad usa `freebusy.query` y la reserva crea un evento con los datos de la familia en el calendario. Los turnos son de 45 minutos y se ofrecen de lunes a viernes, entre las 17:00 y las 22:15 (última llamada a las 21:30), dentro de una ventana móvil de 365 días. Este calendario personal no anuncia tipos de conferencia compatibles (`allowedConferenceSolutionTypes` vacío), por lo que la aplicación no intenta crear un enlace automático de Meet ni invitar asistentes desde la cuenta de servicio —Google exige Domain-Wide Delegation para eso—. El evento queda en el calendario y la aplicación envía por email los datos de la reserva; el equipo comparte el enlace de la videollamada por separado. `sendUpdates=none` evita notificaciones duplicadas. Si el correo falla, la reserva sigue existiendo y la respuesta `emailSent=false` permite mostrar una advertencia honesta. Las variables se configuran en `.env.local` y en Vercel:

```bash
vercel env add GOOGLE_CALENDAR_ID production
vercel env add GOOGLE_SERVICE_ACCOUNT_EMAIL production
vercel env add GOOGLE_PRIVATE_KEY production
```

## Cancelar una videollamada desde el email

El email de confirmación incluye un link de cancelación. El link abre `/agenda/cancelar`, muestra los datos de la reserva y exige una confirmación explícita antes de borrar el evento del calendario. Al cancelar, la aplicación borra el evento y manda un email de cancelación a la familia que reservó.

El link no es un identificador: es un token firmado con HMAC-SHA256 que lleva el `eventId`, la fecha, la hora, el email y el nombre de la reserva, con una vigencia de 30 días después de la llamada. Quien tenga el link puede cancelar esa reserva y solo esa. El secreto de firma es obligatorio:

```bash
BOOKING_CANCEL_SECRET=un-valor-largo-y-aleatorio
```

Para generarlo:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Sin `BOOKING_CANCEL_SECRET` la reserva sigue funcionando: el email de confirmación sale sin link de cancelación y el endpoint de cancelación responde con error. La variable se define en `.env.local` (ignorada por Git) y en producción:

```bash
vercel env add BOOKING_CANCEL_SECRET production
```

La cuenta de servicio necesita permiso **Make changes to events** sobre el calendario para poder borrar eventos, no solo crearlos. Google devuelve los eventos ya borrados con `status: "cancelled"` en lugar de un `404`, así que la lectura del evento trata ese estado como "la reserva ya no existe".

### A qué URL apuntan los links del email

Los links de los emails (cancelación y agenda) se arman con `resolveSiteOrigin(request)`:

- En desarrollo local mandan al origen que sirvió la reserva (`http://localhost:3000`), así el link funciona sin tocar nada.
- En cualquier otro caso mandan al dominio configurado en `NEXT_PUBLIC_SITE_URL`. Un `Host` manipulado no puede desviar el link: un host que no sea local siempre cae en el dominio configurado.

`NEXT_PUBLIC_SITE_URL` tiene que apuntar a una URL pública real. Si el dominio final todavía no resuelve DNS, usá la URL de producción de Vercel hasta que el dominio esté apuntando:

```bash
vercel env add NEXT_PUBLIC_SITE_URL production
```

Esa variable también define las URLs canónicas, el sitemap y las etiquetas Open Graph, así que debe ser la misma que la gente visita.

Las APIs de calendario también tienen límites WAF por IP: 5 reservas cada 10 minutos y 60 consultas de disponibilidad por minuto.

## SEO

Cada ruta define metadata, canonical URL, Open Graph y JSON-LD según su intención de búsqueda. `app/sitemap.ts`, `app/robots.ts` y `app/manifest.json` configuran el descubrimiento técnico del sitio.

Para URLs absolutas en producción, configurá:

```bash
NEXT_PUBLIC_SITE_URL=https://www.patagoniasummercamp.com
```

## Convenciones

- Mobile-first estricto: estilos base sin prefijo y breakpoints solo para escalar.
- Tokens centralizados en `app/globals.css`.
- Componentes atómicos en `components/ui`.
- Animaciones limitadas a `transform` y `opacity`, con soporte para `prefers-reduced-motion`.
- Metadatos y datos estructurados se incorporan junto con cada página.
