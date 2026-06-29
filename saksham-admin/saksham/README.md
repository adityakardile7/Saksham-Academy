# Saksham IAS Academy — Full Stack Web App

**Stack:** React + Tailwind CSS (frontend) · Spring Boot (backend) · MySQL (database)

---

## Project Structure

```
saksham/
├── backend/          ← Spring Boot project
│   ├── pom.xml
│   └── src/main/java/com/saksham/
│       ├── SakshamApplication.java
│       ├── config/
│       │   ├── CorsConfig.java        ← Allows React dev server
│       │   └── DataSeeder.java        ← Seeds DB on first run
│       ├── model/
│       │   ├── Student.java
│       │   ├── Course.java
│       │   ├── Enquiry.java
│       │   └── ExamType.java          ← Enum: UPSC / MPSC / POLICE
│       ├── repository/
│       │   ├── StudentRepository.java
│       │   ├── CourseRepository.java
│       │   └── EnquiryRepository.java
│       ├── service/
│       │   ├── StudentService.java
│       │   ├── CourseService.java
│       │   └── EnquiryService.java
│       ├── controller/
│       │   ├── StudentController.java
│       │   ├── CourseController.java
│       │   └── EnquiryController.java
│       └── dto/
│           ├── EnquiryRequest.java
│           └── ApiResponse.java
│
└── frontend/         ← React + Vite + Tailwind project
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── services/api.js            ← All API calls (axios)
        ├── hooks/useFetch.js          ← Generic fetch hook
        └── components/
            ├── Navbar/Navbar.jsx
            ├── Hero/Hero.jsx
            ├── HallOfFame/
            │   ├── HallOfFame.jsx     ← Auto-scroll + filter
            │   └── StudentCard.jsx
            ├── Courses/Courses.jsx
            ├── Library/Library.jsx
            ├── Contact/Contact.jsx    ← Enquiry form with validation
            └── Footer/Footer.jsx
```

---

## Step 1 — Setup MySQL Database

Open MySQL and run:

```sql
CREATE DATABASE saksham_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## Step 2 — Configure Backend

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/saksham_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

## Step 3 — Run the Backend

```bash
cd backend
mvn spring-boot:run
```

- Server starts at: **http://localhost:8080**
- Tables are auto-created by Hibernate (`ddl-auto=update`)
- Sample data (15 students + 3 courses) is seeded automatically on first run

### API Endpoints

| Method | URL                        | Description               |
|--------|----------------------------|---------------------------|
| GET    | /api/students              | All students              |
| GET    | /api/students?exam=UPSC    | Filter by exam type       |
| POST   | /api/students              | Add a student             |
| DELETE | /api/students/{id}         | Delete a student          |
| GET    | /api/courses               | All courses               |
| POST   | /api/courses               | Add a course              |
| DELETE | /api/courses/{id}          | Delete a course           |
| POST   | /api/enquiries             | Submit enquiry (with validation) |

---

## Step 4 — Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

- App opens at: **http://localhost:5173**
- Vite proxy automatically forwards `/api/*` calls to Spring Boot on port 8080

---

## Features

### Homepage
- **Sticky Navbar** with smooth scroll navigation + mobile hamburger menu
- **Hero section** with headline, stats, and CTA buttons
- **Announcement strip** for batch notices

### Hall of Fame (Auto-Scroll)
- Cards scroll automatically right-to-left in an infinite loop
- **Pause on hover** — scroll stops when you hover over the ticker
- **Filter buttons** — All / UPSC / MPSC / Police (fetches from API each time)
- Gold / Silver / Bronze top borders for top rankers
- Color-coded badges per exam type

### Courses
- Fetched from DB — 3 courses (UPSC, MPSC, Police Bharti)
- Featured card (MPSC) shown with purple background
- Tags displayed per course

### Library Section
- Split layout with always-open status indicator

### Contact / Enquiry Form
- Client-side validation (required fields + mobile format)
- Calls POST /api/enquiries and shows success/error feedback
- All enquiries saved to MySQL `enquiries` table

---

## Build for Production

```bash
# Frontend
cd frontend && npm run build   # Output in frontend/dist/

# Backend
cd backend && mvn clean package
java -jar target/saksham-backend-1.0.0.jar
```

To serve the React build from Spring Boot, copy `frontend/dist/` into `backend/src/main/resources/static/`.
