# Maali At Home

A multi-page home-gardening service website with a booking flow, customer stories, portfolio content and a protected admin dashboard.

## Stack

- Next.js 16, React 19 and TypeScript
- Tailwind CSS with a custom editorial design system
- PostgreSQL with Prisma ORM
- Local VPS file storage for approved images
- Caddy as the HTTPS reverse proxy
- systemd for process management
- No Docker

## Main routes

- `/` — homepage
- `/services` and `/services/[slug]` — service catalogue and details
- `/our-work` and `/our-work/[slug]` — concepts and approved completed projects
- `/testimonials` — consent-based customer stories
- `/book` — consultation request with space-photo uploads
- `/contact` and `/faqs`
- `/admin/login` — protected admin dashboard

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

The public site can be previewed without PostgreSQL. Booking, contact and admin operations require `DATABASE_URL`.

For a local or VPS PostgreSQL database:

```bash
npm run db:deploy
ADMIN_NAME="Maali Admin" ADMIN_EMAIL="admin@example.com" ADMIN_PASSWORD="a-long-private-password" npm run admin:create
```

Do not store the admin password in the repository or leave `ADMIN_PASSWORD` in the production environment file after account creation.

## Required production configuration

Copy `.env.example` to `/etc/maali-at-home.env` and replace every placeholder. The important values are:

- `DATABASE_URL`
- `AUTH_SECRET`
- `UPLOAD_DIR=/var/lib/maali-at-home/uploads`
- public site URL, email, phone and WhatsApp number

Create `AUTH_SECRET` with:

```bash
openssl rand -base64 48
```

## VPS deployment

The following layout is assumed:

```text
/var/www/maali-at-home             application source
/var/lib/maali-at-home/uploads     persistent uploaded images
/etc/maali-at-home.env             secrets and runtime configuration
```

Typical first deployment:

```bash
sudo adduser --system --group --home /var/www/maali-at-home maali
sudo install -d -o maali -g maali /var/www/maali-at-home
sudo install -d -o maali -g maali /var/lib/maali-at-home/uploads
sudo install -m 0600 .env.example /etc/maali-at-home.env

# Copy or clone the project into /var/www/maali-at-home, then:
sudo -u maali npm ci
sudo -u maali npm run build
sudo -u maali npm run db:deploy
```

Create the first admin with temporary environment values:

```bash
sudo -u maali env \
  DATABASE_URL="postgresql://..." \
  ADMIN_NAME="Maali Admin" \
  ADMIN_EMAIL="admin@example.com" \
  ADMIN_PASSWORD="use-a-strong-password" \
  npm run admin:create
```

Install the service and Caddy configuration:

```bash
sudo cp deploy/maali-at-home.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now maali-at-home

sudo cp deploy/Caddyfile.example /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Update the example domains before reloading Caddy. Point the domain A/AAAA records to the VPS and keep only SSH, HTTP and HTTPS open in the firewall. PostgreSQL should listen on localhost/private networking, not the public internet.

## Updating the application

```bash
sudo -u maali npm ci
sudo -u maali npm run db:deploy
sudo -u maali npm run build
sudo systemctl restart maali-at-home
```

## Backups

`deploy/backup.sh` creates a PostgreSQL custom-format dump and an upload archive, retaining local copies for 14 days.

```bash
sudo install -m 0750 deploy/backup.sh /usr/local/sbin/maali-at-home-backup
```

Schedule it with a root cron entry or systemd timer and copy backups to a separate provider or machine. A backup stored only on the same VPS is not sufficient for disaster recovery.

## Before launch

- Replace placeholder phone and WhatsApp values.
- Review the draft privacy policy and terms with the business owner.
- Sync default services from the admin dashboard.
- Add only approved customer projects and testimonials.
- Verify the domain, email, database backup and upload-directory permissions.
