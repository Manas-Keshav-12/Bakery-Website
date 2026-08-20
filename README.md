# The Crumb Co — Home Bakery Website

A premium, responsive website for **The Crumb Co.**, a home bakery in Hyderabad.

Built with **Node.js, Express.js, EJS, HTML, CSS, and vanilla JavaScript**.

## Customer Journey

**Discover → Browse Catalogue → View Cake → WhatsApp Enquiry → Discuss Details → Visit / Pick Up**

There is no online checkout, cart, payment, or automated ordering. The primary call-to-action is **Enquire on WhatsApp**.

## Tech Stack

- **Backend:** Node.js + Express.js
- **Frontend:** EJS templates, HTML, CSS (modular files), vanilla JavaScript
- **Future database:** MySQL (structure prepared, not yet implemented)

## Project Structure

```
bake-a-tude/
├── app.js                  # Express app entry point
├── package.json
├── .env.example
├── README.md
├── routes/                 # Express route definitions
├── controllers/            # Route controllers
├── data/                   # Temporary JS data (to be replaced by MySQL)
├── views/                  # EJS templates
│   ├── partials/           # Reusable EJS partials
│   ├── categories/         # Category-specific pages
│   └── products/           # Product detail page
├── public/
│   ├── css/                # Modular CSS files
│   ├── js/                 # Modular vanilla JS files
│   └── images/             # Image assets
└── database/
    ├── connection.js       # Future MySQL connection
    └── schema.sql          # Future MySQL schema
```

## Running Locally

```bash
npm install
npm start
```

Visit `http://localhost:3000`.

## Private Concept

This website is a **private concept/prototype** demonstrating how a professional website could represent the bakery. It is not an official store and does not claim official approval.
