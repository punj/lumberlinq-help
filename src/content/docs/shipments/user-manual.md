---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: Consignments — User Manual
description: Step-by-step guide for creating, editing, and managing consignments in LumberLinq.
---

*Also searched as: shipment, shipments, export order, BL, bill of lading, packing list, container, sea port, vessel, ETA, ETD, financials tab, lock shipment.*

## Purpose

The Consignments module helps timber and logistics teams manage export, import, domestic sale, domestic purchase, and trading consignments in one place. It brings together consignment details, parties, Stock Units, documents, invoice values, payment tracking, export reports, share links, and audit/status information.

> **Plan note.** Consignments are part of the **Tree** and **Forest** plans. On Seedling and Sapling the Consignments menu, its reports and shared consignment links are not available. Your data is never deleted: when a plan that includes Consignments is active again, everything is back.

## Open the Consignments List

Go to **Consignments > List Consignments**.

The list shows:

- BL number or bill number
- Type
- Date
- **From** and **To** (the shipper and the consignee; for a domestic sale the seller and the buyer) — see below
- Status stepper
- Stock Unit count
- File chips: the Consignment's own documents and the photos and files of its Stock Units (see below)
- Route summary
- Row actions for view, share, download/export, edit, payments, and delete

![Consignment list page](/screenshots/shipments/shipments-01-list-page.png)

### File chips on each row

Under the BL number every row shows two small file chips:

- **Document chip** (for example **3**): the files attached to the Consignment itself. Tap it to see a checklist of the six document types — BL, Invoice, Certificate of Origin, Phytosanitary, E-Waybill and Other. A green tick with a count means that type has files; a grey cross with "missing" means nothing is attached yet. The card shows document types only, never file names.
- **Box chip** (for example **7 photos, 2 files**): all the Stock Units of this Consignment added together, with photos and other files counted separately. Tap it to see the same two totals and one line for every Stock Unit; tap a Stock Unit line to see its files by category (Front, Stack, Back, BL, Document, Other).

On a phone the card opens from the bottom of the screen. Tapping a chip never opens the Consignment itself.

### From and To

Each row shows who the goods come from (**From**) and who they go to (**To**), with a round initials badge and the name. A small **You** tag marks your own company. If a party has not been chosen yet, a dashed **+ From** or **+ To** pill shows instead — grey on a Draft, amber on a consignment that is already past Draft. Tap the pill to open the consignment and fill it in. A Draft with a missing party also shows "Add From and To to continue".

### The tile and the status steps

- The tile in front of the number shows the direction: a **down arrow** for an import, an **up arrow** for an export (other trade types have their own icon). A **red padlock** means the inventory has been received and the status is locked.
- While a consignment is **on the way** (status **Gate Out** or **In Transit**) its tile pulses softly, and for imports and exports the arrow slides in its direction. Draft, Arrived and Delivered tiles stay still.
- The four steps follow the real status: **Draft**, **Confirmed** (including Planned, Stuffing and Stuffed), **On the way** (Gate Out, In Transit) and **Arrived** (Arrived, Unstuffing, Delivered, Closed). The current step pulses. Hover a step to see its name.

### On a phone

Each consignment is a card: the tile, the number with its Stock Unit count, the transport mode, route and date under it (for example *Sea · Tema → Mundra · 20 Jul 26*), and the invoice amount on the right. Below it come the From → To bar and the status row with the file chips. The bar on the card's left edge shows the status — grey for Draft, blue while on the way, green once arrived.

Under the search box, quick chips filter by status: **All**, **Draft**, **In transit** (this includes Gate Out), **Arrived** and **Delivered**. Tap a card to open **View**, **Edit** and **Share** (if you have those rights) and **⋯** for everything else (payments, download, delete); tap again to close. Tapping the BL number opens the consignment at once.

## Search and Filter Consignments

Use the global search box to find consignments by BL number, partner, buyer order number, exporter reference, or related consignment text.

The list also includes column filters for BL number, shipper, consignee, and status. Use these when the global search returns too many results.

**Smart search (where it is switched on for your account).** Type in the search box on the Consignments list in everyday words, in any order: `not paid`, `ganesh teak arrived`, `from ganesh`, `over 20 cbm`, `last month`, `march`, or a code in full or short (`GT-5521`, `gt 5521`, `MJ 41`). Each thing it understood shows as a chip you can remove, a spelling it corrected has an orange ring, and a row found by a linked code shows **Found by**. If nothing matches it says which chip to remove, or you can ask Linc. The small **BL**, **From** and **To** boxes under the column headings and the status filter work together with it. BL, container and seal numbers are searched only by people who may see them. If you see no chips, smart search is not switched on for you and the box searches as before.

