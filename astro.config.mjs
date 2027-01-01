import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Guides in members-only.json need a sign-in: mark them with a lock in the menu.
const locked = new Set(JSON.parse(readFileSync('members-only.json', 'utf8')).map((s) => `/${s}/`));
const secured = (items) => items.map((item) => {
  if (item.items) return { ...item, items: secured(item.items) };
  return locked.has(item.link) ? { ...item, badge: { text: '🔒 Secured', variant: 'note' } } : item;
});

export default defineConfig({
  site: 'https://help.lumberlinq.com',
  integrations: [
    starlight({
      title: 'LumberLinq Help',
      logo: {
        src: './src/assets/logo-icon.png',
        alt: 'LumberLinq',
      },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      components: { Footer: './src/components/Footer.astro' },
      lastUpdated: true,
      // Share card for every help page (Slack, WhatsApp, LinkedIn, X): the pages had a large-image
      // card type but no image. Same picture as the main site.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://help.lumberlinq.com/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://help.lumberlinq.com/og-image.png' } },
      ],
      sidebar: secured([
        {
          label: 'Getting Started',
          link: '/getting-started/',
        },
        {
          label: 'Account, Login & Sign Up',
          items: [
            { label: 'User Manual', link: '/account/user-manual/' },
            { label: 'FAQ', link: '/account/faq/' },
          ],
        },
        {
          label: 'Dashboard, Utility, Storage & Support',
          items: [
            { label: 'User Manual', link: '/platform-basics/user-manual/' },
            { label: 'FAQ', link: '/platform-basics/faq/' },
          ],
        },
        {
          label: 'Offline Mode & Mobile App',
          items: [
            { label: 'User Manual', link: '/offline-mobile-app/user-manual/' },
            { label: 'FAQ', link: '/offline-mobile-app/faq/' },
          ],
        },
        {
          label: 'Tally Sheets',
          items: [
            { label: 'User Manual', link: '/tally-sheets/user-manual/' },
            { label: 'FAQ', link: '/tally-sheets/faq/' },
          ],
        },
        {
          label: 'Sharing & Exporting Tally Sheets',
          items: [
            { label: 'User Manual', link: '/tally-share-export/user-manual/' },
            { label: 'FAQ', link: '/tally-share-export/faq/' },
          ],
        },
        {
          label: 'Tallies from Measurers',
          items: [
            { label: 'FAQ', link: '/measurers/faq/' },
          ],
        },
        {
          label: 'Consignments',
          items: [
            { label: 'User Manual', link: '/shipments/user-manual/' },
            { label: 'FAQ', link: '/shipments/faq/' },
          ],
        },
        {
          label: 'Business Partners',
          items: [
            { label: 'User Manual', link: '/business-partners/user-manual/' },
            { label: 'FAQ', link: '/business-partners/faq/' },
            { label: 'Import from TallyPrime', link: '/business-partners/import-from-tallyprime/' },
          ],
        },
        {
          label: 'Plywood Factory',
          items: [
            { label: 'User Manual', link: '/plywood/user-manual/' },
            { label: 'FAQ', link: '/plywood/faq/' },
          ],
        },
        {
          label: 'Pallet Factory',
          items: [
            { label: 'User Manual', link: '/pallets/user-manual/' },
            { label: 'FAQ', link: '/pallets/faq/' },
          ],
        },
        {
          label: 'Price Lists',
          items: [
            { label: 'User Manual', link: '/price-lists/user-manual/' },
            { label: 'FAQ', link: '/price-lists/faq/' },
          ],
        },
        {
          label: 'Business Documents',
          items: [
            { label: 'User Manual', link: '/documents/user-manual/' },
            { label: 'FAQ', link: '/documents/faq/' },
          ],
        },
        {
          label: 'Labels & Barcodes',
          items: [
            { label: 'User Manual', link: '/labels/user-manual/' },
            { label: 'FAQ', link: '/labels/faq/' },
          ],
        },
        {
          label: 'Products & Locations',
          items: [
            { label: 'User Manual', link: '/products/user-manual/' },
            { label: 'FAQ', link: '/products/faq/' },
          ],
        },
        {
          label: 'Inventory',
          items: [
            { label: 'How Stock Moves', link: '/inventory/how-stock-moves/' },
            { label: 'Buy & Sell: Stock In, Stock Out, Consignments', link: '/inventory/buy-sell-stock-in-out-consignment/' },
            { label: 'User Manual', link: '/inventory/user-manual/' },
            { label: 'Stock Statement', link: '/inventory/stock-statement/' },
            { label: 'Off-cuts', link: '/inventory/off-cuts/' },
            { label: 'FAQ', link: '/inventory/faq/' },
          ],
        },
        {
          label: 'Mill Command Center',
          items: [
            { label: 'User Manual', link: '/command-center/user-manual/' },
            { label: 'FAQ', link: '/command-center/faq/' },
          ],
        },
        {
          label: 'Mill Operators & Custom-Made',
          items: [
            { label: 'User Manual', link: '/operators/user-manual/' },
            { label: 'FAQ', link: '/operators/faq/' },
          ],
        },
        {
          label: 'Reports',
          items: [
            { label: 'User Manual', link: '/reports/user-manual/' },
            { label: 'FAQ', link: '/reports/faq/' },
          ],
        },
        {
          label: 'Inviting Team Members',
          items: [
            { label: 'User Manual', link: '/invite-user/user-manual/' },
            { label: 'FAQ', link: '/invite-user/faq/' },
          ],
        },
        {
          label: 'User Management',
          items: [
            { label: 'User Manual', link: '/user-management/user-manual/' },
            { label: 'FAQ', link: '/user-management/faq/' },
          ],
        },
        {
          label: 'RBAC & Access Roles',
          items: [
            { label: 'User Manual', link: '/rbac/user-manual/' },
            { label: 'FAQ', link: '/rbac/faq/' },
          ],
        },
        {
          label: 'Session Security',
          items: [
            { label: 'User Manual', link: '/session-security/user-manual/' },
            { label: 'FAQ', link: '/session-security/faq/' },
          ],
        },
        {
          label: 'Screen Support & Video Calls',
          items: [
            { label: 'User Manual', link: '/support-calls/user-manual/' },
            { label: 'FAQ', link: '/support-calls/faq/' },
          ],
        },
        {
          label: 'Company Settings',
          items: [
            { label: 'User Manual', link: '/company/user-manual/' },
            { label: 'FAQ', link: '/company/faq/' },
          ],
        },
        {
          label: 'Subscriptions & Billing',
          items: [
            { label: 'User Manual', link: '/subscriptions/user-manual/' },
            { label: 'FAQ', link: '/subscriptions/faq/' },
          ],
        },
        {
          label: 'Measurer Account',
          items: [
            { label: 'User Manual', link: '/measurer/user-manual/' },
            { label: 'FAQ', link: '/measurer/faq/' },
          ],
        },
        {
          label: 'Affiliate Program',
          items: [
            { label: 'User Manual', link: '/affiliate-program/user-manual/' },
            { label: 'FAQ', link: '/affiliate-program/faq/' },
          ],
        },
        {
          label: 'LumberLinq',
          items: [
            { label: 'Home page', link: 'https://lumberlinq.com/' },
            { label: 'Pricing', link: 'https://lumberlinq.com/pricing/' },
          ],
        },
      ]),
    }),
  ],
});
