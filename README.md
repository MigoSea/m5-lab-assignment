# Module 5 Lab Assignment - Shop 2 React (Shopping Cart App)

**Course:** WEB 403/603 Full Stack Web Development — Westcliff University  
**Student:** Migo Sea ([@MigoSea](https://github.com/MigoSea))  
**Repository:** [m5-lab-assignment](https://github.com/MigoSea/m5-lab-assignment)  

---

## Commit #4 - Week 4 Day 3 Lab Assignment (Part 1)
This commit adds a **linear data structure sorting feature** and **price display** to the Shop 2 React application.

### Key Features Added in Commit #4
1. **Product Data & Price Attributes (`src/products.js`):**
   - Added `price` numeric property to each product:
     - Unisex Cologne: `$35` (Ratings: `4`)
     - Apple iWatch: `$199` (Ratings: `3.5`)
     - Unique Mug: `$15` (Ratings: `5`)
     - Mens Wallet: `$48` (Ratings: `4.5`)
2. **State & Sorting Algorithm (`src/App.js`):**
   - Defined `sortType: "normal"` state in `App.js`.
   - Implemented `handleSort` method to handle sorting numerically without `localeCompare`:
     - **Normal:** Arranged by default `id` in ascending order (`a.id - b.id`).
     - **Lowest:** Arranged by `price` in ascending order (`a.price - b.price`).
     - **Highest:** Arranged by `price` in descending order (`b.price - a.price`).
   - Passed `sortType` and `onSort={this.handleSort}` down through `Navbar` to `DisplayProducts`.
3. **Prop Forwarding in Router (`src/navbar.js`):**
   - Forwarded `sortType` and `onSort` props to the root route rendering `<DisplayProducts />`.
4. **Dropdown Menu & Price Display (`src/displayProducts.js`):**
   - Added `Sort Price By:` dropdown menu with `<select onChange={props.onSort}>` containing options `Normal`, `Lowest`, and `Highest`.
   - Rendered red price tag `<span className="text-danger">${product.price}</span>` next to each product title.

---

## Screenshots

| View | Screenshot | Description |
|---|---|---|
| **Normal** | ![Normal Sort](screenshots/browser_sort_normal.png) | Default arrangement sorted by ID (1: Cologne $35, 2: iWatch $199, 3: Mug $15, 4: Wallet $48) |
| **Lowest** | ![Lowest Sort](screenshots/browser_sort_lowest.png) | Sorted by price ascending (Mug $15, Cologne $35, Wallet $48, iWatch $199) |
| **Highest** | ![Highest Sort](screenshots/browser_sort_highest.png) | Sorted by price descending (iWatch $199, Wallet $48, Cologne $35, Mug $15) |

---

## Previous Commits
- **Commit #3 (Week 3 Day 3):** Conditional Cart screen (`props.totalValue > 0`), Check Out button, Facebook OAuth Login (`react-facebook-login`), and Authenticated Check Out greeting screen.
- **Commit #2 (Week 2 Day 3):** Modular components (`products.js`, `navbar.js`, `displayProducts.js`, `cart.js`), React-Bootstrap Modal lightbox with product ratings, `+`/`-` quantity buttons, and cart router.
- **Commit #1 (Week 1 Day 3):** Initial Shop 2 React app with product catalog and `.map().reduce()` total quantity calculation.

---

## How to Run Locally
```bash
cd shopcart
npm install
npm start
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.