![Search and filter](/screenshots/shipments/shipments-02-search-filter.png)

![Column filter](/screenshots/shipments/shipments-03-column-filter.png)

## Create a Consignment

Select **New** from the Consignments list.

The form has a **summary at the top** (type and mode, the Bill of Lading / Bill number, the **Status** button, the Seller → Buyer names, a progress strip, Stock Units, Invoice and Outstanding, and a "x/y ready" ring that lists what is still missing) and **five tabs**:

- **Deal**: type, mode and date; the references (Bill of Lading / Bill No, BL type, commercial invoice, packing list, exporter reference, buyer order); the parties (Shipper / Seller, Consignee / Buyer, Notify Party); for a domestic deal the buyer's tax number and delivery contact; and the notes (approved by, remarks)
- **Route & Timing**: estimated departure and arrival (the same day is fine), final destination, countries, Incoterms, and the port & carrier, road or rail details for the mode you chose
- **Stock Units**: search and add Stock Units; the **?** explains which units are listed; a bar shows the totals
- **Documents**: a checklist of the documents on file, the document numbers (certificate of origin, fumigation, insurance, E-way bill) and the upload cards
- **Money**: invoice amount, currency, insurance, freight terms, an "invoice per CBM" hint, payment terms, the paid / received bar, the payment summary and the payment history

The status list fits the kind of consignment (for example a domestic sale has no Stuffing or Arrived), and a status never changes your stock. Full details: [Buying and Selling Timber](/inventory/buy-sell-stock-in-out-consignment/).

![Create consignment — details tab](/screenshots/shipments/shipments-07-create-details-tab.png)

## Required Field Validation

A red **\*** shows only while a field is required, and a tab with fields to fix shows a red number. You can save a **Draft** with little: type, mode, date, seller and buyer (one of the parties must be your own company). More is needed as the status moves on: estimated departure and arrival from the first status after Draft (the same day is fine); the route details for the mode, the Bill of Lading number for sea, Incoterms (export / import) and, for a domestic sale, the buyer's tax number and delivery contact once the goods leave; and **payment terms as soon as an invoice amount is entered**.

![Required field validation](/screenshots/shipments/shipments-08-validation-required-fields.png)

## Edit Consignment Details

Open a consignment from the BL number link or the pencil icon.

Use the edit screen to update:

- Core consignment and route information
- Shipper, consignee, and notify party
- Linked Stock Units
- Document numbers and attachments
- Invoice and payment information
- Consignment status (the **Status** button at the top of the form) and remarks
- The **Activity** button shows who made the consignment, when it last changed and the status history

![Edit — details tab](/screenshots/shipments/shipments-09-edit-details-tab.png)

![Edit — consignment tab](/screenshots/shipments/shipments-10-consignment-tab.png)

![Party consignment details](/screenshots/shipments/shipments-20-party-consignment-details.png)

![Dispatch & notes tab](/screenshots/shipments/shipments-15-local-goods-audit-tab.png)

## Stock Units

The Stock Units tab lets users search available units and link them to a consignment.

Only eligible, unassigned units are listed: units not already in another consignment, whose Direction fits the deal (Stock Out units on a sale, Stock In units on a purchase, both on Trading). A Stock Unit does not have to be received or confirmed first — you can link it before or after, and linking never changes stock. See [Buying and Selling Timber](/inventory/buy-sell-stock-in-out-consignment/).

![Stock Units tab](/screenshots/shipments/shipments-11-transport-units-tab.png)

![Stock Units linked](/screenshots/shipments/shipments-21-transport-units-linked.png)

![Consignment view with Stock Units](/screenshots/shipments/shipments-25-shipment-view-with-transport-units.png)

![Second Stock Unit](/screenshots/shipments/shipments-26-shipment-view-second-transport-unit.png)

**Viewing the Stock Units of a Consignment.** On the consignment view page each Stock Unit has its own tab. Inside it you see the same layout as a shared Stock Unit: a strip with the Transport ID or product and small chips, the tabs (Tallysheet, Photos, Summary), and a **Stock Unit details** button that opens the read-only details in a side panel (a sheet on a phone).

## Documents

Use the Documents tab to maintain consignment document numbers and upload files. Supported document areas include BL, packing list, commercial invoice, certificate-related documents, and other attachments.

![Documents tab](/screenshots/shipments/shipments-12-documents-tab.png)

### Paper details (type, issued by, valid until)

