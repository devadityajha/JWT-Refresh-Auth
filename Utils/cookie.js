const isProd = process.env.NODE_ENV === "production";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Refresh cookie options
const refreshCookieOptions = {
  httpOnly: true,
  secure: isProd, // true in production (HTTPS) secure-false means - http ko bhi cookie send kr sake browser,(localhost is http) if true then only https ko hi cookie send krein browser
  sameSite: isProd ? "none" : "lax", // sameSite browser ko batata hai "ye cookie cross-site request pe bhejna hai ya nahi". Cross-site request = jab frontend aur backend ka origin alag ho
  path: "/auth/refresh", // limit scope
  // maxAge set dynamically to REFRESH_TTL equivalent if you want; else session cookie
};

// For clearing cookie
const clearCookieOptions = {
  ...refreshCookieOptions,
  expires: new Date(0),
};

module.exports = { refreshCookieOptions, clearCookieOptions, CLIENT_URL };

// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     proxy: {
//       "/api": {
//         target: "http://localhost:6969", // your backend
//         changeOrigin: true,
//         rewrite: (path) => path.replace(/^\/api/, ""), // '/api/users' -> '/users'
//       },
//     },
//   },
// });
