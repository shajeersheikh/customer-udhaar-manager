<div align="center">

# Customer Udhaar & Credit Manager

**A lightweight way to review customer credit balances and available limits.**

![License](https://img.shields.io/badge/License-Apache--2.0-34d399?style=for-the-badge)
![Runtime](https://img.shields.io/badge/Runtime-Browser-111827?style=for-the-badge)
![Data](https://img.shields.io/badge/Data-Synthetic-0f766e?style=for-the-badge)

</div>

---

## Overview

This offline browser tool helps review customer credit accounts by calculating closing udhaar after new credit sales and received payments, comparing balances with credit limits, and summarising the portfolio.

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
