---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: Inventory — Off-cuts
description: Record the small leftover pieces from sawing as stock, roughly or piece by piece, and let the exact measuring happen when a container is loaded.
---

*Also searched as: off-cuts, offcuts, leftover pieces, wastage pieces, small pieces, short lengths, quiet day trimming, rough batch, approx stock, kaat, tukda.*

**Off-cuts** is for the small pieces that come out of sawing. Most mills turn them into short lengths on a quiet day and sell them by the container. You usually know the total (about 3 CBM of 1 to 5.75 ft pieces) but not each piece. Off-cuts lets you record that rough total as stock, and the exact measuring happens later, when the pieces are tallied into a container.

> Off-cuts is a **paid optional add-on**. If you do not see the **Off-cuts** button on Inventory → Overview, ask your LumberLinq contact to switch it on for your company. Inventory must be on too.

## Add off-cuts

1. Open **Inventory → Overview** and press **Off-cuts**.
2. Everything is on **one screen**:
   - **From a mill job:** pick the finished job they came from, or "Not from one job". (Opened from a job row with **Record off-cuts**, the job is already chosen.)
   - **Product** (sawn products only) and **where they are stored**.
   - **Roughly**: a total volume for a length range. It is measured exactly when you load a container. **Piece by piece**: exact lengths and pieces, like a tally sheet.
   - **Sizes and volume:** one row per size and length range. A line under them shows how many batches it makes and about how much volume.
   - **Ask someone to record the sizes instead** (switch): pick the person who will record the sizes after sawing. A task is created and they get a notification. A message tells you where the task waits, with an **Open task** button (Easy Find view).
   - **More options** folds away the note, nickname and machine.
3. Press **Save off-cuts**. With nobody asked, the batches are created at once.

### The size grid

- **Units:** thickness and width are in inches and length in feet by default. The **Size** and **Length** headers have a small unit button: mm, cm, m, in or ft. When you change a unit, the numbers you already typed are converted.
- **Volume** can be typed as **CBM**, **CFT** or **pcs** (pieces need a length range or an average length).
- **Average length** is optional. Left empty, the middle of From and To is used to estimate the pieces.
- **Enter** moves to the next cell; after Volume it adds a new row. Negative numbers are not accepted.
- On a phone each size is a card with big fields, and **+ Add size** adds the next one.
- **Ctrl + S** (Mac: **Cmd + S**) saves in the dialog.

## After you save: where are they, and how do I send them out?

**Where are they?**
- **You assigned an operator:** a task was created. Press **Open task** in the message, or find it on **Inventory → Overview** under **Needs attention** (the **Off-cuts tasks** card). The operator also sees it under **My Tasks**. There is no batch yet: it appears when the operator presses **Done: create off-cuts**.
- **Nobody was assigned:** the batches exist right away, marked **approx.**. The message says how many and has an **Open Stock Lots** button that opens the first one.

**How do I send them out with the exact sizes?** The sizes you enter when you make off-cuts are an estimate. The exact sizes are taken when you load them.
1. Make a **Stock Out** and tally the load with the real sizes, as for any load.
2. Press **Confirm Stock-Out**. If the estimated batch is smaller than what you tallied, one question offers to add the difference.
3. Confirm. The load takes exactly the volume you tallied. Then keep the leftover (the batch becomes **Measured**) or close it.

The same steps are in the small **How to send these off-cuts out** help in the batch panel on Stock Lots.

## The operator's task

In the Easy Find view the page where the sizes are entered is called **Record off-cut sizes**. It shows the product, when the task was created, the task code and the job it belongs to.

The assigned person finds the task on **Inventory → Overview** (or **My Tasks**) and presses **Open**.

- **Grid** or **Operator** view. Operator view has big **−** and **+** tiles. Long tap (or the pencil) on a size, a length or an amount to type it.
- **Save** (Ctrl + S, or Cmd + S on a Mac) keeps what you typed and stays on the page. You can leave and come back, also from another device.
- **Done: create off-cuts** creates the batches and closes the task.
- A scroll that starts on **−** or **+** never changes the amount.

