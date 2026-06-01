# Next Email Auth

Aplicacion full stack hecha con Next.js App Router y TypeScript. Permite registrar usuarios, iniciar sesion con JWT en cookie httpOnly, entrar a un dashboard privado y enviar un correo de bienvenida cuando se crea una cuenta.

## Tecnologias

- Next.js App Router
- TypeScript
- MongoDB y Mongoose
- bcryptjs para hashear passwords
- jsonwebtoken para JWT
- Cookies httpOnly
- Nodemailer para correos
- HeroUI y Tailwind CSS para la interfaz

## Funcionalidad

- Registro de usuario con `name`, `email` y `password`.
- Password guardado hasheado en MongoDB.
- Correo de bienvenida automatico al registrarse.
- Login con JWT firmado.
- Token guardado en cookie httpOnly.
- Dashboard privado protegido.
- Logout eliminando la cookie.
- API REST lista para probar con Postman.

## Rutas de la pagina

- `/`: pantalla inicial.
- `/register`: formulario para crear cuenta.
- `/login`: formulario de inicio de sesion.
- `/dashboard`: pagina privada del usuario autenticado.

## API REST

### Registrar usuario

`POST /api/auth/register`

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "secret123"
}
```

Si el registro funciona, se guarda el usuario y se intenta enviar el correo de bienvenida.

### Login

`POST /api/auth/login`

```json
{
  "email": "ada@example.com",
  "password": "secret123"
}
```

Si las credenciales son correctas, la respuesta crea la cookie httpOnly `auth_token`.

### Usuario autenticado

`GET /api/user`

Devuelve el usuario autenticado usando la cookie `auth_token`.

### Enviar email manual

`POST /api/email`

Requiere estar autenticado.

```json
{
  "to": "destino@example.com",
  "name": "Ada",
  "subject": "Bienvenido"
}
```

### Logout

`POST /api/auth/logout`

Elimina la cookie de autenticacion.

## Variables de entorno

Crea un archivo `.env` o `.env.local` con tus valores reales:

```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/next-email?retryWrites=true&w=majority
JWT_SECRET=una_clave_larga_y_segura
NEXT_PUBLIC_APP_URL=http://localhost:3000

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-correo@gmail.com
SMTP_PASS=tu_password_de_aplicacion
MAIL_FROM="Mi App <tu-correo@gmail.com>"
```

Para Gmail, `SMTP_PASS` debe ser una contraseña de aplicacion, no la contraseña normal de tu correo.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Abre:

```txt
http://localhost:3000
```

## Verificacion

```bash
npm run lint
npm run build
```

## Flujo esperado

1. Entra a `/register`.
2. Crea una cuenta.
3. La app guarda el usuario en MongoDB.
4. La app envia un correo de bienvenida.
5. La app inicia sesion automaticamente y abre `/dashboard`.
6. Desde el dashboard puedes cerrar sesion con `Logout`.
