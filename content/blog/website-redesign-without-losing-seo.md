---
title: "Website Redesign Without Losing SEO: A Checklist for D2C Brands"
seoTitle: "Website Redesign Without Losing SEO: Checklist"
description: "Planning a new website or moving from Wix, Framer or WordPress to Shopify or Next.js? Follow this checklist to keep your Google rankings and traffic."
date: "2026-12-02"
author: "Dibiz Studio Team"
cover: "/blog/website-redesign-without-losing-seo-cover2.jpg"
coverAlt: "Website redesign checklist showing an old URL redirected to a new page"
category: "Website & App Development"
tags: ["website redesign", "seo migration", "301 redirects", "shopify", "next.js", "d2c india"]
faqs:
  - q: "Will a new website hurt my Google rankings?"
    a: "It can for a few weeks, even when everything is done right, while Google recrawls the site. Big or lasting drops usually come from avoidable mistakes: old URLs returning 404 errors, missing redirects, lost page titles, or pages blocked from Google by accident."
  - q: "What is a 301 redirect and why does it matter?"
    a: "A 301 redirect permanently sends visitors and Google from an old URL to a new one. It tells Google the page has moved, so the trust and links the old page earned pass to the new page instead of being lost."
  - q: "How long does Google take to index a new website?"
    a: "Important pages are often picked up within days once the sitemap is submitted in Google Search Console and indexing is requested. A full site can take a few weeks. Internal links, a clean sitemap and fast pages all help."
  - q: "Should I keep the same URLs when I redesign?"
    a: "Keep them where you can, especially for pages that already rank or get traffic. When a URL has to change, add a 301 redirect from the old address to the closest matching new page."
  - q: "Do I need Google Search Console?"
    a: "Yes. It is free and it is the only place Google tells you which pages it has indexed, which ones have errors and which searches bring people to your site. Set it up before launch, not after."
---

A new website is exciting. Faster pages, a better design, a store that finally looks like your brand. But many brands launch a beautiful new site and then watch their Google traffic fall, sometimes for months.

It almost never happens because the new site is worse. It happens because **Google loses track of the old pages** during the move. Old links break, page titles disappear and the new pages are not found quickly.

This checklist is what we follow when we rebuild D2C websites, whether the move is from Wix, Framer or WordPress to Shopify, or from a Shopify theme to a custom Next.js site.

> **The short version:** list every old URL, redirect each one to its new home with a 301, keep your titles and descriptions, and tell Google about the new site the day it goes live.


> **Also worth knowing:** shoppers now ask ChatGPT and Google AI Mode what to buy. Here is [how to get your D2C brand recommended by AI](/blog/get-d2c-brand-recommended-by-chatgpt).

## Before you start: save what you already have

### 1. Export every URL Google knows about

Open Google Search Console, go to **Pages** and export the list of indexed pages. Add URLs from your old sitemap and from your analytics (pages that got visits in the last 12 months). This list is your migration map. If a page is not on it, you will forget to redirect it.

Quick check: search `site:yourdomain.com` on Google to see what is indexed right now.

### 2. Note which pages bring traffic and sales

In Search Console's **Performance** report, sort pages by clicks. These are the pages you must protect most. Keep their topic, main keyword and content on the new site.

### 3. Save titles, descriptions and headings

For every important page, copy the page title, meta description and main heading. They are a big part of why the page ranks. Carry them over, then improve them, rather than starting from zero.

## While building the new site

### 4. Keep URLs the same where possible

The safest redirect is the one you do not need. If `/products/linen-shirt` works today, keep it. Change URLs only when there is a real reason.

### 5. One page per topic

Do not build two pages for the same service or product (for example `/services/website-development` and `/web-development`). They compete with each other in Google, and neither ranks as well as one strong page would. Pick one and redirect the other to it.

### 6. Make sure Google can read the content

Pages should load their text without waiting for heavy scripts, have one clear H1, and use descriptive alt text on images. Shopify and Next.js both do this well when built properly. Check that the staging site is blocked from Google, and that **the live site is not**.

### 7. Plan structured data

Add schema for your organisation, products, FAQs and breadcrumbs. It helps Google understand the page and can earn richer search results.

## Launch day

### 8. Add 301 redirects for every changed URL

Use your migration map from step 1. Each old URL should send people to the closest matching new page with a **301 (permanent)** redirect, not to the home page for everything. On Shopify this is in **Online Store > Navigation > URL Redirects**. On Next.js it lives in the project's redirects setting.

Then test them: open a handful of old URLs and make sure each lands on the right page, in one step, with no loops.

### 9. Submit the new sitemap

In Search Console, open **Sitemaps** and submit `yourdomain.com/sitemap.xml`. Then use **URL Inspection** on your 5 to 10 most important pages and click **Request indexing**.

### 10. Check robots.txt and noindex tags

One wrong line in `robots.txt` or a leftover `noindex` from staging can hide the whole site from Google. Open `yourdomain.com/robots.txt` and view the source of a few pages to confirm.

## The first month after launch

### 11. Watch for 404 errors

Check Search Console's **Pages** report every week. Any old URL showing "Not found (404)" needs a redirect. Fixing these early recovers most lost traffic.

### 12. Compare traffic and rankings

Compare clicks and impressions with the weeks before launch. A small dip for two to four weeks is normal. A steep or growing drop means something was missed: usually redirects, titles or indexing.

### 13. Keep publishing

A new site is a good moment to add fresh, useful content: guides, case studies and FAQs your customers actually search for. It gives Google more reasons to crawl and rank the new site.

## Quick checklist

| Step | Done? |
| --- | --- |
| Export all indexed and visited URLs | ☐ |
| Note top pages by clicks and sales | ☐ |
| Copy titles, descriptions and headings | ☐ |
| Keep URLs the same where possible | ☐ |
| One page per topic, no duplicates | ☐ |
| Alt text, one H1, structured data | ☐ |
| 301 redirects for every changed URL | ☐ |
| Submit sitemap and request indexing | ☐ |
| Check robots.txt and noindex | ☐ |
| Fix 404s weekly for the first month | ☐ |

## Need help with a redesign?

We build Shopify stores and custom Next.js websites for D2C brands, and we plan the SEO move as part of the build so your rankings come with you. See sites we have built on our [web development page](/web-development), or read [Shopify vs custom website for D2C brands](/blog/shopify-vs-custom-website-for-d2c-brands) if you are still choosing a platform. Working with a team outside India? See [website development for global brands](/global).
