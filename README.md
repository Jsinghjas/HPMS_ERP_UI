# HPMS_ERP_UI

A complete hospital and patient management system (Angular UI).

Angular frontend for the HPMS .NET API. The current app includes JWT sign-in, a guarded dashboard, patient directory search/sorting/pagination, and patient registration. The other sidebar sections are static placeholders until their API modules are available.

## Run locally

1. Start the API using its HTTP launch profile (`http://localhost:5024`).
2. In this folder run:

   ```bash
   npm start
   ```

3. Open `http://localhost:4200`.

The API URL is configured in `src/app/core/environment.ts`. Its CORS policy already allows the Angular development origin `http://localhost:4200`. Sign in with a user registered in the API; this UI does not create or ship demo credentials.

The login request uses `POST /api/Auth/login`. The bearer token is kept in `sessionStorage`, attached to API requests, and cleared on logout or an unauthorized response. Patient reads and registration call `GET /api/Patient` and `POST /api/Patient`. Since the current list endpoint returns the full collection, filtering, sorting, and paging are performed in the browser.

The API date converter expects patient birth dates in `dd/MM/yyyy` format. The registration form converts its date input to that format before submitting.

## Build and tests

```bash
npm run build
npm test
```
