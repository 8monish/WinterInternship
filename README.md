# WinterInternship

A full-stack user-management project with a React/Vite frontend and an Express,
MongoDB backend. The backend supports user CRUD operations and optional profile
image uploads to Cloudinary.

## Project structure

```text
WinterInternship/
├── BackEnd/
│   ├── config/          # External service configuration (Cloudinary)
│   ├── middleware/      # Logging, image upload, and role-check middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express API endpoints
│   ├── server.js        # Express app and MongoDB startup
│   └── package.json     # Backend scripts and dependencies
├── FrontEnd/
│   ├── public/          # Static public assets
│   ├── src/
│   │   ├── Pages/       # Page-level React views
│   │   ├── Components/  # Shared UI components
│   │   ├── assets/      # Imported images and icons
│   │   └── App.jsx      # Current user-management interface
│   └── package.json     # Frontend scripts and dependencies
└── README.md
```

## Day-by-day project walkthrough

### Day 1 — Repository and application setup

- Organized the project into separate `BackEnd/` and `FrontEnd/` applications.
- Added an independent `package.json` and lockfile to each app so dependencies
  and commands can be managed separately.
- Added the root `.gitignore` for dependencies, local environment files, build
  output, logs, and editor files.

### Day 2 — Backend foundation

- Set up the Express server in `BackEnd/server.js`.
- Added JSON request parsing, CORS configuration, request logging, and the
  `/api/users` route mount.
- Connected the server to MongoDB using Mongoose and the `MONGODB_URI`
  environment variable. The server uses port `5000` unless `PORT` is set.
- Kept shared backend setup in `middleware/` and service configuration in
  `config/`.

### Day 3 — User data and API routes

- Defined the user schema in `BackEnd/models/userModel.js`, including name,
  email, age, role, and image metadata.
- Implemented create, list, get-by-ID, update, and delete endpoints in
  `BackEnd/routes/userRoutes.js`.
- Used Mongoose validation and timestamps to keep data rules alongside the
  model.

### Day 4 — Profile image uploads

- Configured Multer in `BackEnd/middleware/upload.js` to accept image files
  using in-memory storage, with a 5 MB file-size limit.
- Streams uploaded images to Cloudinary using the Cloudinary configuration in
  `BackEnd/config/cloudinary.js`.
- Saves the image URL and Cloudinary public ID with the user record so images
  can be replaced or removed.

### Day 5 — Authentication and authorization learning

- Added small bcrypt and JWT experiments in `BackEnd/bcrypt.js` and
  `BackEnd/jwt-demo.js`.
- Documented a proposed cookie/JWT authentication flow and future folder
  structure in `BackEnd/AUTHENTICATION_FLOW.md`.
- Added a basic role-check middleware in `BackEnd/middleware/checkRole.js`.

> These authentication pieces are learning examples, not a complete,
> production-ready authentication system. In particular, the current role
> middleware reads the role from the request body; do not rely on it to protect
> real admin actions. Authorization should use a verified user identity and
> role from the server.

### Day 6 — Frontend user-management flow

- Bootstrapped the React application from `FrontEnd/src/main.jsx`.
- Built the current create, edit, list, and delete user interface in
  `FrontEnd/src/App.jsx`.
- Uses Axios for API requests and `FormData` for sending profile images.
- Displays loading, success, and error states while interacting with the API.

### Day 7 — Frontend organization and styling

- Kept page-level views in `FrontEnd/src/Pages/`, reusable UI work in
  `FrontEnd/src/Components/`, and imported assets in `FrontEnd/src/assets/`.
- Uses `App.css` and `index.css` for the application styles.
- The `Pages/` and `Components/` folders also contain starter/example files;
  not every view is connected to the current user-management screen yet.

### Day 8 — Configuration and integration

- Added separate development, build, lint, and start scripts to the frontend
  and backend package manifests.
- Keeps local credentials in `BackEnd/.env`, which is ignored by Git. Set
  `MONGODB_URI` to connect the backend to MongoDB. Configure
  `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`
  to enable image uploads.
- Before testing the frontend against the backend, make their API ports agree:
  the frontend currently requests `http://localhost:3000/api/users`, while the
  backend defaults to port `5000`. Change the frontend API URL or set the
  backend `PORT` to `3000`.

## Run locally

Install dependencies once in each application:

```powershell
cd BackEnd
npm install

cd ..\FrontEnd
npm install
```

Create `BackEnd/.env` with the required MongoDB and, if using uploads,
Cloudinary settings. Then run the backend and frontend in separate terminals:

```powershell
# Terminal 1
cd BackEnd
npm start
```

```powershell
# Terminal 2
cd FrontEnd
npm run dev
```

The frontend package also provides `npm run build` and `npm run lint`. Never
commit `.env` files or real API credentials.
