<div align="center">

# Customer Udhaar & Credit Manager

**A browser-based customer credit and udhaar toolkit for balance checks, credit limits, and overdue aging analysis.**

![License](https://img.shields.io/badge/License-Apache--2.0-34d399?style=for-the-badge)
![Runtime](https://img.shields.io/badge/Runtime-Browser-111827?style=for-the-badge)
![Data](https://img.shields.io/badge/Data-Synthetic-0f766e?style=for-the-badge)

</div>

---

## Overview

This offline browser toolkit includes a customer credit manager and an udhaar aging analyzer. Review closing balances after new credit sales and payments, compare accounts with credit limits, and group outstanding balances by overdue age to prioritize follow-up.

## Run locally

```bash
git clone https://github.com/shajeersheikh/customer-udhaar-manager.git
cd customer-udhaar-manager
```

Open `index.html` in a modern browser. No build step, package installation, account, or external connection is required.

## Input format

Enter one customer per line using five comma-separated values:

```text
Customer name, credit limit, current udhaar, new udhaar, payment received
```

Example using fictional names and amounts:

```text
Ahmed,10000,3500,1200,500
Bilal,15000,9000,2000,1000
```

## Calculation logic

```text
Closing udhaar = Current udhaar - Payment received + New udhaar
Available credit = Credit limit - Closing udhaar
```

Accounts above their credit limit are flagged for review.

Payments greater than the customer's current udhaar are rejected. This calculator does not model advance deposits or wallet balances; record only payments that settle existing outstanding credit.

## Udhaar aging input

The aging analyzer accepts one account per line:

```text
Customer label, outstanding balance (PKR), days overdue
Ahmed,4200,12
Bilal,7800,38
Sana,2500,74
Usman,1100,105
```

It summarizes balances in 0–30, 31–60, 61–90, and 90+ day buckets and identifies the oldest account. This is a manual planning aid; it does not calculate due dates from invoices or maintain a live ledger.

## Scope and limitations

- Uses browser-side calculations and synthetic examples.
- Does not save customer data or maintain a persistent customer ledger.
- Does not provide authentication, audit history, multi-user access, or payment collection.
- This is a planning utility, not a full accounting, ERP, or point-of-sale system.
- Do not enter real customer names, phone numbers, or confidential financial information.

## Related work

Part of the [Operations Lab](https://github.com/shajeersheikh/operations-lab) project family.

## Feedback

Open an issue with synthetic inputs, expected balances, and the observed output.

## License

Released under the [Apache License 2.0](LICENSE).
