Movie Review App

A full-stack movie review application built with React, Node.js, MySQL, and Material UI (MUI). This project integrates client-side routing, database queries, and user interactions to deliver a dynamic movie search and review platform.

🚀 Features
🔹 Core Pages
- Landing Page (/): Custom introduction to the app.
- Search Page (/Search):
  - Search movies by title, actor, or director.
  - Multi-criteria AND logic for precise filtering.
  - Results display:
    - Movie Title
    - Director(s) (full names, comma-separated if multiple)
    - Average Rating (or N/A if none exist)
    - User Reviews (displayed line by line)
- Review Page (/Review):
  - Submit reviews with title, body, and rating.
  - Store and retrieve data directly from the MySQL database.
  - Integrated with existing Review components from Deliverable 2.
- MyPage (/MyPage):
  - Custom feature page (e.g., trailers, recommendations, or news).
  - Reads/writes from MySQL, extending IMDB schema as needed.
  - Substantially different functionality from Search and Review.

🔹 UI & Navigation
- Global MUI AppBar with 4 navigation buttons:
  - Landing → id="nav-landing"
  - Search → id="nav-search"
  - Review → id="nav-review"
  - MyPage → id="nav-myPage"
- Consistent Material UI theme and styling across all components.

🛠️ Tech Stack
- Frontend: React, Material UI (MUI)
- Backend: Node.js, Express (server.js)
- Database: MySQL (IMDB dataset + custom tables)
- Version Control: GitHub (daily commits, d3 branch, pull requests)
