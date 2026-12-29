---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: How Stock Moves — Stock Unit, Lot, Mill Job
description: The three words LumberLinq uses for stock, how wood moves from purchase to sale, which stock is used first, and what happens when you save and confirm a Stock Out.
---

*Also searched as: 2nd cut, 3rd cut, cut label, trail, code prefix, SU, LOT, PR, OC, journey, hierarchy, batch, lot, mill job, processing run, mill run, process, transport unit, TU, stock unit, fifo, oldest first, hold, held, free stock, sold, stock out, stock in, where did it come from, trace to purchase, glossary, terms.*

## Three Words for Stock

| Word | Code | What it is | Older name |
|---|---|---|---|
| **Stock Unit** | `SU-000092` | One load — a container, truck or wagon — with its tally rows (every piece measured). **Stock In** = a load you bought. **Stock Out** = a load you sold. It is the paper record: BL, consignment, supplier or buyer, rows. | Transport Unit, TU |
| **Lot** | `LOT-2026-0031` | A pile of the same wood in your stock: one product, one site, one origin and quality. It holds today's figures — how much is there (net m³, pieces, per size), what is held and what is free. | Batch |
| **Mill Job** | `PR-2026-0022` | Wood sent from a Lot to the mill (sawing, re-saw, custom order). It records what went in, what came out and the waste. What it makes goes into a new Lot. | Process, Processing Run, Mill Run |

## The Flow

```
Stock In (SU)  →  Lot  →  Mill Job (PR)  →  New Lot  →  Stock Out (SU)
 bought           in stock   cut / made       ready stock     sold
```

- A Stock In is **received into** a Lot. A Mill Job **makes** a new Lot. Stock Outs and Mill Jobs always **take from** a Lot.
- A Lot can also be sold straight away (Stock In → Lot → Stock Out) — the Mill Job step is only there when wood is milled.
- A new Lot can go to another Mill Job (re-saw) before it is sold. The next Lot then carries a cut label (see **Cut Label** below).
- One Lot can hold several Stock Ins (for example 3 containers of the same teak).

## Spot the Code

Every code starts with letters that tell you what it is.

| Starts with | It is | Looks like | Good to know |
|---|---|---|---|
| `SU-` | Stock Unit (one load) | `SU-000092` | `SU-` and 6 digits, one number per load, never repeated. Where you typed a Transport ID, the app shows that name first and keeps `SU-` as the back-up. |
| `LOT-` | Lot (a pile of the same wood) | `LOT-2026-0031` | `LOT-`, the year and 4 digits; the number starts again each year. |
| `PR-` | Mill Job | `PR-2026-0022` | `PR-`, the year and 4 digits; the number starts again each year. |
| `OC-` | Off-cuts task (paid add-on) | `OC-2026-0001` | `OC-`, the year and 4 digits. Each size recorded becomes its own Lot with an Off-cuts label. |
| no code | Consignment (the deal) | named by the shipper | Found by its BL number, buyer order number or your own reference. |

## Cut Label — 2nd cut, 3rd cut

A Lot made by a Mill Job shows **Mill output**. When that Lot is cut again, the new Lot shows **2nd cut** next to its code, then **3rd cut**, and so on. The code itself never changes.

- The label appears from the **2nd cut**. A Lot from a single Mill Job keeps the **Mill output** chip, and wood you bought or received has no label.
- Off-cuts Lots have no cut label.
- **Tap the label** to see the trail: every earlier Lot back to the wood you received, with the Mill Job between each two. Every code in the trail is a tap that opens its quick view; the **Back** button returns to the trail.
- On a narrow screen the label shrinks to one dot per cut (for example three dots for 3rd cut). Tap it for the words.
- It shows on the Stock Lots cards and in a Lot's quick view.

## See the Whole Journey in the App

The ⓘ next to the Inventory page titles has a **See the full journey** button. It opens a page with three views: **Flow** (a load from the truck to the buyer), **Tree** (what belongs to what) and **Words** (every name and its older names, plus quick answers). The code buttons at the top (SU-, LOT-, PR-, OC-) open a small example of each.

## Why They Are Kept Separate

- The **Stock Unit** is the paper record. Once received (Stock In) or confirmed (Stock Out), its rows are locked and never change.
- The **Lot** is the running stock count. It changes every day — sales, mill jobs, adjustments.
- The **Mill Job** is the record of wood turning into other wood, with its waste.

Kept apart, LumberLinq can show the whole path from purchase to sale and account for every m³.

## Example

