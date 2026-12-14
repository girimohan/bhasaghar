# Search indexing setup

The public site is served at **https://www.bhasaghar.com**. Do not submit the redirecting non-www host or Vercel preview URLs.

## Production checks

- https://www.bhasaghar.com/robots.txt should allow public pages, disallow API routes, and advertise the sitemap.
- https://www.bhasaghar.com/sitemap.xml should contain the 18 canonical, publicly accessible URLs. No sign-in, signup, private dashboard, password or API URLs.
- Check the home page, live classes and each free activity for distinct titles, meta descriptions and absolute canonical URLs.
- Confirm account and private portal responses include `X-Robots-Tag: noindex, nofollow`. This is not a security control; retain all authentication and authorization rules.
- The alphabet demo consolidates to the public alphabet page via a canonical tag rather than placing a duplicate in the sitemap.

## Google Search Console

1. Visit https://search.google.com/search-console/. Add the Domain property `bhasaghar.com` if it is not already verified. For a Domain property, Google asks for a TXT verification record; add that exact supplied value under Spaceship Advanced DNS, preserving all existing DNS records. Alternatively use the exact URL-prefix property `https://www.bhasaghar.com/` with an eligible verification method.
2. In Sitemaps, submit `https://www.bhasaghar.com/sitemap.xml` (enter `sitemap.xml` if the URL-prefix is prefilled).
3. Use URL Inspection to test and request indexing for the homepage, `/classes`, `/learn`, and the alphabet, typing and Nepal quiz pages.
4. Check Pages and Sitemaps reports after Google has had time to crawl. A successful sitemap submission or indexing request does not guarantee inclusion or ranking.

Official references: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap and https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl.
