# SL Exterior Solutions — Website Documentation

> Complete guide to managing, updating, and deploying your website.
> Phone: 682-377-3610 | Email: slexteriorsolutions@gmail.com

---

## Table of Contents

1. [Overview](#1-overview)
2. [File Structure](#2-file-structure)
3. [Deploying to Vercel](#3-deploying-to-vercel)
4. [How to Replace the Logo](#4-how-to-replace-the-logo)
5. [How to Replace Photos](#5-how-to-replace-photos)
6. [How to Add Calendly](#6-how-to-add-calendly)
7. [How to Add Google Forms](#7-how-to-add-google-forms)
8. [How to Connect Google Analytics](#8-how-to-connect-google-analytics)
9. [How to Connect Google Search Console](#9-how-to-connect-google-search-console)
10. [How to Update the Phone Number](#10-how-to-update-the-phone-number)
11. [How to Edit Services](#11-how-to-edit-services)
12. [How to Update SEO Text](#12-how-to-update-seo-text)

14. [Maintenance Tips](#14-maintenance-tips)
15. [Support](#15-support)

---

## 1. Overview

This website is a static HTML/CSS/JavaScript site built for SL Exterior Solutions, a professional exterior cleaning company serving the Dallas–Fort Worth area. Because it is a static site (no database or server-side code), it is:

- **Fast** — pages load almost instantly
- **Secure** — no backend to hack
- **Free or very cheap to host** — services like Vercel host static sites for free
- **Easy to edit** — everything is plain HTML files you can open in any text editor

### Technology Stack

| File Type | Purpose |
|-----------|---------|
| `.html` | Page content and structure |
| `/css/style.css` | All visual styling (colors, fonts, layout) |
| `/js/script.js` | Interactive behavior (menu, animations) |
| `/assets/` | Images, logos, and icons |
| `sitemap.xml` | Tells Google about all your pages |
| `robots.txt` | Tells search engine crawlers what to index |
| `manifest.json` | Makes the site installable as a mobile app |

---

## 2. File Structure

```
sl-exterior-solutions/
├── index.html               ← Homepage
├── about.html               ← About page
├── services.html            ← All services overview
├── commercial.html          ← Commercial services
├── residential.html         ← Residential services
├── gallery.html             ← Photo gallery
├── reviews.html             ← Customer reviews
├── faq.html                 ← Frequently asked questions
├── contact.html             ← Contact page
├── free-quote.html          ← Quote request page
├── commercial-maintenance.html ← Commercial maintenance program
├── service-areas.html       ← Cities we serve
├── privacy.html             ← Privacy policy
├── terms.html               ← Terms of service
├── 404.html                 ← Page not found
├── sitemap.xml              ← Search engine sitemap
├── robots.txt               ← Search engine instructions
├── manifest.json            ← PWA manifest
├── README.md                ← This file
├── css/
│   └── style.css            ← All styles
├── js/
│   └── script.js            ← All scripts
└── assets/
    ├── logo/
    │   └── logo.png         ← Your logo
    ├── icons/               ← PWA icons (various sizes)
    └── images/              ← All photos and images
```

---

## 3. Deploying to Vercel

Vercel is the recommended hosting platform. It is free for static sites and provides automatic HTTPS, a fast global CDN, and custom domain support.

### Step 1: Create a GitHub Account

1. Go to [github.com](https://github.com) and click **Sign up**
2. Follow the prompts to create a free account
3. Verify your email address

### Step 2: Create a Repository

1. Once logged in, click the **+** icon in the top right and select **New repository**
2. Name it `sl-exterior-solutions`
3. Set it to **Private** (recommended)
4. Click **Create repository**

### Step 3: Upload Your Files

**Option A — Drag and drop (easiest):**
1. On your new repository page, click **uploading an existing file**
2. Drag all your website files and folders into the upload area
3. Click **Commit changes**

**Option B — Using Git (for developers):**
```bash
git init
git add .
git commit -m "Initial website upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sl-exterior-solutions.git
git push -u origin main
```

### Step 4: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and click **Sign Up**
2. Choose **Continue with GitHub** and authorize Vercel
3. Click **New Project**
4. Find `sl-exterior-solutions` in the list and click **Import**
5. Vercel will auto-detect it as a static site — no configuration needed
6. Click **Deploy**
7. Wait about 60 seconds — your site will be live at a URL like `sl-exterior-solutions.vercel.app`

### Step 5: Add Your Custom Domain

1. In your Vercel project, go to **Settings → Domains**
2. Click **Add Domain** and type your domain (e.g., `slexteriorsolutions.com`)
3. Vercel will show you DNS records to add
4. Log in to wherever you bought your domain (GoDaddy, Namecheap, Google Domains, etc.)
5. Find the **DNS settings** for your domain
6. Add the records Vercel shows you (usually an A record and CNAME)
7. Wait 15–60 minutes for DNS to propagate
8. Your site will then be live at your custom domain with free HTTPS

### Step 6: Automatic Updates

After the initial setup, any time you update files in GitHub, Vercel automatically redeploys within about 30 seconds. No manual upload needed.

---

## 4. How to Replace the Logo

Your logo file lives at `/assets/logo/logo.png`.

### To replace it:

1. Prepare your new logo as a PNG file with a transparent background
2. Name it exactly `logo.png`
3. Recommended size: **200×200 pixels minimum**, square or near-square
4. Replace the existing file at `/assets/logo/logo.png` with your new file
5. Redeploy (commit to GitHub and Vercel deploys automatically)

### If your logo has a different filename:

Open each HTML file and find this line:
```html
<img src="/assets/logo/logo.png" alt="SL Exterior Solutions Logo" width="50" height="50">
```
Change `logo.png` to your filename. This line appears in the `<header>` of every page.

### Logo size in the header:

The `width="50" height="50"` values control how large the logo appears in the nav. Increase these numbers if you want a larger logo.

---

## 5. How to Replace Photos

### Where photos go

Store all photos in `/assets/images/`. Organize them in subfolders if you like:
```
/assets/images/gallery/
/assets/images/team/
/assets/images/before-after/
```

### Image format recommendations

| Use | Format | Size |
|-----|--------|------|
| Hero backgrounds | JPG | 1920×1080px, under 300KB |
| Gallery photos | JPG | 1200×900px, under 200KB |
| Team photos | JPG | 600×600px, under 100KB |
| Before/After | JPG | 800×600px, under 150KB |

Use [Squoosh](https://squoosh.app) (free, browser-based) to compress photos before uploading.

### Finding photo placeholders in the HTML

In each HTML file, look for elements like:
```html
<div class="img-placeholder" aria-label="Team photo placeholder">
```
Replace the entire `<div class="img-placeholder">` block with:
```html
<img src="/assets/images/team/your-photo.jpg" alt="Description of the photo" loading="lazy">
```

For background images set in CSS, find the relevant class in `style.css` and update the `background-image` URL.

---

## 6. How to Add Calendly

Calendly lets customers book appointments directly on your website without calling.

### Step 1: Create your Calendly account

1. Go to [calendly.com](https://calendly.com) and click **Sign up free**
2. Create an account using your email (`slexteriorsolutions@gmail.com`)

### Step 2: Set up your event type

1. Click **+ New Event Type**
2. Choose **One-on-One**
3. Name it something like: `Free Quote Walkthrough — 30 Minutes`
4. Set your availability (e.g., Mon–Sat, 8am–6pm)
5. Add a description: "Quick call to discuss your exterior cleaning needs and provide an accurate quote."
6. Click **Next** and complete the setup

### Step 3: Get the embed code

1. Click on your event type
2. Click **Share** (or the share icon)
3. Select **Add to Website**
4. Choose **Inline Embed**
5. Click **Copy Code** — it looks like this:
```html
<!-- Calendly inline widget begin -->
<div class="calendly-inline-widget" data-url="https://calendly.com/YOUR-USERNAME/free-quote" style="min-width:320px;height:700px;"></div>
<script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
<!-- Calendly inline widget end -->
```

### Step 4: Add it to your website

1. Open `/free-quote.html` or `/contact.html` in a text editor
2. Find the comment: `<!-- PASTE CALENDLY EMBED CODE HERE -->`
3. Replace the placeholder `<div>` below that comment with your Calendly embed code
4. Save the file and commit to GitHub

### Step 5: Test it

Visit your free-quote page and confirm the calendar appears and you can book a test appointment.

---

## 7. How to Add Google Forms

Google Forms is a free way to collect quote requests and contact form submissions.

### Step 1: Create your form

1. Go to [forms.google.com](https://forms.google.com) and sign in with your Google account
2. Click **Blank** to create a new form
3. Add these fields:
   - Full Name (Short answer)
   - Phone Number (Short answer)
   - Email Address (Short answer)
   - Property Address (Short answer)
   - Service Needed (Multiple choice or dropdown)
   - Additional Details (Paragraph)

### Step 2: Get the embed link

1. Click the **Send** button (paper plane icon) at the top right
2. Click the **< >** (embed) tab
3. Copy the iframe code — it looks like:
```html
<iframe src="https://docs.google.com/forms/d/e/LONG-ID/viewform?embedded=true" width="640" height="800" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
```

### Step 3: Add it to your website

1. Open `/contact.html` or `/free-quote.html`
2. Find the comment: `<!-- PASTE GOOGLE FORM EMBED CODE HERE -->`
3. Replace the placeholder with your iframe embed code
4. Adjust the `width` to `100%` for a responsive layout:
```html
<iframe src="https://docs.google.com/forms/..." width="100%" height="800" frameborder="0">Loading…</iframe>
```
5. Save and redeploy

### Step 4: Set up email notifications

1. In your Google Form, click the three-dot menu (⋮) at the top right
2. Select **Get email notifications for new responses**
3. Responses will now email you at your Google account address automatically

---

## 8. How to Connect Google Analytics

Google Analytics lets you see how many people visit your site, where they come from, and what they look at.

### Step 1: Create a Google Analytics account

1. Go to [analytics.google.com](https://analytics.google.com)
2. Sign in with your Google account
3. Click **Start measuring**
4. Fill in your account name (e.g., "SL Exterior Solutions")
5. Click **Next** through the property setup
6. Choose **Web** as your platform
7. Enter your website URL: `https://slexteriorsolutions.com`
8. Click **Create stream**

### Step 2: Get your Measurement ID

After creating the stream, you will see a **Measurement ID** that looks like `G-XXXXXXXXXX`. Copy it.

### Step 3: Add it to your website

Open each HTML file and add the following code in the `<head>` section, replacing `G-XXXXXXXXXX` with your actual ID:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Add this to every HTML page, just before the closing `</head>` tag.

### Step 4: Verify it's working

1. Visit your live website
2. In Google Analytics, go to **Reports → Realtime**
3. You should see yourself as an active user within a minute or two

---

## 9. How to Connect Google Search Console

Google Search Console shows you which search terms bring people to your site and helps you get indexed on Google.

### Step 1: Add your property

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Click **Add property**
3. Choose **URL prefix**
4. Enter `https://slexteriorsolutions.com` and click **Continue**

### Step 2: Verify ownership

Google needs to confirm you own the site. The easiest method:

1. Choose **HTML tag** verification
2. Copy the meta tag Google gives you — it looks like:
```html
<meta name="google-site-verification" content="LONG-CODE-HERE">
```
3. Open every HTML file and paste this tag inside the `<head>` section
4. Redeploy your site to GitHub/Vercel
5. Return to Search Console and click **Verify**

### Step 3: Submit your sitemap

1. In Search Console, click **Sitemaps** in the left sidebar
2. Enter `sitemap.xml` in the field
3. Click **Submit**
4. Google will now crawl and index all your pages

### Step 4: Monitor performance

Check Search Console weekly to see:
- Which keywords bring visitors to your site
- Which pages rank on Google
- Any errors or issues Google found

---

## 10. How to Update the Phone Number

If your phone number ever changes, update it in these locations:

### In HTML files

Open each HTML file and use your text editor's Find & Replace function:
- Find: `682-377-3610`
- Replace with your new number in display format (e.g., `817-555-0100`)

Also find and replace the tel: links:
- Find: `tel:6823773610`
- Replace with: `tel:YOUR10DIGITNUMBER` (no dashes or spaces)

And the SMS links:
- Find: `sms:6823773610`
- Replace with: `sms:YOUR10DIGITNUMBER`

### Files to update

Check every `.html` file, particularly:
- `index.html`
- `contact.html`
- `about.html`
- `free-quote.html`
- All pages with the shared footer

### In the CSS/JS

Also search `script.js` and `style.css` for the number in case it appears there.

---

## 11. How to Edit Services

### To change a service name or description

1. Open the relevant HTML file (e.g., `services.html`, `commercial.html`, `residential.html`)
2. Find the service card you want to edit — look for the `<h3>` tag with the service name
3. Edit the text between the tags
4. Save and redeploy

### To add a new service

1. Find an existing service card in the HTML — it typically looks like:
```html
<div class="service-card">
  <div class="service-icon">
    <!-- SVG icon here -->
  </div>
  <h3>Service Name</h3>
  <p>Service description goes here.</p>
  <a href="/free-quote.html" class="btn btn-outline">Get a Quote</a>
</div>
```
2. Copy the entire block from `<div class="service-card">` to `</div>`
3. Paste it after the last service card
4. Edit the name and description
5. To use a different icon, visit [heroicons.com](https://heroicons.com), find a relevant icon, and copy the SVG code

### To remove a service

Delete the entire `<div class="service-card">...</div>` block for that service.

---

## 12. How to Update SEO Text

SEO text appears in Google search results and helps your site rank higher.

### Page title

The title appears in Google results and the browser tab. Find and edit it in the `<head>` section:
```html
<title>Your Page Title Here | SL Exterior Solutions</title>
```

Keep titles under 60 characters. Include your main keyword and location (e.g., "Pressure Washing Fort Worth | SL Exterior Solutions").

### Meta description

The description appears under your title in Google results:
```html
<meta name="description" content="Your description here. Keep it under 160 characters.">
```

Write this like a short ad — tell people what you do and why to click. Include your phone number if space allows.

### H1 heading

Each page should have exactly one `<h1>` tag — the main headline. Make it descriptive and include keywords when natural:
```html
<h1>Professional Pressure Washing in Fort Worth, TX</h1>
```

### Body text

Google reads your page text. Include relevant keywords naturally (e.g., "pressure washing," "soft wash," "DFW," "Fort Worth," "exterior cleaning") throughout your page content.

### Canonical URL

Each page has a canonical tag that tells Google which URL is the "official" version:
```html
<link rel="canonical" href="https://slexteriorsolutions.com/services">
```
Make sure this matches the actual URL of the page.


## 13. Maintenance Tips

### Monthly

- **Check all links** — click through every page and make sure all links and buttons work
- **Review Google Analytics** — check which pages and traffic sources are performing best
- **Check Google Search Console** — look for any crawl errors or security issues
- **Update photos** — add new before/after photos to the gallery
- **Update reviews** — add new 5-star reviews to your reviews page

### Quarterly

- **Update service descriptions** — keep copy fresh and relevant to current offerings
- **Review and update SEO text** — look at what keywords are driving traffic and optimize further
- **Check site speed** — visit [pagespeed.web.dev](https://pagespeed.web.dev) and test your homepage
- **Compress new images** — make sure any new photos are optimized (under 200KB each)
- **Update sitemap** — if you added new pages, make sure they're in `sitemap.xml`

### Annually

- **Review and update Privacy Policy and Terms** — update the "Last updated" date
- **Renew your domain** — check when your domain expires and renew it early
- **Audit all content** — make sure service areas, hours, and contact info are current
- **Review competitor websites** — look at what other DFW pressure washing companies are doing

### Performance tips

- Always compress images before uploading using [Squoosh](https://squoosh.app)
- Keep videos off the website (link to YouTube instead)
- Only add scripts you actually need — too many third-party scripts slow down the site

---

## 14. Support

### Need to make changes but don't know how?

For small text changes (updating a description, changing a price, etc.):
1. Open the HTML file in a text editor (TextEdit on Mac, Notepad on Windows)
2. Use Ctrl+F (or Cmd+F on Mac) to find the text you want to change
3. Edit directly and save
4. Upload the changed file to GitHub

### Common issues

**My changes aren't showing up on the live site:**
- Make sure you saved the file
- Make sure you committed (uploaded) the changed file to GitHub
- Wait 60 seconds for Vercel to redeploy
- Try clearing your browser cache (Ctrl+Shift+R or Cmd+Shift+R)

**A page shows "404 Not Found":**
- Check that the file exists in your GitHub repository
- Check that the filename matches exactly (including capitalization)
- Make sure the link in your HTML matches the filename

**The site looks broken:**
- Usually caused by a typo in `style.css` or `script.js`
- Open your browser's developer tools (F12), click the **Console** tab, and look for error messages

**Images aren't showing:**
- Confirm the image file exists in `/assets/images/`
- Check that the file path in the HTML matches exactly (including capitalization)
- Make sure the image was committed to GitHub

### Getting professional help

If you need significant changes — new pages, custom features, redesign, or SEO campaigns — consider reaching out to:
- A local web developer or freelancer (search Upwork or Fiverr)
- A DFW-based digital marketing agency
- The developer who originally built this site

### Contact

For questions about this website:
- Email: slexteriorsolutions@gmail.com
- Phone: 682-377-3610

---

*Documentation written for SL Exterior Solutions. Last updated: January 2024.*