For papers kept under **Other Documents** (for example a fumigation or legality certificate), tap the **calendar button** on the file row to add **Type of paper** (pick one such as FSC, PEFC, CITES or Legality certificate, or type your own; the list grows with what your company types), **Issued by** and **Valid until**. All three are optional and never stop you saving. The file row then shows the type and the valid-until date, and a red **Expired** once the date has passed.

On the dashboard, **Needs your attention** shows a line when a paper has expired, or will expire within 30 days. Tap it to open that consignment. This needs Consignments in your plan.

## Financials and Payments

The Financials & Payments tab tracks invoice value, currency, insurance, freight terms, payment terms, due date, payment status, and payment history.

Payment terms are saved together with everything else when you press **Update** (there is no separate Save Terms button) and are required once an invoice amount is entered. Use **Record Payment** to add a received or paid amount with date, mode, reference number, amount, currency, and notes.

![Financials & payments tab](/screenshots/shipments/shipments-13-financials-payments-tab.png)

![Record payment form](/screenshots/shipments/shipments-14-record-payment-form.png)

![Payments summary](/screenshots/shipments/shipments-22-payments-summary-detailed.png)

![Payments record form](/screenshots/shipments/shipments-23-payments-record-form-detailed.png)

## Export Consignment Reports

Use **Reports → Export** on the consignment edit screen (header) or the download action from the list. The **Reports** menu also holds **Full Report** (PDF), **Full Trace** and **Stock Statement** (when Inventory is on and you may open those pages). The export dialog supports access-level options, report format choices, watermark, company logo, photo inclusion, UOM row, and chart/stat options where available.

Under **More options** you can also choose the **Look**: **Colour**, or **Print-friendly** (black and white, easy to read on any printer). The numbers are the same; only the colours change. Excel starts on Colour and PDF on Print-friendly, and each remembers your last choice. The **Summary of each transport** switch (on by default) adds a Summary sheet (Excel) or Summary page (PDF) for each Stock Unit, laid out like its Summary tab. The cover starts with the **BL / Bill number**, and Stock Units are named by their **Transport ID** everywhere in the file. A watermark runs across every PDF page in a light diagonal line. Files that cannot go inside the Excel or PDF come in a ZIP next to it, and a switch lets you leave them out. Every Excel sheet prints one A4 page wide.

![Export dialog](/screenshots/shipments/shipments-16-export-dialog.png)

![Export with Stock Units](/screenshots/shipments/shipments-24-export-with-transport-units.png)

**From the Consignments list:** open the row menu and choose **Download** (one menu item; you need the Export right). The window shows how many Stock Units the consignment has and today's date, then:

- **Who will see this file?** — **My team only** (everything can be included), **LumberLinq users only** (private details and financials are left out) or **Anyone** (only the basic details). It starts on the choice you used last (My team only the first time). **What's included?** shows exactly what each choice contains. Press **Download**: most people stop here.
- **More options** (closed until you open it):
  - **File type** — **Excel** (a cover, one sheet per Stock Unit and a summary), **PDF** (a cover page and every Stock Unit in one PDF) or **Bundle (.zip)** (one Excel for the whole consignment, with a sheet per Stock Unit, plus a photos folder per Stock Unit and the consignment documents you may see). It remembers your last file type.
  - **What kind of report?** (PDF and Bundle only) — **Table only**, **Report with photos** or **Official document** (the report plus your logo, a document number and sign-off lines).
  - **What goes on the cover sheet** (Excel only) — Consignment details, Route & transport, Parties, Document numbers, Financials (only with finance access; below My team only it is your own choice and a warning shows) and Audit (who created and approved it; My team only files only).
  - **Other settings** — Photos; Company logo and Unit row (UOM) for a PDF or a Bundle; for Excel also Charts & stats, Show hidden fields as ●●●●● and a Watermark. At the lower levels the Gross figures show as ●●●●● and the Reconciliation sheets are left out. Switch on **Include gross figures**, **Include net measurements** or **Include net volume** (below My team only; they work in Excel, PDF and Bundle) or **Include Reconciliation** (Excel) to include them. Gross and Reconciliation start off; in Excel the net measurements and net volume start on (as before), in PDF and Bundle they start off. A warning shows when an extra is on. PDF tables shrink their text so every column fits the A4 width.

## Share Consignment Links

Use **Share** on the Edit Consignment page (header, needs the share right), or the share entry in the **⋮** menu of a list row, to create public, protected, or private consignment links, or links for **Outside people**. The share dialog lets users control duration, access limits, download permission, and document visibility. **View shared links** opens the links as cards with tabs (All, LumberLinq users, Outside people), search, an **Opened** tag, and the Download and Active switches.

