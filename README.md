# Lighthouse Concierge Services website

Website for Lighthouse Concierge Services, built with [Astro](https://astro.build) as plain static files.

## Requirements

- [Node.js](https://nodejs.org) 22.23.4 or newer
- npm (included with Node.js)

## Run locally

1. Install the dependencies:

   ```sh
   npm ci
   ```

2. Start the development server:

   ```sh
   npm run dev
   ```

3. Open http://localhost:4321/ in your browser. The page reloads when you save a change.

Press `Ctrl+C` in the terminal to stop the server.

## Build and preview

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run build`   | Builds the site into `dist/`. Those files are what gets hosted. |
| `npm run preview` | Serves the built `dist/` folder at http://localhost:4321/.      |

## Deploy

The site is plain static files, so it can be hosted on Netlify (free) or on a GoDaddy Web Hosting plan. Point the domain at only one of them at a time.

The domain, **concierge-4u.com**, is registered at GoDaddy and uses GoDaddy's DNS. Change DNS records only with the client's OK. DNS changes usually take effect within an hour, but can take up to 48 hours.

### Option A: Netlify (free)

The Free plan includes custom domains and HTTPS. It gives 300 credits a month with a hard limit: each production deploy uses 15 credits and each GB of traffic uses 20, and the site pauses until next month if the credits run out. Check [Netlify pricing](https://www.netlify.com/pricing/) for current numbers.

#### Deploy the site

Choose one way:

- **From GitHub (redeploys on every push to `main`):**
  1. Sign in to [Netlify](https://app.netlify.com/) and go to **Projects**.
  2. Select **Add new project** > **Import an existing project**, choose GitHub, and pick this repository.
  3. Check the build settings: build command `npm run build`, publish directory `dist`.
  4. Select **Deploy**.
- **By hand (redeploys only when you upload):**
  1. Run `npm ci` and `npm run build`.
  2. Sign in to [Netlify Drop](https://app.netlify.com/drop) and drag the `dist` folder onto the page.
  3. To update the site later, rebuild and drag the new `dist` folder onto the project's **Deploys** page.

Netlify gives the site an address like `your-project.netlify.app`. Open it to check the site before connecting the domain.

#### Connect concierge-4u.com

1. In the Netlify project, go to **Domain management**, select **Add a domain**, and enter `concierge-4u.com`. Netlify adds both `concierge-4u.com` and `www.concierge-4u.com`.
2. In GoDaddy, open the [DNS records for concierge-4u.com](https://dcc.godaddy.com/control/dnsmanagement?domainName=concierge-4u.com) and set:

   | Type  | Name  | Value                                             |
   | ----- | ----- | ------------------------------------------------- |
   | A     | `@`   | `75.2.60.5`                                       |
   | CNAME | `www` | `your-project.netlify.app` (your Netlify address) |

3. Delete every other `A` and `AAAA` record named `@`, including GoDaddy's default "Parked" record. More than one `A` record on `@` stops Netlify from issuing the HTTPS certificate.
4. If the domain has **Forwarding** set up in GoDaddy, remove it.
5. Back in Netlify, wait for it to detect the new DNS records. Netlify then adds a free HTTPS certificate on its own.
6. Netlify recommends setting `www.concierge-4u.com` as the primary domain when DNS stays at GoDaddy. If you do, change `site` in `astro.config.mjs` to `https://www.concierge-4u.com` and redeploy, so the sitemap lists the same address.

See Netlify's [external DNS guide](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) for details.

### Option B: GoDaddy Web Hosting

Use this if the GoDaddy account that owns the domain already has a Web Hosting (cPanel) plan.

#### Upload the site

1. Run `npm ci` and `npm run build`.
2. Zip the **contents** of the `dist` folder (not the folder itself), so `index.html` sits at the top of the zip.
3. In GoDaddy, go to [My Products](https://account.godaddy.com/products), select **Manage** next to the Web Hosting plan, and open **File Manager** for the site.
4. Open `public_html`. Move or delete any old site files there, after confirming nobody needs them.
5. Select **Upload**, upload the zip, then right-click it and select **Extract**. Delete the zip afterwards.
6. To update the site later, rebuild and repeat steps 2 to 5. Replace the old files, including the `_astro` folder, so no stale files are left behind.

#### Connect concierge-4u.com

1. If the plan was set up with `concierge-4u.com` as its primary domain, GoDaddy usually points the domain at it for you. Check by opening the domain in a browser.
2. If the site doesn't show, find the hosting server's IP address: in the hosting dashboard, go to **Settings** > **Server**.
3. In the [DNS records for concierge-4u.com](https://dcc.godaddy.com/control/dnsmanagement?domainName=concierge-4u.com), set:

   | Type  | Name  | Value                         |
   | ----- | ----- | ----------------------------- |
   | A     | `@`   | the hosting server IP address |
   | CNAME | `www` | `@`                           |

4. Delete every other `A` and `AAAA` record named `@`, and remove any **Forwarding** set up for the domain.

#### Turn on HTTPS

1. In cPanel, open **SSL/TLS Status**. If the plan includes AutoSSL, select **Run AutoSSL** and wait for the domain to show **AutoSSL Domain Validated**. If not, the plan needs an SSL certificate from GoDaddy.
2. AutoSSL doesn't send visitors to HTTPS on its own. In File Manager, create a file named `.htaccess` in `public_html` with:

   ```apache
   RewriteEngine On
   RewriteCond %{HTTPS} off
   RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   ```

   If `public_html` already has a `.htaccess` file, add these lines to the top of it instead. File Manager may hide it: turn on **Show Hidden Files** in File Manager's **Settings** to see it. Keep this file when you replace the site files.

## Troubleshooting on Windows 11

If `npm run dev` or `npm run build` fails with `Cannot find native binding` or `An Application Control policy has blocked this file`, Windows Smart App Control is blocking the native files that Astro and its bundler use. Fix it in one of two ways:

- Turn off Smart App Control in **Windows Security > App & browser control > Smart App Control settings**. This affects the whole computer, and some Windows versions can't turn it back on without resetting Windows.
- Run the project inside [WSL](https://learn.microsoft.com/windows/wsl/), from the Linux file system, after running `npm ci` there.
