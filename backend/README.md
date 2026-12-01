# Portfolio Spring Boot host

This Spring Boot application packages and serves the portfolio's Vite production build. It requires Java 17+, Maven, and the Node.js/npm versions supported by the frontend.

From the repository root, build and run the executable JAR:

```shell
cd backend
mvn package
java -jar target/portfolio-host-0.0.1-SNAPSHOT.jar
```

The Maven build runs `npm run build` in `frontend/` and embeds the resulting `frontend/dist/` files in the JAR. The site is served at `http://localhost:8080/`; `GET /api/health` returns `{"status":"UP"}`. Set the `PORT` environment variable to use a different HTTP port.

## CI and deployment

GitHub Actions builds the frontend and runs the Maven verification suite on pushes and pull requests. The repository-root `render.yaml` defines a free Render web service. Its Docker build includes both the frontend and backend, checks `/api/health`, and deploys a commit only after its GitHub checks pass.

To deploy, push the repository to GitHub, sign in to [Render](https://render.com/), choose **New → Blueprint**, and connect the repository. Render reads `render.yaml`; select the branch you want to deploy and create the service. The resulting site is available at `https://portfolio-host.onrender.com` (or the service name you choose), so you do not need to buy a domain or manage a server to get started.

Render's free web services sleep after 15 minutes without traffic and can take about a minute to wake up. Their local filesystem is temporary, so do not use it for user uploads or persistent data. This portfolio currently has no database or upload storage. To use a domain you own later, add it in the Render service's **Settings → Custom Domains** and configure the DNS records Render provides at your domain registrar; a custom domain itself usually costs money. Render also supports rolling back to recent deployments from the service dashboard.