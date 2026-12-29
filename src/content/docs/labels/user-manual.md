---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: Labels, Barcodes and QR - User Manual
description: Print labels for logs and stacks, scan them, and run receiving and loading checks in LumberLinq - the three working modes, how strict to be, label sheets, Bluetooth printers, sound and NFC or RFID tags.
---

*Also searched as: barcode, QR code, label, sticker, label printer, label sheet, scan, scanner, RFID, NFC tag, label roll, working modes, print as you measure.*

## What is the Labels add-on?

**Barcode and QR** is a **paid add-on**. A second add-on, **RFID**, adds radio tags and NFC tags. Without the add-on you will not see **Labels** and nothing else in LumberLinq changes. Ask your LumberLinq contact to switch it on.

With it you can print labels (QR code or barcode) for logs and stacks, scan them with the phone camera, a Bluetooth scanner or an NFC tag, and run checks when goods arrive or leave. **Nothing is forced.** Every step starts as **Optional**.

## Where is it?

Open **Labels**. The tabs are **Overview**, **Rolls and numbers**, **Templates**, **Extra fields**, **Print history** and **Settings**. On **Overview**, the first tile shows the **unused numbers on rolls**, with the number of labels in use under it. **Recent scans** shows who scanned each code and what it was (a label, a job card, a Stock Unit, a batch or a consignment).

**Make labels now** (shown while you have no roll yet) makes 50 log labels on your first log design in one tap and downloads the PDF. If you have no design yet, it opens the normal **Make a roll** window instead. Every Labels screen has a round **?** button. It opens a short help with numbered steps and an example.

## The three working modes

Open **Labels → Settings → Working modes**. You can switch on more than one.

| Mode | How it works | Good for |
|---|---|---|
| **Label first (pre-printed rolls)** | Print a roll of numbered labels in advance and stick one on each log. Then scan the label and type the measurement. | A yard that wants the label on before measuring |
| **Tally first, label after** | Tally as you do today. Afterwards print the labels for those rows and stick them on. | A small yard that tags only finished stacks, or a company just starting |
| **Print as you measure (label printer)** | A Bluetooth label printer stands next to the measurer. Each log is saved and its label comes out at once. | A mill with a printer at the grading table |

## How strict should it be?

Under **Settings → How strict, per step**, pick one way of working at the top and you are done:

- **Simple**: nothing is required. Scanning is a help, never a gate.
- **Careful**: a missing label is pointed out, but you can always carry on.
- **Strict**: Receiving and Dispatch stop until a supervisor gives a reason; the other steps warn.

Tap **Advanced** to set each step on its own. If you set the steps one by one so that they match none of the three, Advanced opens by itself and no way of working is shown as chosen. Each step (Tally row, Receiving, Dispatch, Stock-take, Mill job) has three levels:

- **Optional**: nothing is checked. This is where every step starts.
- **Warn**: the user is told when a label is missing, but can carry on.
- **Block (with override)**: work stops until the label is scanned. A supervisor can always override with a reason, so nobody is stuck.

Start with Optional. Move a step to Warn or Block only when your team is used to the labels.

## Labels on a tally (phone)

On a Stock Unit tally with labels switched on, every saved row has a **Label** cell. It shows the label number without the letters and leading zeros (the label `L-020101` shows as `20101`; a row with two labels shows `20102 +1`).

- **Tie a label to a row:** in the Label cell of a saved row without a label, tap the small teal camera and scan the label. A grey camera means the row is not saved yet: tap **Save** first.
- **Scan sheet:** a small sheet opens at the bottom and the tally stays visible above it. The row being scanned is highlighted. After each scan it moves to the next row without a label by itself. **Undo** takes the last label off its row (the label can be used again), **Skip** moves on, **Jump** goes to a row number, **Done** closes. Tap the handle at the top of the sheet (or drag it up) for a full-screen camera.
- **No wrong row:** while the sheet is open, tapping tally cells does nothing, so scrolling cannot pick another row.
- **Camera button in the label bar:** starts at the first row that has no label.
- **Show or hide the column:** open the column list ("items selected") and tick or untick **Label**. It is remembered on that phone only.
- **Refused scans:** the amber chip counts scans from the last 7 days that were refused because the label was already on another row. Tap it to see which label, when and by whom.
- **Label options for this unit** (the menu in the label bar): labels per row, which label design to use, and whether to print when a row is saved. Each can follow the company setting.

