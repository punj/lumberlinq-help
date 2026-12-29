---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: Labels, Barcodes and QR - FAQ
description: Short answers about labels, scanning, the three working modes and how strict the checks are.
---

## Do I have to print labels?

No. Every step starts as **Optional**. Labels only become a rule if you choose **Warn** or **Block** under **Labels → Settings**.

## Which working mode should I use?

A pre-printed roll: **Label first**. A printer at the grading table: **Print as you measure**. A small yard that only tags finished stacks: **Tally first, label after**. You can switch on more than one.

## A label is damaged or missing. What now?

Type the number by hand, or print the label again from **Print history**.

## Block stopped my worker.

A supervisor taps the override and gives a reason, or you change that step to **Warn** in **Settings**.

## I cannot see Labels.

Your company may not have the **Barcode and QR** add-on yet, or your user may not have the Labels permission. Ask your admin.

## Why is the camera in my Label cell grey?

The row is not saved yet. A label can only be tied to a saved row. Tap **Save**, and the camera turns teal.

## How do I undo a label I scanned onto the wrong row?

In the phone scan sheet tap **Undo**. The label comes off the row and can be used again.

## What is the amber number next to the label count?

Scans from the last 7 days that were refused because the label was already on another row. Tap it for the list.

## Can I hide the Label column?

Yes. In the column list ("items selected") untick **Label**. This is remembered on that phone only.

## My supplier's sheet has label numbers. Do I have to type them?

No. Import the file and pick that column as **Supplier label**. See **Supplier labels: count by scanning** in the Labels user manual. It is being switched on step by step.

## Why can I not press Finish when counting by scan?

The unit must be received into inventory first. Finish is also off when the unit already has an unloading count, or its stock is already milled or sold.

## Does Bluetooth printing work in the browser?

It needs the newest phone app.

## A supplier's label has a link or text in it. Will it scan?

Yes. LumberLinq looks for a number from your supplier list inside what was scanned. If it cannot read a label, count that pack by hand. After 3 look-alike labels it offers **Set up Smart Read** (company admin) or **Contact support** with photos of at least 3 labels.

## What does "This number is not on the supplier list" mean?

The label was read, but its number is not on the list you imported. Check the number or the list. Nothing is wrong with the label.

## Where is Scan to load?

On a Stock Out tallysheet: label bar, **three dots**, **Scan to load**. It needs a connection.
