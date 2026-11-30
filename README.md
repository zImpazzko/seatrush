# SeatRush

SeatRush is an educational project for building an event ticket booking platform with Java, Spring Boot, React, and PostgreSQL.

The React frontend displays a catalog from local data. The Spring Boot backend exposes a health endpoint and reads events and seats from PostgreSQL through Spring Data JPA. Flyway creates the catalog tables on startup.

## Project structure

| Path | Purpose |
| --- | --- |
| `frontend/` | React application with Vite |
| `backend/` | Spring Boot application, Maven Wrapper, SQL migrations, and tests |
| `compose.yaml` | Local PostgreSQL 18 service |

## Prerequisites

- Docker Desktop with Docker Compose running.
- JDK 25. Set `JAVA_HOME` to the path of your JDK 25 installation for the Maven Wrapper.
- Node.js 24 and npm for the frontend.

The commands below use PowerShell on Windows.

## Start PostgreSQL

Create a `.env` file next to `compose.yaml` in the repository root. Replace `your-local-password` with a password for your local database and keep the value unquoted.

```dotenv
POSTGRES_PASSWORD=your-local-password
```

From the repository root, run the following commands.

```powershell
docker compose up -d db
docker compose exec db pg_isready -h 127.0.0.1 -U seatrush -d seatrush
```

Wait for `accepting connections` before starting the backend. The database and user are both `seatrush`. The JDBC URL is `jdbc:postgresql://127.0.0.1:5433/seatrush`.

Docker stores the database in a named volume. The password in `.env` is used to initialize the database when that volume is new.

## Run the backend

From the repository root, load the database password into PowerShell and move to the backend directory.

```powershell
$passwordLine = Get-Content -LiteralPath .env | Where-Object { $_ -like 'POSTGRES_PASSWORD=*' } | Select-Object -First 1
$env:POSTGRES_PASSWORD = $passwordLine -replace '^POSTGRES_PASSWORD=', ''
cd backend
```

In the same terminal, start Spring Boot. The JVM argument supplies the `Europe/Kyiv` time zone for the PostgreSQL connection.

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.jvmArguments=-Duser.timezone=Europe/Kyiv"
```

On the first run, Flyway creates the `events` and `seats` tables. From a second terminal, check the health endpoint.

```powershell
curl.exe -i http://localhost:8080/api/health
```

Expect HTTP `200` and a JSON body of `{"status":"UP"}`.

## Run the backend tests

Keep PostgreSQL running. Load `POSTGRES_PASSWORD` into the PowerShell session as shown above, then run the following command from `backend/`.

```powershell
.\mvnw.cmd test "-DargLine=-Duser.timezone=Europe/Kyiv"
```

The tests check that Spring starts, the health endpoint returns the expected response, and the catalog repository returns only the selected event's seats in label order. The repository test creates its own records and rolls them back afterward.

## Run the frontend

In a separate PowerShell terminal, start from the repository root.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. The default is `http://localhost:5173`.

From `frontend/`, run `npm.cmd run lint` to check the code and `npm.cmd run build` to create a production build.
