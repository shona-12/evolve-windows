# Evolve Windows

The Evolve Windows website uses Next.js 16 (App Router). The consultation form submits to `POST /api/enquiries`; the server validates and stores enquiries in MySQL and sends an email notification over SMTP.

## Enquiry backend

The existing form submits `name`, `email`, `mobile`, and `city`. Each field is required and validated by the API. The API limits request size and repeated submissions, inserts using parameterized SQL, and returns the existing success response after the database insert. SMTP notification failures do not discard a saved enquiry; the response tells the customer that their enquiry was saved but the team could not be emailed.

There are no project-type or message fields in the current form. The API and table preserve the fields the current website actually collects, along with a generated ID, creation timestamp, and email-notification status.

When no MySQL connection settings are present in development, enquiries are saved as JSON files under `data\enquiries\` for local work. Production does not use this fallback: database configuration is required. The local enquiry folder is excluded from Git.

## MySQL setup

MySQL Workbench is a database client, not a hosted database. A Vercel deployment needs a remotely hosted MySQL server with a public/private network endpoint reachable by Vercel, a database user, and TLS support. Do not use `localhost` as the Vercel database host.

1. In MySQL Workbench, connect to the MySQL server that the website will use. For production, connect Workbench to your remote database provider's host, not only to a local MySQL instance.
2. Open `database\schema.sql` in Workbench and execute it. The script selects `evolve_upvc` and creates the `enquiries` table only if that table does not already exist. It does not drop or overwrite existing data. If a table with that name already exists, inspect its columns before deploying; this script intentionally does not alter it.
3. Configure the database variables in `.env.local` for local development and in the Vercel project settings for each required environment:

   | Variable | Purpose |
   | --- | --- |
   | `DB_HOST` | Hostname supplied by the remote MySQL provider; never `localhost` on Vercel |
   | `DB_PORT` | MySQL port, usually `3306` |
   | `DB_USER` | Database user with access to `evolve_upvc` |
   | `DB_PASSWORD` | That user's password |
   | `DB_NAME` | `evolve_upvc` |
   | `DB_SSL` | `true` when the host requires TLS; certificate verification remains enabled |

4. Copy `.env.example` to `.env.local` and replace blank values with your own local or remote MySQL details. Do not commit `.env.local` or put database variables in `NEXT_PUBLIC_*`.
5. Install dependencies and run the website:

   ```powershell
   npm install
   npm run dev
   ```

If the database provider requires IP allowlisting, configure access for the Vercel deployment using that provider's supported Vercel connectivity or static-egress option. Restrict the database user to the required database and privileges. Do not disable TLS certificate verification to work around certificate errors.

## Email notifications

The existing Nodemailer integration runs on the server after a successful insert. Configure these variables locally and in Vercel; no SMTP credentials are included in source:

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port, typically `587` or `465` |
| `SMTP_USER` | SMTP account username |
| `SMTP_PASSWORD` | SMTP password or provider app password |
| `SMTP_FROM` | Verified sender address and optional display name |
| `ENQUIRY_NOTIFICATION_EMAIL` | Business inbox receiving enquiries |

## Vercel deployment

1. Create a remotely hosted MySQL instance and run the schema against that instance with Workbench.
2. In Vercel, open the project's **Settings → Environment Variables** and add all `DB_*` and `SMTP_*` variables, including `ENQUIRY_NOTIFICATION_EMAIL`, to the environments that need them. Use the remote server hostname, database username/password, database name `evolve_upvc`, and the TLS setting specified by the provider.
3. Ensure the provider allows connections from Vercel and that its MySQL server accepts TLS as configured.
4. Deploy or redeploy the project after setting the variables. Verify with a real test submission and confirm the row appears in `evolve_upvc.enquiries` and the notification reaches the configured inbox.

The MySQL pool is reused within warm Node.js serverless instances and has a bounded per-instance connection count. The total possible connections still depends on the number of Vercel instances; ensure the database plan supports the deployment's concurrency. `DB_HOST`, user, password, database name, and port are required in production. SMTP is configured independently; email failure does not roll back a successfully stored enquiry.

## Verification

Run `npm install`, `npm run build`, and `npm run lint`. A live MySQL connection, insertion, and retrieval additionally require valid remote `DB_*` values and a reachable database. The site does not provide an enquiry-management or public retrieval API; verify inserted rows with MySQL Workbench, for example:

```sql
USE evolve_upvc;
SELECT id, name, email, mobile, city, created_at, notification_status
FROM enquiries
ORDER BY created_at DESC
LIMIT 20;
```