```
Stock In  SU-000101, SU-000102, SU-000103  (3 containers of teak logs, BL ABC123)
   │  received into
Lot       LOT-2026-0040   Teak logs · Kandla yard · 60 m³
   │  20 m³ sent to mill
Mill Job  PR-2026-0025    in 20 m³ → out 14 m³ · waste 6 m³ (30%)
   │  made
Lot       LOT-2026-0041   Teak sawn 6"×2" · 14 m³
   │  10 m³ sold
Stock Out SU-000110       to a buyer (consignment BL XYZ789)
```

**Where did SU-000110's 10 m³ come from?** From LOT-2026-0041, which PR-2026-0025 made. 10 of that job's 14 m³ output is 10/14 of its input: 14.29 m³ of logs, waste included. Those logs came from LOT-2026-0040 — the oldest Stock In first, SU-000101 (BL ABC123). The Stock Statement ("From purchase", "Where it came from") and Full Trace ("Trace to purchase") show exactly this path.

All figures are **net volume**.

## Oldest First (FIFO) — When, Where and How

LumberLinq uses "oldest first" at two levels.

**1. Which Lot a Stock Out takes from** — when you save its rows (the hold) and again when you confirm it:
- only Lots with the same product, site, origin and quality count;
- for square stock, only Lots that really have that width × thickness and a length **at least as long** as the row (wood is cut down, never made longer) — the shortest length that fits is used first;
- among those, the **oldest Lot first**; if one Lot is not enough, the rest comes from the next oldest;
- wood held by other open Stock Outs and Mill Jobs is never taken.

**2. Which purchase inside a Lot the wood counts against** — a Lot can hold several Stock Ins, so wood leaving it counts against the **oldest Stock In first**. This is used:
- when a **Mill Job finishes** — the split is saved. With *Application Settings → Inventory Policy → "Track which purchase a Mill Job's wood comes from"* on, you see it and can change it on the Record Output screen;
- by the **Stock Statement** ("From purchase", "Where it came from") and **Full Trace** ("Trace to purchase") — the same calculation, followed back through Mill Jobs to the Stock In and its BL.

Corrections are counted in: an adjustment that adds wood adds it (to its own Stock In when it names one); one that takes wood off takes it off.

**Not oldest first:** a Mill Job takes from the Lot you pick for it, and Add Adjustment changes the Lot and size you pick.

### Sending specific Stock Units to the mill

Some companies want the mill to use one particular Stock Unit (for example a clean, matching one) and not simply the oldest. Turn on *Application Settings → Inventory Policy → "Send specific stock units to the mill"* (off by default; the ⓘ next to it explains it).

- On **New Mill Job**, after you pick the Lot, a list of its Stock Units appears. Tick the ones this job should use.
- Your choice is **only recorded**. The wood still comes out of the same Lot, and the Lot figures do not change. The Stock Statement, "From purchase" and Full Trace then count the job's wood against the Stock Units you ticked first, and oldest first for the rest.
- With the switch off, or with nothing ticked, everything works oldest first as before.

### Sending one Stock Unit to its own batch

When one Stock Unit must be kept apart from the rest of its Lot, use **Send to its own batch** on that Stock Unit inside the Lot. It moves the unit into a new Lot of its own. The total stock does not change, and the move cannot be undone. Both Lots show it in their Stock Statement as **Moved between batches** (minus on the old Lot, plus on the new one).

### Receiving a Stock Unit as its own batch

You can also decide this at the moment you receive the unit, instead of moving it out afterwards. When **Send specific stock units to the mill** is switched on (Application Settings → Inventory Policy), the **Receive into Inventory** box shows a tick box: **Keep this Stock Unit as its own batch**.

- **Not ticked (the default):** the unit joins an open Lot of the same product, place and origin if there is one, otherwise a new Lot is made.
- **Ticked:** the unit gets a Lot of its own. Later deliveries never join it, so its supplier, price and quality stay separate. The In/Out ledger shows one **Received** line.
- **Switch off:** the tick box does not appear, and receiving works as before.

A Lot made this way cannot be merged back into another Lot.

### Choosing the batch on a Stock Out (optional)

Normally a Stock Out takes the **oldest batch first** by itself. If you want a Stock Out to take from a batch you choose, a company admin switches on **Choose the batch on Stock Out** (Application Settings → Inventory Policy). It is being switched on step by step: if you do not see the switch, it is not available for your company yet. With it off, nothing changes.

- **Whole Stock Out:** on an open Stock Out, tap the chip **Batch: Oldest first**, then pick a batch. The list shows each batch's nickname and how much is free, and marks the **Oldest** one and any batch **Made for this order**. To go back, choose **Oldest first (clear my choice)**.
- **One row (Flexible layout):** save the row, open the Stock Picker, open a size's batch list and tap **Use this batch**. A row's own choice beats the whole-Stock-Out choice.
- **Hold and Confirm:** the hold and the stock taken come from the chosen batch only. The Confirm box and the In/Out ledger say the batch was chosen.
- **If the chosen batch is short:** LumberLinq never swaps it silently. You see how much is free and two buttons: **Take the rest oldest first and confirm** (the missing part comes from the oldest batches and is marked as topped up) or **Pick another batch**.

