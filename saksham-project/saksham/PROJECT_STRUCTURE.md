# Saksham IAS Academy — Project Structure

saksham/
├── backend/                        ← Spring Boot
│   └── src/main/
│       ├── java/com/saksham/
│       │   ├── controller/         ← REST API endpoints
│       │   ├── model/              ← JPA Entity classes
│       │   ├── repository/         ← Spring Data JPA repos
│       │   ├── service/            ← Business logic
│       │   └── dto/                ← Data Transfer Objects
│       └── resources/
│           ├── application.properties
│           └── data.sql            ← Seed data
└── frontend/                       ← React + Tailwind
    └── src/
        ├── components/
        │   ├── Navbar/
        │   ├── Hero/
        │   ├── HallOfFame/
        │   ├── Courses/
        │   └── Footer/
        ├── pages/
        ├── hooks/
        └── api/                    ← Axios API calls
