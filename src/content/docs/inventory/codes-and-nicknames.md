---
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
title: Codes, Nicknames and the Saved Screen
description: How batch, mill job, off-cut and consignment codes work, how to give a record a short nickname, how to switch between the code and the nickname, and what the Saved screen and Recent saves show.
---

*Also searched as: MJ code, PR code, mill job code, nickname, short name, batch name, LOT code, OC code, CN code, copy code, saved screen, recent saves, find it in, scan job label, tap to change name.*

Every batch, mill job, off-cut task and consignment has a **system code** that LumberLinq gives it and never changes. You can also add a short **nickname** of your own, so people on the floor and in the office can say the same name.

## Mill job codes: MJ- (new) and PR- (old)

- New mill jobs get a code that starts with **MJ-**, for example `MJ-2026-0041`.
- Mill jobs made before 14 December 2026 keep their **PR-** code, for example `PR-2026-0035`. Nothing was renamed and the numbers carry on in one row.
- You can type either form in **Quick Search**, in the search box of the **Mill Jobs** screen and when scanning. `MJ-2026-0035` finds the job `PR-2026-0035`, and `PR-2026-0041` finds `MJ-2026-0041`.
- The QR code on a printed job label still holds the **PR-** form on purpose, so older phone apps can open every job. The text printed under the QR shows the real code.
- Old **PR-** labels, e-mails and exports stay valid.

## Nicknames

- A nickname is optional. It is a short name you type yourself: at most 24 characters, using letters, numbers, space, dot, dash or underscore.
- It sits beside the system code, never instead of it.
- It is shown with a prefix: `LOT-GHANA2size` for a batch, `MJ-…` for a mill job, `OC-…` for an off-cut task and `CN-…` for a consignment. The prefix is added for you. If you type only the prefix, or leave the box empty, there is no nickname.
- A nickname must be unique inside your company for each kind, ignoring capital letters. A batch and a mill job can both use "GHANA2size" because the prefix tells them apart.
- **Quick Search** finds a nickname with or without its prefix.
- The system codes (`LOT-2026-0186`, `MJ-2026-0041`, `OC-2026-0014`, `CN-2026-0057`) never change.
- Old phone apps do not show the nickname box yet. Names set on the web still appear there as the batch name.

## Changing how a code is shown

Where a record has a nickname, **tap its code** to switch the view: system code, nickname, or both. The choice applies on every screen and is remembered on this device. The default is code and nickname together. A record without a nickname always shows its system code and is not tappable.

## The Saved screen

After you save a batch, a mill job, an off-cut task or a consignment, a **Saved** screen shows the system code that was created and, if you set one, the nickname. A phone shows it as a sheet from the bottom, a computer as a card in the middle.

- Tap the **copy icon** next to the code or the nickname to copy it. It turns into a tick when copied.
- **Find it in** names the screens where the record lives (Inventory > Stock Lots, Mill Jobs, Off-cuts, or Consignments).
- **Open** takes you to the record. **Done** closes the screen. Esc or a tap outside also closes it.
- It stays until you close it, so you do not miss it.

## Recent saves

Open the **bell**. Under the notifications, **Recent saves** lists your last saves (code, nickname, time). Tap one to open it, tap the copy icon to copy the code, and **Clear** empties the list. It keeps up to 20 saves for 7 days, on this device only.

## Screen addresses

The web address of a screen now uses the same words as the screen, for example `/inventory/mill-jobs` for Mill Jobs and `/stock-units/list` for Stock Units. Older addresses and links you already have keep working.