The office can press the pencil on an open task (on Overview) to change its place, operator, machine or note, or to cancel the task. The product and the way of measuring cannot change: cancel the task and make a new one.

## Link to a job later, or "Nothing to link"

If you saved off-cuts with **Not from one job**, you can link them to a finished mill job later. On **Stock Lots** (New layout) open the batch and press **Link to a job**, then pick the job that made them. If there is no job to link, press **Nothing to link**: the batch shows **No job needed** and stops appearing in **Needs attention**. **Link to a job after all** brings it back. A batch with no job and no answer shows in Needs attention after the number of days set in **Application Settings → Inventory Policy** (default 7, 0 = right away). Linking needs the right to receive stock.

## What you get

One **batch** (lot) per size and length range, on **Stock Lots** with an **Off-cuts** chip. A rough batch also shows **Approx.** until a load measures it. A finished mill job shows its off-cuts under **Off-cuts** in the job details, with the percentage of the input.

If the add-on ends later, your existing off-cuts batches stay and can still be sold. Only making new ones stops.

## When a container is loaded

Tally the load on a Stock Out as usual. When you press **Confirm Stock-Out**:

1. If a rough batch is **too small** for what you tallied, one question shows **In stock → Loaded = Add to batch**. Press **Add and continue** to add the difference. It is recorded as *Estimate corrected* in the stock history. If the difference is very large, a warning asks you to check the sizes first.
2. You then see the normal confirmation and confirm.
3. If a rough batch still holds wood afterwards, one question asks: **Keep it** (the batch stays and becomes *Measured*) or **Close batch** (the leftover is written off).

The load always takes exactly the volume you tallied.

### Which stock goes first, and the extra question

If the same size is held by an off-cuts batch **and** by normal inventory, **Application Settings → Inventory Policy → Which stock goes first on a Stock Out** decides: **Off-cuts first** (the default) or **Inventory first**. With Off-cuts first, when the batch gives all it has and normal inventory finishes the row, the question asks where the extra pieces come from: **The batch covers all** (its guess is corrected by the difference) or **Inventory covers the extra** (the batch is not changed).

Tap **How this is counted** in the question to see the numbers: what one piece measures, what the batch can give, which inventory batch gave the rest (and, when those pieces were cut from longer stock, how much really leaves stock). The **≈** sign means a volume is a guess. Tap **CBM** to switch to CFT.

### Tap any code

Batch, mill job, Stock Unit, consignment and off-cuts task codes are taps. One tap opens a quick view in place (a small box on a computer, a sheet on a phone) with a button to open the full screen. The quick view of a Stock Unit or a mill job also lists what is inside, per size (for a round tally: logs per girth class), and a consignment lists its Stock Units with a search. A finished off-cuts task shows the batches it made.

## New in the Off-cuts screens

- **Off-cuts card on Inventory > Overview:** what waits to be recorded, the off-cut stock and the batches with no mill job are in one card. Tap the stock line to see the off-cut batches in Stock Lots.
- **Mill Jobs:** an **Add off-cuts** button sits next to **New Mill Job**. A finished job also has **Record off-cuts**; the product and place come from the job.
- **From and To:** in Roughly mode, To must be bigger than From, and a volume needs a From length. The box turns red and Save waits until it is fixed.
- **Size groups:** a group can be used for **Stock sizes**, **Off-cuts** or both. For Off-cuts each size has a length range. On the Off-cuts grid, **Pick sizes** adds a group's sizes as rows, in Grid and in Operator view.

## Common problems

- **No Off-cuts button:** the add-on is not on for your company, your company does not have the **Mill** module (new off-cuts come from sawing, so they need it; batches you already have stay), or you do not have the right to receive stock.

- **A pieces number looks too high or low:** a rough batch estimates pieces from the length range. Set the **Average length** for a closer estimate.
- **I picked the wrong product:** cancel the task (pencil on Overview) and add it again.
