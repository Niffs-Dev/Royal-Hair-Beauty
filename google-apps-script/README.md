# Waitlist → Google Sheets setup

The website's waitlist forms (the Waitlist section and the promo modal) save
signups to a Google Sheet:

```
Waitlist form → Next.js server action (Vercel) → Apps Script web app → Google Sheet
```

The Apps Script address and its secret are only known to the website's
server, never to visitors' browsers.

## 1. Create the sheet

1. Sign in to the brand's Google account and create a new Google Sheet, for
   example "Royal Hair Beauty Waitlist".
2. You don't need to add any columns. On the first signup, the script creates
   a **Royal Hair Beauty Waitlist** tab with `Timestamp | Email | Source | WhatsApp`
   headers. To use a different tab, change `SHEET_NAME` in the script; it's
   the tab name, not the file name.

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [`waitlist.gs`](./waitlist.gs) from
   this folder and click **Save**.

## 3. Set the secret

1. Generate a long random secret, for example by running
   `openssl rand -hex 32` in a terminal.
2. In the Apps Script editor, open **Project Settings** (the gear icon) →
   **Script Properties** → **Add script property**:
   - Property: `WAITLIST_SECRET`
   - Value: the secret you generated
3. Click **Save script properties**.

## 4. Deploy as a web app

1. Click **Deploy → New deployment**, then pick **Web app** as the type (gear
   icon next to "Select type").
2. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
3. Click **Deploy** and approve the permissions prompt. Google warns that the
   app is unverified; choose **Advanced → Go to … (unsafe)**. This is
   expected for your own scripts.
4. Copy the **Web app URL** (it ends in `/exec`).

"Anyone" is required so the website's server can reach it. Without the secret,
the script rejects every request.

## 5. Connect the website

Set these environment variables:

| Variable                | Value                       |
| ----------------------- | --------------------------- |
| `WAITLIST_SHEET_URL`    | The web app URL from step 4 |
| `WAITLIST_SHEET_SECRET` | The secret from step 3      |

- **Vercel:** Project → Settings → Environment Variables. Add both for
  Production and Preview, then redeploy.
- **Local development:** copy `.env.example` to `.env.local` and fill in both
  values, then restart `npm run dev`.

## 6. Test it

Submit an email through the Waitlist section and through the promo modal.
Both should show "You're on the list!" and appear as new rows within a few
seconds, with sources `waitlist-section` and `promo-modal`. Submitting the
same email again shows "You're already on the list" and doesn't add a row.

## Updating the script later

After editing the script, publish the change with **Deploy → Manage
deployments → (edit) → Version: New version → Deploy**. This keeps the same
URL. Creating a *new deployment* instead gives a new URL that must be updated
in Vercel.
