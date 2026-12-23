---
title: AI connections (ChatGPT and other AI apps) — FAQ
description: How to let an AI app such as ChatGPT read your LumberLinq data safely, what it can and cannot see, and how to switch it off.
---

*Also searched as: connect ChatGPT, AI connector, MCP, AI assistant reads my stock, ask ChatGPT about my consignments, disconnect AI, revoke AI access, AI daily limit, AI connections menu.*

## What is an AI connection?

It lets an AI app (for example ChatGPT) **read** your LumberLinq data and answer questions like "How much stock do we have per site?" The AI app can only **read**. It can never add, change or delete anything.

## How do I connect?

1. In the AI app, add LumberLinq as a connector (the app shows the steps).
2. A LumberLinq page opens. Sign in if asked.
3. Tick the companies you allow, then press **Allow**.

You can see and cut every connection under **Account menu → AI connections**.

## Who is allowed to connect?

Owners and Admins can always connect. Any other team member needs the right **Connect AI apps**. A company admin ticks it under **Manage Users → Access Rights** for that person. Without it, the LumberLinq page shows a message and the **Allow** button stays grey.

## Will the AI see more than I can?

No. It works **as you**. It sees only what your LumberLinq role lets you see. If you cannot open Prices, the AI cannot read prices either.

The AI reads a kind of record only when you have the matching right:

- **Consignments:** you need **View Consignments**.
- **Payments:** you need **View Consignments** and **View Financial Health**.
- **Team members** (names and roles only): you need **View Users**.

If you lose a right, the AI loses it at once. You do not need to connect again.

## What is always hidden?

- Money and partner details, until a company admin allows them (Account menu → AI connections → Company settings).
- BL and container numbers, unless you are an Owner or Admin. Others see "(BL hidden)".
- Internal ids, passwords, bank details, phone numbers and e-mail addresses.

## I am in several companies. Which one does it answer for?

The AI asks which company you mean. Answers always name the company.

## How do I switch it off?

Open **Account menu → AI connections** and press **Disconnect** on the connection. A company admin can also cut one company from a connection, or pause AI connections for the whole company.

## Why did the AI say "busy, wait a few seconds"?

Each connection has a fair-use speed limit. The AI waits and tries again by itself. There is also a daily limit of rows read per person.

## Do I get an e-mail when someone connects?

Yes. You and your company admins get an e-mail each time a new AI connection is made.
