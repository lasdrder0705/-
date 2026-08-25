# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout (non-obvious)
- The actual application lives on the **`master`** branch under the **`text/`** directory. The `main` branch only contains a placeholder `README.md` and has an unrelated git history. Run/build commands must be executed from `text/`.
- The product is a single Spring Boot 3.2 (Java 17) monolith: an online bookstore (在线图书销售系统). The backend serves both the REST API (`/api/**`) and the static frontend (`login.html`, `books.html`, etc.) from the same process on port `8080`. There is no separate frontend dev server.

### Services and how to run them
- **MySQL 8** (required, port 3306): must be started manually on every boot — there is no systemd/service auto-start in this container. Start it with `sudo service mysql start`. The `root` user is configured for TCP login as `root` / `123456` (matches `text/src/main/resources/application.properties`).
- **Schema/seed**: JPA runs with `spring.jpa.hibernate.ddl-auto=none`, so tables are NOT auto-created. The schema + seed data must be loaded from `text/database.sql`. Note this script begins with `DROP DATABASE IF EXISTS bookstore;` — it is destructive/re-runnable and will wipe existing data. Load it with `mysql -h 127.0.0.1 -u root -p123456 < text/database.sql`. Only reload if the `bookstore` database is missing.
- **Spring Boot app** (required, port 8080): run in dev mode from `text/` with `mvn spring-boot:run`. Standard startup/test steps are in `text/START.md` and `text/README.md`. On startup a `DataInitializer` (CommandLineRunner) seeds a few rows only if the tables are empty, but the tables themselves must already exist (see schema step above).

### Build / test / lint
- Build: `cd text && mvn clean package` (produces `target/online-bookstore-1.0.0.jar`).
- Tests: there is no `src/test` directory and no test framework wired up, so `mvn test` is a no-op that passes. There is no lint/formatter tooling configured (no checkstyle/spotless); `mvn compile` is the effective static check.
- Java 21 is installed; the project targets Java 17 (`pom.xml`), which compiles/runs fine on 21.

### Test accounts (from `text/database.sql`, passwords stored in plaintext)
- Admin: `admin` / `123456`
- Users: `zhangsan` / `123456`, `lisi` / `123456`
