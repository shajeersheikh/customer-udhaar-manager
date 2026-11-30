# Customer Udhaar & Credit Manager

A lightweight, offline retail tool for reviewing customer credit accounts. Calculate closing udhaar after new credit and received payments, compare balances with customer credit limits, and review a portfolio total.

## Run locally

Clone or download this repository and open `index.html` in a modern browser. No build step, server, account or external dependency is required.

## Account input format

Enter one customer per line, with five comma-separated values:

`Customer name, credit limit, current udhaar, new udhaar, payment received`

Example:

```text
Ahmed,10000,3500,1200,500
Bilal,15000,9000,2000,1000
```

Closing udhaar = current udhaar - payment received + new udhaar. Available credit = credit limit - closing udhaar. Accounts above their credit limit are flagged for review.

## Scope and limitations

This is a planning calculator, not a full customer database, accounting ledger or point-of-sale system. Data is processed in the browser and is not saved. Export, persistent customer records, authentication, audit history and multi-user access are not included.

Adapted from [Operations Lab](https://github.com/shajeersheikh/operations-lab). Uses simplified calculations and sample data. Apache License 2.0.
