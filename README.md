# 🌍 Countries Explorer

A modern web application built with **Next.js**, **React**, and **TailwindCSS** that allows users to browse and explore detailed information about countries from around the world.

---

## 🚀 Features

* 🔎 **Search** for any country by name
* 🌍 **Filter by region** (Africa, Americas, Asia, Europe, Oceania)
* 🗺️ **Dynamic country pages** with full details
* ⚡ Fast loading using **Next.js App Router**
* 🎨 Clean and responsive UI with **TailwindCSS**
* 🌙 Supports **Light/Dark Mode**
* 🧭 Smooth navigation between pages

---

## 🛠️ Tech Stack

* **Next.js (App Router)**
* **React**
* **TailwindCSS**
* **REST Countries API** (`https://restcountries.com/v3.1/`)


---

## 🔧 Installation & Setup

1. Clone the project:

```
git clone <your-repo-link>
```

2. Install dependencies:

```
npm install
```

3. Start development server:

```
npm run dev
```

4. Visit:

```
http://localhost:3000
```

---

## ✨ How It Works

### 🔹 Fetch All Countries

The app fetches all countries on the main page using the REST Countries API.

### 🔹 Live Search + Filtering

Search works with `includes()` and region filter works with matching the region field.

### 🔹 Dynamic Country Routes

Each country card links to:

```
/country/CCA3_CODE
```

Example:

```
/country/EGY
```

The dynamic page then fetches full details using:

```
https://restcountries.com/v3.1/alpha/{code}
```

---

## 💻 Scripts

```
npm run dev       // Start development server
npm run build     // Build for production
npm start         // Run production
```

---

## 🙌 Acknowledgments

* REST Countries API
* Next.js Team
* TailwindCSS

---

## 👤 Author

**Ehab Elshahat**
Frontend Developer


