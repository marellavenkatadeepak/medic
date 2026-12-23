# MediChain AI research and prototype

**MediChain AI: Post-Quantum Security in Decentralized Health Records** was accepted at ICDDS'26 according to the project contributor. Publication, proceedings and DOI remain unverified. Add a publisher link only after confirming the author list and title.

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
