// One-time script: adds the new portfolio projects to MongoDB.
// Run it from the MyPortfolio folder:   node server/seed/addProjects.js
// - If a project with a similar title already exists, it only fills in a missing link/description.
// - Otherwise the project is created.
import mongoose from "mongoose";
import config from "../../config/config.js";
import Project from "../models/project.model.js";

const projects = [
  {
    match: /fridge/i,
    data: {
      title: "Fridge Rescue",
      description:
        "Full-stack MERN app that helps households stop wasting food: users log what is in their fridge, see what expires first and get nudged to use it in time. I designed the wireframes and built the React frontend with my team.",
      link: "https://fridgerescue.onrender.com",
      completion: new Date("2026-12-01"),
    },
  },
  {
    match: /macos|servi repuestos/i,
    data: {
      title: "Servi Repuestos Macos – Parts Catalog",
      description:
        "Online catalog for my dad's Hino and Mack truck-parts business in Colombia. Over 740 parts with search and filters by truck series, engine, transmission and system, and orders through WhatsApp. I built it from the store's inventory spreadsheets and keep it up to date.",
      link: "https://srmacos.netlify.app",
      completion: new Date("2026-11-01"),
    },
  },
  {
    match: /crepe|waffle/i,
    data: {
      title: "Crepes & Waffles",
      description:
        "Restaurant website with menu, ordering, location and a member registration form that uses query strings, cookies and localStorage, plus a live Toronto weather widget. Built solo for COMP125.",
      link: "https://kcastiblancorojas.github.io",
    },
  },
  {
    match: /columbus|bakery/i,
    data: {
      title: "Columbus Bakery Cafe",
      description:
        "Responsive website for a Colombian bakery café: hero slider, menu, online ordering and cart. I handled the design and the front-end build.",
      link: "https://kcastiblancorojas.github.io",
    },
  },
  {
    match: /warehouse|computer source|inventory/i,
    data: {
      title: "Computer Source Database System",
      description:
        "COMP122 group project: an Oracle SQL warehouse and inventory database for a computer-parts supplier, with requirements, ERD, normalization and implementation queries. I worked on the design and the SQL.",
      link: "https://github.com/kcastiblancorojas/warehouse-inventory-database",
    },
  },
];

await mongoose.connect(config.mongoUri, { dbName: "Portfolio" });

for (const { match, data } of projects) {
  const existing = await Project.findOne({ title: match });
  if (existing) {
    if (!existing.link) existing.link = data.link;
    if (!existing.description) existing.description = data.description;
    await existing.save();
    console.log(`kept   : ${existing.title}`);
  } else {
    await Project.create(data);
    console.log(`added  : ${data.title}`);
  }
}

await mongoose.disconnect();
console.log("Done!");
