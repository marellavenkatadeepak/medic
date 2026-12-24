# MediChain AI research and prototype

**MediChain AI: Post-Quantum Security in Decentralized Health Records**

**Accepted at the 5th International Conference on Data, Decision and Systems (ICDDS 2026).** [Official conference list](https://ieeecsbangalorechapter.github.io/icdds/accepted-papers.html) · [Exact entry in the organizer’s records](https://github.com/ieeecsbangalorechapter/icdds/blob/63554f1547be34b39e7989a938b38ea5022c9c9b/data/accepted-papers-data.js#L116-L117)

The manuscript lists Shreeharsha, Marella Venkata Deepak, Mujawar Zaid Siraj and Ramesh Chandra Vuppala, in that order. The organizer abbreviates the second author’s name as Marella Deepak (BMSIT).

The paper asks how a patient could grant temporary access to records during an emergency without relying on someone to revoke it later. It describes access that expires automatically, encrypted off-chain record storage and a hybrid approach to protecting record keys. These are research claims. The prototype review below covers only the code in this repository.

This repository demonstrates parts of a health-record workflow with synthetic data. The paper's title describes its research topic. The contract alone establishes neither post-quantum protection nor clinical accuracy.

## How to review the prototype

Read [MediChainRecords.sol](blockchain/contracts/MediChainRecords.sol) alongside the following local demonstration. Use two development wallets, a disposable chain, a synthetic digest and a fictional metadata identifier. Keep real patient data and private keys out of the repository and chain.

| Demonstration | Observable outcome | Limit |
| --- | --- | --- |
| Store a synthetic record | RecordStored includes the ID and submitting address | A digest does not authenticate clinical content |
| Grant access to a second wallet | hasAccess reports true for the granted wallet | A wallet address establishes no medical qualification |
| Revoke the grant | hasAccess returns false for the second wallet | Revocation cannot recall previously copied data |
| Record emergency access | EmergencyAccess is emitted | The event alone does not grant permanent permission |

Treat chain metadata as public. Keep protected content off chain and require separately verified access policies before considering any real deployment. The existing [MediMatch tests](blockchain/test/MediMatch.test.ts) exercise separate token and study contracts. Add dedicated tests for these record transitions before claiming automated coverage.
