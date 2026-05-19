# PRAVIN A - Portfolio Website

A modern static portfolio website for PRAVIN A, focused on Semiconductor, VLSI, Verilog HDL, FPGA prototyping, and EDA tool experience.

The site is built only with HTML, CSS, and JavaScript. It uses a dark app-style layout with a profile sidebar, tabbed content panels, moving carousel, filtered projects, resume blocks, achievements, and a contact form.

## Features

- Dark responsive portfolio layout
- Left profile card with contact details and social links
- Tab navigation for About, Resume, Projects, Achievements, Certifications, and Contact
- Moving achievements carousel
- Project category filters
- Animated project cards
- Skill progress bars
- Contact form opens a ready-to-send email message
- Show Resume button that opens a separate resume page with the local PDF
- Data-driven project and achievement cards for easy content updates
- Data-driven certification cards with learning bullet points
- No frameworks, no backend, no build step

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
personel_porfolio/
+-- PRAVIN A - Portfolio.html
+-- resume.html
+-- README.md
+-- PRAVIN A - Portfolio_files/
    +-- style.css
    +-- script.js
    +-- PRAVIN_A_Resume.pdf
    +-- pravin_photo.jpeg
    +-- eSim.jpeg
    +-- 1_tops.jpg
    +-- selfe_hack.jpg
    +-- skillrack.jpg
    +-- nptel.jpg
```

## Main Sections

### About

Introduces PRAVIN A as an aspiring Semiconductor and VLSI Engineer and highlights VLSI fundamentals, EDA tool practice, FPGA thinking, and continuous learning.

### Resume

Shows experience, education, and skill progress bars for VLSI Design, Verilog HDL, FPGA Prototyping, EDA Tools, Python, and C/C++.

### Projects

Includes filterable project cards for RTL, FPGA, and Web projects:

- Electronic Voting System
- Portfolio Website
- FPGA-Based Border Intrusion Detection System

### Achievements

Displays internship, national program, hackathon, Skillrack, and NPTEL highlights using local image assets.

### Certifications

Displays licenses and certifications as sharp cards with certificate visuals, issuer/date details, and bullet points about what was learned.

### Contact

The contact form opens the visitor's email app with the message addressed to:

```text
pravin.a2024ece@sece.ac.in
```

This keeps the static site independent of external form services.

### Resume PDF

The `Show Resume` button opens a separate website page:

```text
resume.html
```

That page shows only the PDF:

```text
PRAVIN A - Portfolio_files/PRAVIN_A_Resume.pdf
```

## How to Run Locally

1. Open the project folder.
2. Double-click `PRAVIN A - Portfolio.html`.
3. The website will open in your browser.

No installation is required.

## How to Edit

- Edit website content in `PRAVIN A - Portfolio.html`.
- Edit layout, colors, carousel styling, and responsive design in `PRAVIN A - Portfolio_files/style.css`.
- Add, delete, or update project cards in the `portfolioData.projects` array inside `PRAVIN A - Portfolio_files/script.js`.
- Add, delete, or update achievement cards in the `portfolioData.achievements` array inside `PRAVIN A - Portfolio_files/script.js`.
- Add, delete, or update certification cards in the `portfolioData.certifications` array inside `PRAVIN A - Portfolio_files/script.js`.
- Edit tab switching, contact toggle, project filters, and animation behavior in `PRAVIN A - Portfolio_files/script.js`.
- Replace images inside `PRAVIN A - Portfolio_files/` and update image paths if file names change.

## Mobile Support

The layout uses responsive grids and mobile breakpoints for tablets, phones, and small screens. New project and achievement cards automatically wrap into the available space.

## Deployment

This portfolio can be hosted on any static hosting platform:

- GitHub Pages
- Netlify
- Vercel
- Neocities

Upload both the HTML file and the `PRAVIN A - Portfolio_files` folder together so the CSS, JavaScript, and images load correctly.

## Author

**PRAVIN A**  
Aspiring Semiconductor and VLSI Engineer  
Namakkal, Tamil Nadu, India
