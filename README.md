# Roda Roleta

**A word-puzzle game inspired by the Brazilian TV show _Roda a Roda_ (Wheel of Fortune).**

Sign up, spin the wheel and guess the hidden word letter by letter. Each spin sets how many points a correct letter is worth. Land on **"perdeu"** and you lose your turn. Solve the puzzle to bank your score.

## How it works

- **Spin & guess:** the wheel (animated with Framer Motion) assigns a point value from 50 to 950 per spin. Correct letters reveal their spots on the word board and earn points.
- **Word puzzles:** each match draws a random keyword from the database and displays it as a hidden letter board like the TV show.
- **Accounts & scores:** JWT-authenticated signup and login, with matches and scores saved per user.

## Tech stack

| Layer | Tech |
|---|---|
| Backend | Java, Spring Boot (Web, Data JPA, Security), JWT (jjwt) |
| Database | MySQL |
| Frontend | React 18 + Vite, Redux Toolkit, React Router, Axios, Framer Motion |

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new player |
| POST | `/auth/login` | Authenticate and receive a JWT |
| POST | `/user/match` | Start a match (random keyword) |
| POST | `/user/match/save-score` | Save the match score |

## Running locally

**Backend** — create `RoletaBackend/src/main/resources/application.properties` (not committed):

```properties
server.port=8002
spring.datasource.url=jdbc:mysql://<host>:<port>/<database>?ssl-mode=REQUIRED
spring.datasource.username=<your user>
spring.datasource.password=<your password>
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update

# App Properties
gui.app.jwtSecret=<your JWT secret>
gui.app.jwtExpirationMs=86400000
```

```bash
cd RoletaBackend
./mvnw spring-boot:run
```

**Frontend:**

```bash
cd RoletaFrontend
npm install
npm run dev     # http://localhost:5173
```
