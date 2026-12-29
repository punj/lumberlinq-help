# Sign-in-only help pages

The list is `members-only.json`. After changing it, or the pictures on those pages, run `node scripts/members-only.mjs` and repeat step 2.

## Going live (in this order)
1. Deploy the server (tms-sb) first. It adds `/api/v1/help/access`. Without it, the closed pages show the sign-in screen to everyone.
2. On the server, after this branch is in `main` and the help site has rebuilt:

       sudo cp /home/punj/projects/lumberlinq-help/nginx/members-only.conf /etc/nginx/snippets/members-only.conf
       sudo nano /etc/nginx/sites-available/help.lumberlinq.com
       # add this line ABOVE the "location ~* \.(js|css|png..." line:
       #     include /etc/nginx/snippets/members-only.conf;
       sudo nginx -t && sudo systemctl reload nginx

3. Cloudflare: purge the cache for help.lumberlinq.com (old copies of the pictures are kept up to a year).
4. Test signed out and signed in: a closed page, one of its pictures, and the help search.

## Undo
Remove the `include` line, then `sudo nginx -t && sudo systemctl reload nginx`.