**Outside people** makes links for people without a LumberLinq account: a **Code** sent to their email or WhatsApp, a **Shared password**, or **Personal links** (one per person, opened with the password or with a code sent to that person). They see what your Protected settings allow. Full steps: see *Sharing & Exporting Tally Sheets*, section "Sharing with People Who Have No LumberLinq Account".

**Show details in link preview** controls the card WhatsApp and other chat apps show when the link is pasted: on a public link it shows the consignment's real details (only what your field-access settings allow); turn it off for a plain card. Protected and Private links always show a locked card with only the Stock Unit count.

![Share menu](/screenshots/shipments/shipments-04-share-menu.png)

**Which files a link shows.** Every uploaded file (BL, invoice, certificates and so on) has its own setting: **Anyone with the link**, **LumberLinq users only**, or **My team only**. A Public link shows only the files marked "Anyone with the link"; a Protected link also shows "LumberLinq users only"; a Private link (your own team) shows all. A file marked "My team only" is never shown to outsiders. In the share dialog you can also hide a whole document type or show only its file name. The download icon appears only when the link's Download permission is on (it is off by default). A document box (for example BL File) appears on the shared page whenever a file of that type is shown, even on a stock-out consignment. With Download permission on, the shared consignment page shows an **Export** button (a PDF of the details and Stock Unit list) and a **Download pack** button (one ZIP with the summary PDF, Excel workbook, documents and photos that the link may show). A Stock Unit opened from a shared consignment offers a PDF export (when Download permission is on).

## Choosing What a Consignment Link Shows (Consignment Field Access)

The Documents group also has Certificate of Origin No., Fumigation Certificate No., Insurance Details and E-way Bill No. They start hidden for outsiders; switch them on only if the link holder should see them.

Company admins decide, field by field, what Public and Protected consignment links show. Open **Main Menu → Consignments → Consignment Field Access** (admins only).

- Each field has **Hidden** or **View** for **Anyone with the link** and for **LumberLinq users only**. "My team only" always sees everything and cannot be changed.
- The groups (Core Consignment, Route & Vessel, Location & Logistics, Parties, Documents, Financials, Audit) each have a master switch. Switching a group off hides every field of that group for that kind of link, whatever the single field switches say. Switching Documents off also hides the files. The Stock Units group switch does not hide the Stock Units tab.
- **Preview as visitor** shows what each kind of visitor will see, with hidden fields crossed out. It changes nothing.
- **Presets** — **Public (minimal)**, **Buyer** or **Agent**: you see what will be shown and hidden before saving, with a red warning when fields become visible to anyone with the link. Presets never switch on money, tax or audit fields.
- **History** — the last 200 changes: who, when, and what changed.
- Switching one field to View for **Anyone with the link** asks you to confirm first.

## Lock a Consignment

Use the **Lock** action on the edit screen when a consignment should no longer be changed. Locked consignments show a lock badge and prevent normal editing.

![Lock confirmation dialog](/screenshots/shipments/shipments-17-lock-confirmation-dialog.png)

## Read-Only View

The view action opens a read-only consignment view for reviewing consignment details without editing.

![Read-only view](/screenshots/shipments/shipments-18-read-only-view.png)

## Inventory and Reconciliation

Consignment assignment is connected to inventory. A Stock Unit can be linked to a consignment before or after it is received (Stock In) or confirmed (Stock Out); linking and the consignment status never change stock — only Receive into Inventory (up) and Confirm Stock-Out (down) do. Inventory screens help teams review available stock, movement history, adjustments, processing runs, reconciliation, and inventory reports.

![Inventory overview](/screenshots/shipments/shipments-27-inventory-overview.png)

![Inventory in/out ledger](/screenshots/shipments/shipments-28-inventory-in-out-ledger.png)

![Inventory adjustment dialog](/screenshots/shipments/shipments-29-inventory-adjustment-dialog.png)

![Processing runs](/screenshots/shipments/shipments-30-inventory-processing-runs.png)

![Processing run wizard](/screenshots/shipments/shipments-31-processing-run-wizard.png)

![Reconciliation report](/screenshots/shipments/shipments-32-reconciliation-report.png)

![Inventory report](/screenshots/shipments/shipments-33-inventory-report.png)

## Mobile View

The Consignments list is responsive and can be used on smaller screens for search, review, and follow-up actions.

![Mobile list view](/screenshots/shipments/shipments-19-mobile-list-view.png)
