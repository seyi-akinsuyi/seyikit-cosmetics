# SeyiKit Cosmetics Admin Dashboard

A responsive admin dashboard for a cosmetics shop. Staff can view, add, edit and delete products by consuming a REST API, with green and red feedback alerts driven by HTTP status codes.

Built with React, Tailwind CSS and MockAPI, using a mobile-first approach.

## Features

- **View products (GET):** products load from the API, with images and prices formatted in naira.
- **Add a product (POST):** a controlled form (name, price, stock, category) sends a JSON payload. A green alert shows on success and a red alert on failure. The form clears after a successful save.
- **Auto-refresh:** the list refetches after a product is added, with no manual reload.
- **Edit a price (PUT):** inline editing updates one product without reloading the page.
- **Delete a product (DELETE):** the product is removed from the screen once the API confirms it.
- **Error feedback:** if an edit or delete fails, a red alert appears.
- **Authorization header:** a Bearer token is sent with every request.
- **Responsive layout:** phone first, then adapted with Tailwind breakpoints.

## Responsive behaviour

| Screen | Layout |
| --- | --- |
| Phone (default) | Everything stacks. The menu is a sliding row, and products are cards. |
| Tablet and up (`md`, 768px) | Sidebar on the left, stat cards in a row, and each product as a row. |
| Large screens (`lg`, 1024px) | The Add Product form sits beside the product list. |

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React (function components and hooks) |
| Styling | Tailwind CSS |
| Build tool | Vite |
| Backend | MockAPI (REST API) |
| Version control | Git and GitHub |

## API endpoints used

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/products` | Fetch all products |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Update a product's price |
| DELETE | `/products/:id` | Delete a product |

Requests that send data use `Content-Type: application/json`. The Base URL and the auth header are defined once in `src/api.js`.

Example POST payload:

```json
{
  "name": "Rose Water Toner",
  "price": 10000,
  "stock": 40,
  "category": "Skincare",
  "image": "https://placehold.co/100x100/fed7aa/444444?text=New"
}
```

Success is checked with `response.ok` (status codes 200 to 299). Any other status shows an error alert.

## Concepts demonstrated

- Component-based structure: `Sidebar`, `StatCards`, `ProductList` and `AddProductForm`
- State with `useState` and data fetching with `useEffect`
- Controlled inputs, and state updates that copy with the spread operator
- Lifting state up: the parent passes a refresh signal to the list through props
- Conditional rendering for alerts and inline editing
- Async code with `fetch`, `async` and `await`
- Rendering lists with `map` and unique keys
- Consuming a REST API: Base URL, endpoints, JSON, status codes and headers
- Mobile-first responsive design with Tailwind breakpoints

## Run it locally

```bash
git clone https://github.com/seyi-akinsuyi/seyikit-cosmetics.git
cd seyikit-cosmetics
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Project structure

```text
public/                   Product images
src/
  api.js                  Base URL and auth header
  App.jsx                 Page layout and shared state
  components/
    Sidebar.jsx           Navigation menu
    StatCards.jsx         Summary cards
    ProductList.jsx       GET, PUT and DELETE
    AddProductForm.jsx    POST
```

## Known limitations

- The stat cards and the sidebar menu are static demo content.
- The Authorization header is simulated. MockAPI does not check it.
- Only a product's price can be edited.
- There is no login, and no input validation yet.
- New products get a default placeholder image.
- Product images are generated placeholders, and the backend is a shared demo API.

## Roadmap

- Login and real authentication
- Search and pagination
- Edit all product fields
- Image upload in the form
- Automated tests
- Live deployment

## Author

**Seyi Akinsuyi**
GitHub: [seyi-akinsuyi](https://github.com/seyi-akinsuyi)