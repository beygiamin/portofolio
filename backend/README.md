# Portfolio Spring Boot host

This Spring Boot application packages and serves the portfolio's Vite production build. It requires Java 17+, Maven, and the Node.js/npm versions supported by the frontend.

From the repository root, build and run the executable JAR:

```shell
cd backend
mvn package
java -jar target/portfolio-host-0.0.1-SNAPSHOT.jar
```

The Maven build runs `npm run build` in `frontend/` and embeds the resulting `frontend/dist/` files in the JAR. The site is served at `http://localhost:8080/`; `GET /api/health` returns `{"status":"UP"}`. Set the `PORT` environment variable to use a different HTTP port.