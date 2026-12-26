---
tags: [Python, INSEE and Eurostat APIs, Tests and CI]
---

During a TV debate, figures come one after another and nobody has time to check them. zetruth aims to do it, using only official sources such as INSEE and Eurostat.

My design choices:

- **Figures are compared by code**, never by a language model.
- **Six verdicts** instead of true or false, including “misleading” and “unverifiable”.
- **Everything can be replayed**: each verdict keeps a record of its sources and rules.
- **The same method for everyone**, whatever their politics.

**Status:** the first version works offline, on transcripts of past debates, to validate the method.