## Print, reprint and label format

Being switched on step by step: if you do not see **Print / reprint**, your company does not have it yet and printing works as before.

**Print options.** Before labels print, a window opens (a bottom sheet on a phone): choose the **Template** (label format; it starts on your company's usual one), the **output** (A4 sheet, label size or Bluetooth printer) and **black and white**. **Cancel** prints nothing and uses no label number.

**Square (sawn) timber.** Open the Stock Unit > **Labels** > **Print / reprint**.

- **Print new > One label per piece:** every piece gets its own label, numbered 1 of N. Scanning it shows that one piece and its volume.
- **Print new > One label per row:** one **bundle sticker** for the row. Scanning it shows the bundle: number of pieces, size, volume, origin and place.
- **Reprint (same numbers):** for a lost or damaged label, or a deleted file. Print **all**, **a range** or **one label**. No new number is made. Each label under **Show labels** also has its own printer button.

More than 500 labels print in parts of 500 (allow your browser to download several files). If a row already has one label and you print per piece, that label becomes piece 1.

## Supplier labels: count by scanning

Use this when your **supplier has already stuck a number on each piece or pack** and sends a tallysheet with those numbers. You then count a truck by scanning.

It works on a **Stock In** unit of **sawn timber**, and needs the **Barcode and QR** add-on. It is being switched on step by step: if you do not see **Scan packs**, your company does not have it yet.

**1. Import the supplier's tallysheet**
1. Open the Stock Unit and tap **Import**.
2. On **Match columns**, pick your file's label column as **Supplier label**.
3. The preview shows that lines of the same size are joined, and every label is kept. A number used on two lines counts as one pack, and you are told.

On the tally, a joined line shows **12 labels** (or the number itself when there is only one). Tap it to see each piece, search a number, and, once counting has started, see whether it is good, has a problem or is missing.

- **One label per piece:** one scan counts one piece.
- **One label on a pack:** one scan counts the whole pack.

**2. Scan**
1. Open **Reconciliation**, choose **Scan packs** and tap **Scan**.
2. A good piece needs nothing more: scan the next one.
3. A problem: tap it (Cracked, Wet, Bent and so on). One piece has one problem. On a pack, tap once for each bad piece. **Undo** takes a scan back.
4. Scanning the same label again says **Already scanned** and changes nothing.

Choose **Option 1: roomy** or **Option 2: compact**. Your choice is remembered on that device.

**3. Finish**
You can scan before the unit is received, but **Finish** needs **Receive into Inventory** first.
1. Tap **Finish**. Enter how many pieces are short in any pack, and tick **It is here** for a label you could not scan.
2. For the rest choose **All others are here** or **Mark them missing**.
3. LumberLinq writes the unloading tally for you.

The result is shown size by size. **Damaged pieces stay in stock. Short and missing pieces do not.** **Excel for the supplier** gives you a file to send back.

**Good to know**
- Finish is off if the unit already has an unloading count, or its stock is already milled or sold. To count again, delete the unloading rows first.
- If you change the pieces on a line after importing, you are warned before Finish.

## Labels that carry more than a number

Some suppliers print a web link or extra text in the QR code, not just the number. When you count by scanning, LumberLinq reads these for you (**Smart Read**). It looks for a number from the supplier's list inside what was scanned, so you do nothing different.

- **"This number is not on the supplier list."** The label was read, but its number is not on the list you imported. Check the number, or the list.
- **"Could not read this label."** Count that pack by hand, or scan another. If this happens with 3 or more labels that look alike, a banner offers help:
  - **Set up Smart Read** (company admin): the screen shows what the label says. Tap the number printed on the pack and press **Teach Smart Read**. From then on, labels like this one are read, and the labels you could not read are counted again at once. It works for your company straight away. LumberLinq support checks it and, once approved, it also helps other companies.
  - **Contact support**: send at least 3 clear photos of the supplier's labels. Support sets up the reading for you.
  - **Hide** puts the banner away.
- A label that holds two different numbers from the list is never guessed: it is not counted.
- Smart Read needs a connection. With no signal, long labels are checked in the usual way and may be refused.

## Scan to load (Stock Out)

On a **Stock Out** tally you can fill the rows by scanning the labels of the wood you are loading.

1. Open the Stock Out tallysheet. In the label bar tap the **three dots** and choose **Scan to load**.
2. Scan each label (camera, hand scanner) or type its number and tap **+**. A good label shows its size and pieces in green. The same label twice is not added twice.
3. A wrong scan tells you why: not in your company, cancelled or replaced, no wood linked to it, a label of this same sheet, or the wood has no full size. The bin icon takes a scanned label back out.
A number printed by your supplier also works (if you imported the supplier list on the received Stock Unit): it adds the size and pieces of that pack. If the same number is on more than one pack or size, you are told, and you scan the LumberLinq label or add the rows by hand. A supplier label whose QR holds a web link or other text works too, as long as one number from your supplier list is inside it. If two different listed numbers are inside, you are told and nothing is guessed.
4. Tap **Add to tallysheet**. One row per size is added, with the pieces counted. Check the rows and **Save** as always.

If a label was already added to a Stock Out before, the row turns amber and says which Stock Unit it was loaded on, with an **Add anyway** button. It only warns: nothing is blocked, and nothing is added until you tap **Add anyway**.

Scan to load needs a connection.

## Scan a label to see the piece

Scan a label and a card shows the piece at once: size, volume, pieces, quality, origin, where it is, which Stock Unit and consignment it belongs to, and who labelled it. You can turn the log or board with your finger or mouse.

- It is **view only**. A Stock Unit or consignment opens from the card only if your role already allows you to open it.
- Operators and **Supervisors** with the scan permission can use it.
- It is being switched on step by step: if you only see the scan result without the card, it is not on for your company yet.

## Label sheets

In the label designer switch on **Print on ready-made label sheets**. Choose the paper (A4, A5, A3, Letter, Legal, Tabloid or your own size), portrait or landscape, and a layout. **Fine-tune** holds margins, gaps and a printer shift. Print the **test page** (a ruler and numbered boxes) once to fix any shift. When printing, tap the first free label on the picture of the sheet to start there, so a half-used sheet is not wasted.

## Bluetooth printer

Set it up from the **Printer** button in the Labels hub, in the phone app. Printing to a Bluetooth printer needs the newest version of the phone app. Labels wait in a print queue if the printer is off.

## Sound and feedback

Five sounds (matched, repeated, check, problem, done) play at medium volume. The speaker in the scan window mutes everything in one tap. Vibration, a colour flash and spoken results are optional, under **Labels → Sound and feedback**.

## RFID and NFC tags

With the RFID add-on you can link a tag to a label, paste a list of tag numbers into a check, and read or write NFC tags with the phone app or Android Chrome. iPhone NFC works only in the newest app.

## Scanning a LumberLinq link

Scanning a LumberLinq QR link (a shared tally, a Full Trace page or a measurer check page) tells you what it is and shows an **Open it** button.

## Track every log while sawing

This is an **optional extra add-on**. It is off until your LumberLinq contact switches it on, and then it is off by default, so nothing changes for you unless you choose it.

When a mill job has it on, the sawyer **scans the label of each log before sawing it**. Every piece he makes is linked to that log. You then see what each log gave.

**Switch it on**
1. Go to **Labels > Settings** and turn on **Track every log while sawing**. This is the default for all new mill jobs (owner or admin).
2. For one job, open the job on **Mill Jobs** and choose **Company default**, **Yes** or **No** in the row **Track every log**. A supervisor, manager or admin can do this **before Start**. After Start it is locked (an admin can still change it).

**At the machine**
1. A bar above the size cards says **Scan the log you are sawing**. Scan the log label.
2. Tap the sizes as the pieces come out. The bar shows the log, its volume in, and the pieces and volume out.
3. When the next log goes on, tap **Next log** and scan it.
4. If you tap a piece before scanning a log, a warning asks you to **Scan a log now**. A small link **Continue without a log** lets you go on; those pieces are kept under "No log" and the warning returns after 2 minutes.
5. Tap **Details** to see the logs of this job with in, out and yield.

On a Round to Round job the same bar sits above the round grid, and each saved row is linked to the log being sawn. The **Grid** layout does not link pieces to a log, so the assigned operator does not see it on such a job.

**The owner's report**

On **Mill Jobs**, tap **Log yield**. Choose 7, 30, 90 or 365 days. You see the yield by machine, by girth band and by grade, and the logs with the lowest yield first. The share of pieces that have a log is shown too, so you know how complete the numbers are.
