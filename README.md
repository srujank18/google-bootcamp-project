# Personal Portfolio Website

A production-ready, multi-page portfolio application built using React, Vite, and Tailwind CSS. The design of this application was accurately translated from UI designs and a design system managed via the **Stitch MCP** server.

## 🚀 Technologies Used

- **Frontend Framework:** React (v19)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (v3.4)
- **Routing:** React Router DOM (v7)
- **Deployment:** Docker, Nginx

## 📁 Project Structure

The project is logically structured to maintain clean architecture and component reusability:

```text
my-portfolio/
├── .dockerignore
├── Dockerfile              # Multi-stage Docker build configuration
├── nginx.conf              # Nginx server block configuration for routing
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite build tool configuration
├── public/                 # Static public assets
└── src/
    ├── main.jsx            # Application entry point
    ├── App.jsx             # Main layout and routing configuration
    ├── index.css           # Global CSS and Tailwind directives
    ├── components/         # Reusable UI components
    │   ├── Navbar.jsx      # Main Navigation bar
    │   └── Footer.jsx      # Global Footer component
    └── pages/              # Application pages (Routes)
        ├── Home.jsx        # Landing page
        ├── Projects.jsx    # Projects showcase page
        └── Playground.jsx  # Interactive/experiments page
```

## 🛠️ Stitch MCP Integration

This project's user interface was developed by leveraging the **Stitch MCP** server. 
- **Design Translation:** The layout and visual elements were crafted based on screen data and properties retrieved from the Stitch projects.
- **Design System:** Foundational design tokens (color palettes, typography, appearance modes) managed within Stitch were implemented directly into the Tailwind configuration and UI components to ensure a consistent, premium aesthetic across all pages.

## 💻 Local Development

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

3. **Build for production:**
   ```bash
   npm run build
   ```
   This will generate a `dist/` directory with optimized static files.

4. **Lint the codebase:**
   ```bash
   npm run lint
   ```

## 🐳 Docker & Production Deployment

This application is fully dockerized and ready for production deployment using a lightweight multi-stage Docker build process.

### How it works:
- **Stage 1 (Build):** Uses `node:20-alpine` to install dependencies and run the Vite build process (`npm run build`).
- **Stage 2 (Serve):** Uses `nginx:alpine` to serve the static output. It applies a custom `nginx.conf` and exposes port **8080**, which is the default port for platforms like **Google Cloud Run**.

### Building the Docker Image

```bash
docker build -t react-portfolio .
```

### Running the Docker Container

Run the container by mapping the exposed container port (8080) to a port on your host machine (e.g., 8080):

```bash
docker run -p 8080:8080 react-portfolio
```

The application will now be running and accessible at `http://localhost:8080`.

## 📜 Nginx Configuration (`nginx.conf`)

The project includes a custom Nginx configuration which handles:
- Serving `index.html` as the root file.
- **React Router Navigation:** It uses `try_files $uri $uri/ /index.html;` to ensure deep links, direct URL access, and page refreshes work correctly without throwing a 404 error from the server.
- **Asset Caching:** Adds appropriate `Cache-Control` headers with long expiration times for static assets (`.js`, `.css`, images) to improve load performance for returning users.
