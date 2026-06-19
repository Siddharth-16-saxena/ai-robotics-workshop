# AI & Robotics Summer Workshop Landing Page

A production-grade, highly responsive full-stack web application designed and built as an elite internship submission. Inspired by the premium educational layout and design quality of modern learning portals, this project features interactive animations, WCAG-compliant keyboard accessibility, strict input validation, rate-limiting security, and comprehensive test coverage.

## Project Preview Mockup

![AI & Robotics Summer Workshop Mockup](screenshot.png)

---

## Technical Stack

### Frontend
- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS (indigo/purple/cyan palette, premium drop-shadows, custom scrollbars)
- **Animations**: Framer Motion (floating vector illustrations, viewport spring reveals, progress indicators, slide-ins)
- **Form Management**: React Hook Form
- **Schema Validation**: Zod (matching Zod schema resolver)
- **Server State**: React Query (caching, mutation tracking, loading locks)
- **Testing**: Vitest + React Testing Library + JSDOM

### Backend
- **Framework**: Express.js + TypeScript + Node.js
- **Database**: MongoDB Atlas via Mongoose ODM
- **Security**: Helmet (secure HTTP headers), CORS protection, Express Rate Limit (DDoS guard)
- **Logging**: Morgan HTTP logger
- **Validation**: Zod (strict validation for email formats and Indian phone numbers)
- **Testing**: Jest + Supertest

---

## System Architecture

The project is structured as a monorepo using npm workspaces, separating the frontend and backend boundaries for scalability.

```
EDUMINATTI/
├── backend/                  # Express.js API Workspace
│   ├── src/
│   │   ├── controllers/      # Route logic & payload processing
│   │   ├── middlewares/      # Rate-limiting, error boundary handlers
│   │   ├── models/           # Mongoose schemas (Enquiry model)
│   │   ├── routes/           # Router bindings
│   │   ├── services/         # Data persistence layer
│   │   ├── validators/       # Zod verification objects
│   │   ├── app.ts            # Middleware & router assembly
│   │   └── server.ts         # Database boot & server entry
│   ├── tests/                # Jest Integration tests
│   └── tsconfig.json
├── frontend/                 # React SPA Workspace
│   ├── src/
│   │   ├── components/       # Header, Hero, Details, Outcomes, Curriculum, FAQ, Form, Footer
│   │   ├── hooks/            # useRegisterEnquiry (React Query mutation)
│   │   ├── schemas/          # Zod Form Validation schema
│   │   ├── App.tsx           # Layout assembler & Query Provider
│   │   └── index.css         # Custom base elements & utility layers
│   ├── tests/                # Vitest Component tests
│   ├── tailwind.config.js    # Custom brand color tokens
│   └── vite.config.ts        # Vite & Vitest options
├── package.json              # Monorepo workspaces manager
└── README.md
```

---

## Architectural & Design Decisions

1. **Monorepo (Workspaces)**: Segmenting frontend and backend allows for cleaner code separation while sharing development utilities (like `concurrently` for running dev servers simultaneously).
2. **Schema Parity Validation**: Zod schemas are defined on the client for instant UI errors (`onTouched` validation) and mirrored on the backend controller to secure the database layer.
3. **Accessibility (WCAG AA)**:
   - Accordions in the FAQ support full keyboard navigation (toggle expand state using `Enter` or `Spacebar` keys).
   - High-contrast typography elements using the Slate (`#0F172A`) and Indigo/Cyan palette.
   - Screen-reader tags like `aria-expanded` and `aria-controls` are fully dynamic.
4. **Mocked Testing Strategy**:
   - Backend tests use Jest to mock Mongoose models so that tests run instantly and reliably in CI/CD without requiring a live MongoDB instance.
   - Frontend component tests use Vitest with JSDOM, stubbing viewport API methods (`IntersectionObserver`, `scrollTo`) for consistent execution.

---

## Local Setup & Run Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- MongoDB (local or Atlas instance)

### Installation
1. Clone the repository and navigate to the directory:
   ```bash
   cd EDUMINATTI
   ```
2. Install all dependencies from the root directory:
   ```bash
   npm install
   ```

### Running Locally
To launch both the frontend and backend servers concurrently:
```bash
npm run dev
```
- Frontend will open at: `http://localhost:5173`
- Backend API will run at: `http://localhost:5000`

---

## Environment Variables

### Backend Configuration (`backend/.env`)
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/eduminatti-robofest
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend Configuration (`frontend/.env`)
Create a `.env` file in the `frontend/` directory (optional - defaults to localhost):
```env
VITE_API_URL=http://localhost:5000
```

---

## API Documentation

### 1. Health Status check
- **Endpoint**: `GET /health`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Server is healthy"
  }
  ```

### 2. Submit Workshop Enquiry
- **Endpoint**: `POST /api/enquiry`
- **Request Body**:
  ```json
  {
    "name": "Rohan Sharma",
    "email": "rohan@example.com",
    "phone": "9876543210"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Registration successful"
  }
  ```
- **Error Response (400 Bad Request / Validation Failure)**:
  ```json
  {
    "success": false,
    "errors": [
      {
        "field": "phone",
        "message": "Please enter a valid 10-digit Indian phone number (starts with 6-9)"
      }
    ]
  }
  ```

---

## Testing Commands

To execute all tests within the workspaces:

### Run Backend Tests (Jest)
```bash
npm run test:backend
```

### Run Frontend Tests (Vitest)
```bash
npm run test:frontend
```

---

## Production Deployment Checklist

### Frontend (Vercel)
1. Add a new project on Vercel importing this repository.
2. Select `frontend` as the root directory.
3. Configure the build command as `npm run build` and output directory as `dist`.
4. Add the environment variable `VITE_API_URL` pointing to your deployed backend.

### Backend (Render)
1. Create a Web Service on Render importing this repository.
2. Select `backend` as the root directory.
3. Set Build Command to `npm install && npm run build`.
4. Set Start Command to `node dist/server.js`.
5. Set `MONGO_URI`, `NODE_ENV=production`, and `CORS_ORIGIN` variables in environment settings.
