# Reserved Route website

Next.js static site. `npm install`, `npm run dev`, or `npm run build` (output in `out/`).
Copy `.env.example` to `.env.local` and fill in values. Text and prices are in `lib/site.js`.
Links are plain `<a>` on purpose: `public/motion.js` sets up on each full page load.

## Before launch
- Register the domain and company, then set the env values (email, address, Y-tunnus, HubSpot, booking, GTM).
- Create the HubSpot form with the fields named in `.env.example` and test one submission.
  The form posts to HubSpot's EU region (`api-eu1`); change it in `components/AuditForm.jsx` if the account is elsewhere.
- Have privacy, cookie and terms pages reviewed by a Finnish lawyer.
- Add Finnish versions of the key pages, sitemap.xml and a social preview image.
