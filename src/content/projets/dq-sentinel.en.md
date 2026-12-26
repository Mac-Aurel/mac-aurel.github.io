---
tags: [Python, SAP ECC, INSEE API, Similarity scoring]
---

France Boissons works with tens of thousands of business partners in SAP. Some have closed, others are duplicated or badly filled in, and nobody can review them by hand.

I designed DQ Sentinel, a data quality pipeline that goes through **47,000 partners**. It checks them against INSEE, the French company register, and computes a similarity score to flag doubtful records.

**Result:** over 1,100 closed companies found.
