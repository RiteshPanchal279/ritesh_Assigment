# React + Redux Admin Dashboard

A professional **React Admin Dashboard** built with **Redux Toolkit**, **React Router**, and **Tailwind CSS**. The application demonstrates **authentication**, **protected routes**, and **full CRUD operations** using the **DummyJSON API**.

This project was created as part of an interview assignment to showcase best practices in modern React development.

---

## 🚀 Features

* 🔐 User Authentication (Login)
* 🛡️ Protected Routes using React Router
* 📦 Redux Toolkit for State Management
* 🔄 Full CRUD Operations (Create, Read, Update, Delete)
* 🧩 Reusable Components & Clean Folder Structure
* 🎨 Modern UI with Tailwind CSS
* ⚡ Async API handling with `createAsyncThunk`

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **State Management:** Redux Toolkit
* **Routing:** React Router v6
* **Styling:** Tailwind CSS
* **API:** DummyJSON (Mock Backend)

---

## 🔐 Authentication

Authentication is implemented using DummyJSON's auth API:

```
POST https://dummyjson.com/auth/login
```

* On successful login, a JWT token is returned
* Token is stored in **Redux state** and **localStorage**
* Protected routes are accessible only when the token exists

> ⚠️ DummyJSON is a mock API. Tokens are for demo purposes only.

---

## 📦 CRUD Operations (Products)

CRUD operations are implemented for **Products**:

| Operation | Description                           |
| --------- | ------------------------------------- |
| Create    | Add a new product using modal form    |
| Read      | Fetch and display products in a table |
| Update    | Edit existing product details         |
| Delete    | Remove a product                      |

> Note: DummyJSON does not persist data. Updates are reflected in Redux state only.

---

## 🗂️ Folder Structure

```
src/
│── components/
│   ├── ProductModal.jsx
│
│── features/
│   ├── auth/
│   │   └── authSlice.js
│   ├── products/
│   │   └── productSlice.js
│
│── pages/
│   ├── Login.jsx
│   ├── Products.jsx
│   └── Dashboard.jsx
│
│── services/
│   └── api.js
│
│── store.js
│── App.jsx
│── main.jsx
```

---

## 🧠 Key Concepts Used

* `createAsyncThunk` for API calls
* Global state management with Redux Toolkit
* Nested routing using `Outlet`
* Route protection via authentication token
* Optimistic UI updates for CRUD operations

---

## ▶️ Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run the application

```bash
npm run dev
```

### 3️⃣ Login Credentials (Test User)

```
Username: emilys
Password: emilyspass
```

---

## 🧪 Known Limitations

* DummyJSON does not persist created/updated/deleted data
* No real backend or database is used
* Authentication is for demonstration only

---

## 🔮 Future Improvements

* Pagination & Search
* Role-based access control
* Form validation
* Toast notifications
* Backend integration with real database

---

## 👨‍💻 Author

**Ritesh Panchal**

---

## 📄 License

This project is for educational and interview purposes only.
