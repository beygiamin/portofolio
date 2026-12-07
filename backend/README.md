# Portfolio Spring Boot host

This Spring Boot 4.2 application packages and serves the portfolio's Vite production build. It requires Java 27, Maven, and Node.js 22/npm.

From the repository root, build and run the executable JAR:

```shell
cd backend
mvn package
java -jar target/portfolio-host-0.0.1-SNAPSHOT.jar
```

The Maven build runs `npm run build` in `frontend/` and embeds the resulting `frontend/dist/` files in the JAR. The site is served at `http://localhost:8080/`; `GET /api/health` returns `{"status":"UP"}`. Set `PORT` to use a different HTTP port. The application requires a persistent PostgreSQL database configured through `DATABASE_URL`; local tests use an in-memory H2 database.

Before running the JAR locally, set `DATABASE_URL` to a PostgreSQL connection URL and `TESTIMONIAL_ADMIN_TOKEN` to a private token.

Persistence uses Spring Data JPA with Hibernate. Flyway applies the versioned schema migrations, and Hibernate validates the mapped schema at startup.

## Backend structure

Java code lives under `com.systemdisturber.portfolio`, with the application entry point at the package root so Spring scans each layer:

- `controller/` handles HTTP routes.
- `dto/` defines request and response payloads.
- `service/` contains application logic and transaction boundaries.
- `repository/` contains Spring Data persistence interfaces.
- `entity/` contains Hibernate/JPA entities.
- `config/` contains application configuration.

## CI and deployment

GitHub Actions builds the frontend and runs the Maven verification suite on pushes and pull requests. The repository-root `render.yaml` defines a free Render web service. Its Docker build includes both the frontend and backend, checks `/api/health`, and deploys a commit only after its GitHub checks pass.

To deploy, push the repository to GitHub, sign in to [Render](https://render.com/), choose **New → Blueprint**, and connect the repository. Render reads `render.yaml`; select the branch you want to deploy and create the service. Set the prompted `DATABASE_URL` to a persistent PostgreSQL connection URL, and `TESTIMONIAL_ADMIN_TOKEN` to a long, random secret (for example, generate one with `openssl rand -hex 32`). A JDBC URL such as `jdbc:postgresql://host:5432/database?sslmode=require` and provider URLs such as `postgresql://user:password@host/database?sslmode=require` are supported. Keep both values private and set them only in Render's environment settings. The resulting site is available at `https://portfolio-host.onrender.com` (or the service name you choose).

## Visitor notes and view counts

The guestbook accepts names (up to 80 characters) and notes (up to 1,000 characters). Notes are kept private until approved. `GET /api/testimonials` returns approved notes; `POST /api/testimonials` accepts a JSON body such as `{"name":"Visitor","message":"Great site!"}`. The view counter records one visit per browser-tab session, using a random session identifier, and stores the count in PostgreSQL.

Use the secret `TESTIMONIAL_ADMIN_TOKEN` as a bearer token to review pending submissions:

```shell
curl -H "Authorization: Bearer $TESTIMONIAL_ADMIN_TOKEN" https://your-site.example/api/admin/testimonials
curl -X PATCH -H "Authorization: Bearer $TESTIMONIAL_ADMIN_TOKEN" https://your-site.example/api/admin/testimonials/1/approve
curl -X DELETE -H "Authorization: Bearer $TESTIMONIAL_ADMIN_TOKEN" https://your-site.example/api/admin/testimonials/1
```

Replace `1` with the submission ID returned in the pending list. Admin routes return `401` unless the token is configured and matches.

Render's free web services sleep after 15 minutes without traffic and can take about a minute to wake up. Their local filesystem is temporary; the counter and visitor notes are stored in PostgreSQL instead. To use a domain you own later, add it in the Render service's **Settings → Custom Domains** and configure the DNS records Render provides at your domain registrar. Render also supports rolling back to recent deployments from the service dashboard.