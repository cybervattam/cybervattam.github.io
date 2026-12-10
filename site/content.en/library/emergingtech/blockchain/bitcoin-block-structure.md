---
title: 'Bitcoin Block Structure'
date: 2022-08-15
draft: false
weight: 4
tags: ["Emerging Technology","Blockchain"]
---

### <img src="/images/shared/logos/bitcoin-logo.svg" width=10% alt="Bitcoin Block Structure" loading="lazy"> Block Structure in the Bitcoin Blockchain

<br>

* Block Header (an 80-byte serialized structure)
    - Version - the version of the current block format (4 bytes)
    - Hash of the previous block (32 bytes)
    - Data hash, or Merkle tree root hash (32 bytes)
    - Timestamp (4 bytes)
    - Current difficulty target (4 bytes)
    - Nonce (4 bytes)
* Block Data
    - Transaction counter
    - Transactions #1, #2, #3, ..., #n

<img src="/images/en/emergingtech/blockchain/blockchain-bitcoin-block-structure.png" width=50% alt="Bitcoin Block Structure" loading="lazy">
<br>
<br>

### Sample Bitcoin Blockchain

<br>
<br>
<img src="/images/en/emergingtech/blockchain/blockchain-bitcoin-sample-blocks.png" width=50% alt="Bitcoin Block Structure" loading="lazy">

{{< box type="note" title="Try this" >}}
[Anders Brownworth’s Blockchain Demo](https://andersbrownworth.com/blockchain/blockchain)

Change the **Data** in an early block. Compare its hash before and after the change, and observe what happens to the blocks that follow.
{{< /box >}}
