# WaradlyTech Admin

This is the separate Next.js application for the WaradlyTech admin workspace.
The customer and supplier storefront remains in `../frontend`, and both apps
continue to use the protected API in `../api`.

Run the applications independently:

```powershell
cd ..\api
npm run start:dev
```

```powershell
cd ..\frontend
npm run dev
```

```powershell
cd ..\admin
npm install
npm run dev
```

The admin app listens on port 3001 by default. Copy `.env.example` to
`.env.local` and set the Firebase web configuration and API URL used by the
frontend. Do not put database credentials in this app; database access stays
behind the API.

Set `NEXT_PUBLIC_ADMIN_URL` in the frontend deployment to the public URL of
this app so admin sign-ins are sent to the separate deployment. In local
development the frontend defaults to `http://localhost:3001`.

The admin app checks the signed-in account role before rendering admin pages.
The API remains responsible for enforcing admin permissions on every protected
operation.
