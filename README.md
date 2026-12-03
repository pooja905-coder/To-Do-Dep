# Todo List — Spring Boot + PostgreSQL (Neon) + Render

This repository is prepared for deployment as a Docker web service on Render, with a PostgreSQL database hosted by Neon.

## Deploy for free within provider limits

### 1. Push this project to GitHub
1. Create a GitHub account and a new repository.
2. Upload the contents of this `todo-app` folder (the `pom.xml`, `Dockerfile`, `src/`, and this README should be at the repository root).

### 2. Create a Neon PostgreSQL database
1. Create a free project at https://neon.com/.
2. In the Neon dashboard, open the connection details and copy the host, database name, username, and password.
3. Build the JDBC URL in this format:

   `jdbc:postgresql://YOUR_NEON_HOST/YOUR_DATABASE?sslmode=require`

   Replace the host and database with the values shown by Neon. Do not include the `postgresql://` scheme; the Spring JDBC URL must start with `jdbc:postgresql://`.
4. Keep the username and password for the next step. Never commit credentials to GitHub.

### 3. Create the Render web service
1. Open https://render.com/ and choose **New → Web Service**.
2. Connect the GitHub repository containing this project.
3. Select **Docker** as the runtime/environment.
4. Select the **Free** instance if it is offered for your account/region.
5. In the service's **Environment** settings, add:
   - `DATABASE_URL` = the JDBC URL from step 2
   - `DB_USERNAME` = the Neon database username
   - `DB_PASSWORD` = the Neon database password
6. Create/deploy the service. Render builds the Docker image and starts the app.

### 4. Open the app
Use the `onrender.com` URL shown on the Render service page. The frontend is served by Spring Boot at `/`; the API is under `/api/todos`.

## Run locally

Requires JDK 17+ and Maven. Set the same three environment variables (`DATABASE_URL`, `DB_USERNAME`, `DB_PASSWORD`) in your shell, then run:

`mvn spring-boot:run`

The app listens on port 8080 by default.

## Free-tier notes

- “Free” means staying within the current free quotas and terms of both providers. Quotas and availability can change.
- Render free web services can spin down after inactivity, so the first request after a quiet period may take a little time.
- Free database compute/storage is limited. Review Neon's current limits and usage dashboard.
- Free plans are not a guarantee of uninterrupted, always-on production service. Back up important data.
- This project uses Hibernate `ddl-auto=update`; for a production app with important data, use managed database migrations and backups.

## Project configuration

- Java 17
- Spring Boot 3.2.5
- PostgreSQL JDBC driver
- Dockerfile for Render
- Credentials supplied through environment variables, not source code
