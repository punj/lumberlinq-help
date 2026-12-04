---
title: Import from TallyPrime
description: Bring your parties, stock items and godowns from TallyPrime into LumberLinq with a few clicks, checked before anything is saved.
---

*Also searched as: Tally import, TallyPrime, Tally ERP 9, import ledgers, import parties from Tally, import stock items, import godowns, sundry debtors, sundry creditors, GSTIN import, HSN import, bring data from accounting software.*

If your accounts are in **TallyPrime** (or Tally.ERP 9), you do not have to type your buyers, sellers, products and locations again. Export them from Tally, upload the file here, check what we found, and import.

> **Who sees it.** The **Import from TallyPrime** choice appears only when your company's country is **India**. It is on **Business Partners**, **Products** and **Locations**, in the small arrow next to the **Import** button. It works on a **computer or tablet**. On a phone you will be asked to open LumberLinq on a bigger screen, because the file comes from a computer and every row needs checking on a wide screen.

## What gets imported

| From TallyPrime | Into LumberLinq |
|---|---|
| Ledgers under **Sundry Debtors** | Business Partners as **Buyers** |
| Ledgers under **Sundry Creditors** | Business Partners as **Sellers** |
| Stock items | Products (you choose round or square and the HS code) |
| Godowns | Locations (type **Warehouse**) |

Other ledgers (banks, taxes, sales, expenses) are **left out** and counted, so nothing odd lands in your partner list.

## Best order

1. **Locations** (godowns)
2. **Products** (stock items)
3. **Business Partners** (parties)

Each one is a separate file from TallyPrime. The window has a tab for each and tells you what to do next.

## Step 1. Export from TallyPrime

1. In TallyPrime press **Alt+E** (Export), then choose **Masters**.
2. Press **C** (Configure). Set **Type of Master** to **Accounting Masters** (for parties) or **Inventory Masters** (for stock items and godowns), and the file format to **XML (Data Interchange)**. (The Excel and CSV choices in TallyPrime do not hold the full party details, so use XML.)
3. Press **E** (Export). TallyPrime saves the file in its export folder.

TallyPrime's own page about exporting: [Export data in TallyPrime](https://help.tallysolutions.com/export-data-in-tally/). A simple Excel or CSV with columns such as *Name, Group Name, Address, GSTIN* also works. A TallyPrime XML file can be up to 40 MB; Excel and CSV files up to 10 MB.

## Step 2. Upload and check

1. Open **Business Partners** (or Products, or Locations), click the small **arrow** next to **Import**, and choose **Import from TallyPrime**.
2. Pick the tab, then **Choose file**.
3. You see one row per record with a status: **Ready**, **Check** or **Error**. Click a count at the top to see only those rows.

What we check for you:

- **GSTIN:** 15 characters, a valid state code, and the check letter. A GSTIN that does not match the state you chose gets a warning.
- **PIN code:** 6 digits. **State and city** are matched to our list, including old names (Orissa, Bangalore, Gurgaon, Bombay and so on).
- **E-mail, phone and website:** a 10-digit number gets +91, a website gets https://.
- **Bank details:** bank name, account number (9 to 18 digits) and IFSC (for example ICIC0000718). Several banks per party are kept.
- **Products:** name length. The HS code is optional: a blank one, or one that is not 4 to 8 digits, shows a warning and the item is imported without it.

Things we fill in and mark with a small **auto** tag, which you can always change:

- **Sawn timber, plank, board** become **Square**; **log, round, girth** become **Round**. If we are not sure we leave it empty and ask.
- The **start of the HS code** from the shape (4403 for logs, 4407 for sawn timber). Add the remaining digits if you know them.
- The **state** from the GSTIN or from a city in the address; the **city** from the address text.

### Your file stays on your computer

On the first screen of each import, a box says it again: the file is read in your browser and is never uploaded to our server. Only the rows you choose to import are saved. The box also lists the few fields we read (for parties: name, group, address, state, country, pincode, GSTIN, registration type, e-mail, phones, contact person, website and bank details). Balances, credit limits, prices and tax settings are not read.

### Round or Square for many products

On the **Products** check list the shape is a **Round | Square** switch on each row. Names with log, round, billet or girth are set to Round, and names with sawn, plank, batten or square to Square. For the rest:

1. Tick the **Pick** box of the rows that should be Round, then press **Set Round** in the bar at the bottom.
2. Tick the Pick box of the rows that should be Square, then press **Set Square**. The picks clear after each pass.
3. Quick way: press the **Not sure** chip, then **Pick all shown**, and set them in one click.
4. Press the **?** next to the chips for these steps. Pressing Round or Square on a row again clears it.

### A party with no address

An address is recommended, not required. A party with no address shows a warning (the row says **Check**), and you can still import it.

### One address per party

TallyPrime can hold several addresses for a party. LumberLinq holds **one**. Choose which one to use (the main address is chosen first). The other addresses are saved in the party's **Notes** so nothing is lost; you can switch that off for a row.

### Fill many rows at once

- **Show all fields** shows every optional column. **Show key fields only** goes back.
- **Fill selected rows**: choose a field, a value, and press **Apply**. By default it only fills empty cells. **Undo** takes the last fill back.
- **Edit as form, row by row** opens all the fields of one row (including banks) with **Save and next**.

Filling the optional fields here means you do not have to open each record again later.

## Step 3. Import

Press **Import**. If some rows still carry a small **auto** tag you have not looked at, we ask once: accept them and import, or review first. You then see what was added, what was skipped (a partner with the same name or GSTIN already exists, or your plan limit was reached) and what was not imported and why. **Download report** saves this as a file. **Fix the rows not imported** takes you back to correct them.

## Good to know

- Nothing is saved until you press **Import**.
- Importing the same file twice is safe: records that already exist are skipped.
- Bank account numbers are stored encrypted, as everywhere in LumberLinq.
- Tally's unit and GST rate on a stock item are shown only for your check; LumberLinq does not store them on a product.
- Up to 2,000 rows per file. For more, split the file.
