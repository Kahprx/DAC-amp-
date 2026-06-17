Deployment guide — Ubuntu / CentOS
=================================

This guide shows two production-friendly options to run the app on a server:

- Docker Compose (recommended): runs `postgres`, `redis`, and `backend` containers.
- Host Nginx + Docker backend: use system Nginx for TLS (Certbot) and proxy to backend.

Files added in this repo:

- `deploy/nginx/dac-amp.conf` — example Nginx site config (edit `server_name` and upstreams).
- `deploy/systemd/docker-compose-app.service` — systemd unit template to run `docker compose up -d` on boot.

Quick checklist (Docker Compose)
--------------------------------
1. Install Docker & Docker Compose on the server.
   - Ubuntu (22.04+):
     ```bash
     sudo apt update
     sudo apt install -y ca-certificates curl gnupg lsb-release
     curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
     echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
     sudo apt update
     sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
     sudo systemctl enable --now docker
     ```

   - CentOS / RHEL (8+): follow Docker official instructions (install `docker` and `docker-compose-plugin`).

2. Copy `.env.docker` to `.env` and edit if needed:
   ```bash
   cp backend/.env.docker backend/.env
   # Edit backend/.env if you need custom credentials
   ```

3. Build & start the stack:
   ```bash
   cd backend
   docker compose up -d --build
   ```

4. (Optional) Enable service at boot using the systemd unit template:
   ```bash
   sudo cp deploy/systemd/docker-compose-app.service /etc/systemd/system/docker-compose-app.service
   sudo sed -i 's#/path/to/your/repo/backend#/home/ubuntu/your-repo/backend#' /etc/systemd/system/docker-compose-app.service
   sudo systemctl daemon-reload
   sudo systemctl enable --now docker-compose-app.service
   ```

5. Check logs:
   ```bash
   docker compose logs -f backend
   ```

Using Nginx + Certbot (TLS)
---------------------------
You can use host Nginx to serve static frontend files and proxy requests to the backend container.

1. Install Nginx and Certbot (Ubuntu example):
   ```bash
   sudo apt install -y nginx
   sudo apt install -y certbot python3-certbot-nginx
   sudo systemctl enable --now nginx
   ```

2. Put the frontend production files in `/var/www/dac-amp` (on the host):
   ```bash
   # on your dev machine:
   npm run build   # run from repo root
   scp -r dist/* user@server:/tmp/dist_upload/
   # on the server:
   sudo mkdir -p /var/www/dac-amp
   sudo cp -r /tmp/dist_upload/* /var/www/dac-amp/
   sudo chown -R www-data:www-data /var/www/dac-amp
   ```

3. Install Nginx site config (edit `server_name` in `deploy/nginx/dac-amp.conf`):
   ```bash
   sudo cp deploy/nginx/dac-amp.conf /etc/nginx/sites-available/dac-amp
   sudo ln -s /etc/nginx/sites-available/dac-amp /etc/nginx/sites-enabled/dac-amp
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. Obtain TLS certificates with Certbot (nginx plugin):
   ```bash
   sudo certbot --nginx -d example.com -d www.example.com
   ```
   Certbot will automatically update the Nginx config to use the certificates and reload Nginx.

Notes / tips
------------
- If Nginx runs on the host and backend runs in Docker, set `proxy_pass` to `http://127.0.0.1:4000` in the nginx config.
- If Nginx is a service in Docker Compose, set `proxy_pass` to `http://backend:4000` and run Nginx within the same compose network.
- Ensure firewall (ufw or firewalld) allows HTTP (80) and HTTPS (443):
  ```bash
  sudo ufw allow 80/tcp
  sudo ufw allow 443/tcp
  ```

Security
--------
- Use strong, unique values for `JWT_SECRET` and database passwords.
- For production DB, create dedicated Postgres user and do not expose Postgres port publicly.

If you want, I can:
- generate a ready-to-use `nginx` container service block for `docker-compose.yml`, or
- create an `nginx` Dockerfile and config that serves the built frontend inside the Compose stack.
