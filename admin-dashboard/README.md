# Admin Dashboard

A multi-page admin dashboard built with **React**, **TypeScript**, **React Router** and **Tailwind CSS**.

**Live demo:** YOUR-LIVE-LINK
**Demo login:** admin@example.com / demo1234

## Features

- Login with protected routes that return you to the page you wanted
- Responsive layout: a fixed sidebar on desktop and a slide-out menu on phones
- Overview with stat cards, a signups chart and recent users
- User list with search, role and status filters kept in the URL (shareable links)
- User detail pages from dynamic routes (`/users/:userId`)
- Settings with nested tab routes (profile, security, notifications)
- A custom 404 page and redirects
- Per-page browser tab titles and accessible markup (skip link, labelled inputs, focus styles)

## Concepts practiced

- Client-side routing: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`
- Layout routes and `Outlet`, including nested layouts
- `useParams`, `useNavigate`, `useLocation`, `useSearchParams`, `Navigate`
- Protected routes with a route guard and a safe redirect
- Custom hooks (`usePageTitle`, `useGoBack`), derived data and type guards

## Note on security

The login is a front-end demo. Real authentication must be verified on a server.

## Getting started

```bash
git clone https://github.com/HassanRaza5121/react-admin-dashboard.git
cd react-admin-dashboard
npm install
npm run dev
```

## Author

Hassan Raza