A choice lasts only until the Stock Out is confirmed, emptied, or its holds are released.

In Application Settings → Inventory Policy, **Advanced stock handling** is one switch that turns on or off the three advanced options together (specific Stock Units to the mill, Stock Units that stay open for more trucks, and choosing the batch on Stock Out). You can still change each one by itself below it.

## Stock Out — Hold, Sold, Locked

| Step | What you do | What happens to stock |
|---|---|---|
| 1. Save rows | Tally the Stock Out rows. The Stock Picker shows only stock really in the Lots (not stock still waiting to be received). | The wood is **held** for this Stock Out. It is still in the Lot, but it is no longer **free** for anyone else. |
| 2. Change rows before confirm | Edit or delete rows. | Holds update at once; deleted rows release their hold. |
| 3. **Confirm** | Confirm the Stock Out. | Holds become **Sold** lines in the In/Out ledger — one per Lot and size taken (net m³, pieces, origin, quality). The Lots go down. |
| 4. After confirm | — | The rows are **locked for everyone**, admins included. Nothing is deleted or edited. |
| 5. A mistake found later | **Add Adjustment** on that Stock Out's line: "Sent less than recorded" or "Sent more than recorded". | A new adjustment line on that Lot and size. The Stock Out's rows and the consignment / invoice totals stay as they were — fix those separately. |

**Stock In works the same way:** its rows can change until it is **received** into a Lot. After that they are locked, and corrections go through **Reconciliation** or **Add Adjustment**.

### One container, many trucks (optional)

Some suppliers fill one container over many truck trips, and you want to start sawing while the trucks are still arriving. Normally a Stock In locks the moment you receive it. With **Allow Stock Units to stay open for more loads** switched on (Application Settings → Inventory Policy), you can keep the Stock Unit open instead. It is being switched on step by step: if you do not see the switch, it is not available for your company yet. With it off, nothing changes.

1. **Receive and keep open:** tally the first truck, then press **Receive** and tick **Keep open for more trucks**. The stock goes into inventory. The Stock Unit shows **Open for more loads** with the number of trucks, rows and m³ received so far.
2. **Received rows are sealed:** they turn grey and can no longer be edited or deleted, by anyone. The container's details (supplier, transport) are closed too.
3. **Next truck:** add its rows and save. The panel says how many new rows are not received yet. The bar at the bottom shows an amber **+4 new** chip, and every volume figure in it has a small amber dot: those totals already include the new rows, which are not in stock yet. Tap **+4 new** to see Received, New and Total side by side (rows, pieces, net CBM, net CFT). On a wide screen the CBM and CFT chips also show the split, for example 0.207 + 0.272 = 0.479.
4. **Add the rows to stock:** press the button at the top right of the panel (**Add 4 rows to stock**; the same action is **Receive new rows** in the ⋮ menu). It is greyed and reads **No new rows** when there is nothing new. Type the truck number and what the delivery note says (both optional, only recorded for you). Only the new rows go into stock. Rows are grouped as **Truck 1, Truck 2, Truck 3** automatically.
5. **Container full:** press **Lock**. Everything locks as a normal Stock Unit. **Reconciliation** is only possible after the Lock, because it counts the whole container.

Good to know:
- Save the tally first. **Receive new rows** only takes saved rows.
- A mistake in a received row is corrected with **Add Adjustment** on the In/Out ledger, never by editing the row.
- The price of the Stock Unit follows its saved rows, so it grows as trucks are added.
- Receiving needs an internet connection.
- If your company admin later switches the setting off, units that are already open stay protected.

## Words You See on the Screens

| Word | Meaning |
|---|---|
| **In stock** | In the Lot right now. |
| **Held** | Kept for an open Stock Out or Mill Job — still in the Lot. |
| **Free** | In stock minus held — what can still be sold or milled. |
| **Sold** | Taken by a confirmed Stock Out. |
| **Sent to mill** / **Made by mill** | Wood a Mill Job took from a Lot / wood it made into a new Lot. |
| **Mill output** | A Lot made by one Mill Job from bought or received wood. |
| **2nd cut**, **3rd cut** | A Lot that was cut at the mill twice, three times, and so on. Tap it to see the trail. |
| **Waste** | What a Mill Job took in minus what it made (m³ and %). |
| **Adjusted** | Changed by Add Adjustment. |
| **Reconciled** | Changed by locking a Stock In's unloading count (what really arrived). |
