export const gaps = [
  { id: 'GAP-01', area: 'Real-Time API Stability', observed: 'Frequent API latency and connection timeouts prevent the VSDC from stamping invoices synchronously at the point of sale.', expected: 'The Certified Invoicing System (CIS) should process JSON/XML payloads with sub-second latency to prevent retail bottlenecks.', severity: 'Critical' },
  { id: 'GAP-02', area: 'Asynchronous Reconciliation', observed: 'Taxpayers parallel-uploading offline transactions face severe data reconciliation mismatches between local enterprise servers and GRA servers.', expected: 'Offline or cached transactions must sync deterministically without state corruption or duplication when connectivity is restored.', severity: 'Critical' },
  { id: 'GAP-03', area: 'Enforcement Disconnect', observed: 'GRA task forces arrest retail managers for issuing unstamped physical receipts, despite the underlying cause being documented upstream GRA API downtime.', expected: 'Enforcement mechanisms should programmatically cross-reference technical API uptime logs before executing field raids or punitive actions.', severity: 'Critical' },
  { id: 'GAP-04', area: 'Offline Fallback Rigidity', observed: 'The 24-hour regulatory limit on offline invoice transmission penalizes businesses facing prolonged ISP or power outages.', expected: 'The architecture should allow extended cryptographic offline caching with configurable transmission windows based on geographic network constraints.', severity: 'High' },
  { id: 'GAP-05', area: 'Support Infrastructure', observed: 'GRA software support teams fail to resolve enterprise-level API integration blockers in a timely manner, paralyzing business operations for months.', expected: 'A dedicated, SLA-bound technical support tier must exist for Tier 1 enterprise ERP integrations (e.g., SAP, Oracle, Microsoft Dynamics).', severity: 'High' },
  { id: 'GAP-06', area: 'Taxonomic Shift in VAT Calculation', observed: 'Legacy ERPs are hardcoded for pre-2026 cascading tax logic (21.9%). Act 1151 requires a flat 20% effective rate where levies are deductible input taxes.', expected: 'APIs and internal systems must seamlessly transition to calculating GETFund, NHIL, and VAT on the same base value without cascading effects.', severity: 'High' },
  { id: 'GAP-07', area: 'Cryptographic Key Management', observed: 'The Security Key Management Module (SKMM) requires daily initialization, introducing a single point of failure at the start of every retail business day.', expected: 'Cryptographic keys should utilize rolling token expiration and secure local enclaves rather than requiring daily manual or synchronous fetches.', severity: 'Medium' },
  { id: 'GAP-08', area: 'Technical Documentation Deficits', observed: 'Complete, comprehensive OpenAPI/Swagger documentation for all transaction types and error codes is not publicly accessible.', expected: 'Developers should have access to exhaustive schema documentation, sandbox environments, and automated testing suites without manual requests.', severity: 'Medium' },
  { id: 'GAP-09', area: 'Ecosystem Certification Opacity', observed: 'The lack of a transparent, centralized registry of Accredited Service Providers (ASPs) forces taxpayers into bespoke and risky integration efforts.', expected: 'The GRA must maintain a publicly accessible, dynamically updated registry of certified POS/ERP vendor solutions and middleware providers.', severity: 'Medium' },
  { id: 'GAP-10', area: 'Refund and Cancellation Complexity', observed: 'The JSON schema requires specific flags (REFUND_CANCELLATION, PARTIAL_REFUND) rigidly linked to exact original transaction IDs, causing cascading failures.', expected: 'The API should support idempotent return operations with flexible reference linking to prevent integration deadlocks during consumer returns.', severity: 'Low' },
];

export const sentimentData = [
  { name: 'Neutral', value: 59.02, fill: '#888888' },
  { name: 'Positive', value: 25.50, fill: '#ffffff' },
  { name: 'Negative', value: 15.48, fill: '#444444' },
];

export const taxComparisonData = [
  { name: 'Base Value', Legacy: 1000, Act1151: 1000 },
  { name: 'GETFund (2.5%)', Legacy: 25, Act1151: 25 },
  { name: 'NHIL (2.5%)', Legacy: 25, Act1151: 25 },
  { name: 'VAT (15%)', Legacy: 157.5, Act1151: 150 },
  { name: 'Total Tax', Legacy: 207.5, Act1151: 200 },
];

export const userStories = [
  { persona: 'Retail Cashier', story: 'As a retail cashier, I want the POS system to print the GRA receipt instantly...', criteria: '1. API response time < 500ms. 2. System automatically and silently falls back to offline mode if timeout exceeds 2s.', happy: 'Press pay. 3. API returns signature instantly. 4. Receipt prints with QR code.', failure: 'Press pay. 3. API times out after 2s. 4. System flags offline mode. 5. Provisional receipt prints. 6. Transaction queued for background sync.' },
  { persona: 'ERP Integrator', story: 'As an ERP integrator, I want clear, idempotent API endpoints...', criteria: '1. API accepts UUID transaction header. 2. Retrying a payload with the same UUID returns the original cached 200 OK response.', happy: '1. Send batch JSON. 2. Receive 200 OK. 3. Mark local database as synced.', failure: '1. Send batch JSON. 2. Connection drops during transmission. 3. Retry batch with same UUID. 4. GRA API recognizes UUID. 5. Receive cached 200 OK response.' },
  { persona: 'GRA Auditor', story: 'As a GRA auditor, I want to programmatically differentiate between willful tax evasion and technical API failures...', criteria: '1. Auditor app displays GRA server uptime logs. 2. Auditor app can securely query local POS failure logs.', happy: '1. Enter store. 2. Scan unstamped receipt. 3. App verifies store was in offline mode due to GRA server failure. 4. Approve compliance status.', failure: '1. Enter store. 2. Scan unstamped receipt. 3. App verifies GRA servers were 100% online and local logs show deliberate API bypass. 4. Initiate tax evasion protocol.' },
  { persona: 'SME Accountant', story: 'As an SME accountant, I want the system to automatically calculate the flat 20% effective tax rate correctly...', criteria: '1. API processes GETFund, NHIL, and VAT concurrently on the base value. 2. Output reflects 20% total liability.', happy: '1. Enter GHS 1,000 transaction. 2. Software calculates GHS 200 total tax. 3. Submit to CIS. 4. Receive clearance.', failure: '1. Enter GHS 1,000 transaction. 2. Legacy software calculates GHS 219 (cascading). 3. CIS API rejects payload for mathematical mismatch. 4. Accountant updates tax configuration matrix.' },
  { persona: 'End-Customer', story: 'As an end-customer returning a product, I want my refund processed smoothly...', criteria: '1. API allows PARTIAL_REFUND independent of strict REFUND_CANCELLATION original state deadlocks.', happy: '1. Present item for return. 2. Cashier scans original receipt. 3. POS sends PARTIAL_REFUND flag. 4. GRA clears refund instantly.', failure: '1. Present item. 2. Original invoice ID not found in GRA cache. 3. API throws 500 error. 4. POS overrides and issues manual store credit to prevent delay.' },
];

export const socialPosts = [
  { date: '2023-02-02', text: 'GRA arrests our managers but their API has been timing out all morning. How is this fair? Fix the servers first.', sentiment: 'Negative', theme: 'Enforcement Disconnect' },
  { date: '2023-02-03', text: 'We are fully compliant with E-VAT. The branch downtime was reported to GRA support weeks ago with no response.', sentiment: 'Negative', theme: 'Support Infrastructure' },
  { date: '2023-02-05', text: 'The new e-invoicing system is a great step for Ghana\'s tax base if they can just get the tech right.', sentiment: 'Positive', theme: 'System Intent' },
  { date: '2023-04-12', text: 'Our POS system cannot fetch the daily key from SKMM. Customers are waiting in line.', sentiment: 'Negative', theme: 'API Latency' },
  { date: '2023-06-18', text: 'Just successfully integrated our ERP with the GRA portal using the sandbox. Smooth process so far.', sentiment: 'Positive', theme: 'API Integration' },
  { date: '2023-08-22', text: 'Why is the 24-hour offline sync failing? We keep getting duplicate transaction errors when internet returns.', sentiment: 'Negative', theme: 'Reconciliation' },
  { date: '2023-09-10', text: 'Taskforce raided a shop near me today for non-eVAT receipts. GRA is serious this time.', sentiment: 'Neutral', theme: 'Enforcement' },
  { date: '2023-11-15', text: 'Phase 2 rollout means SMEs like us have to upgrade our software. Hoping the free GRA app works on old Windows.', sentiment: 'Neutral', theme: 'Onboarding' },
  { date: '2024-01-05', text: 'The data reconciliation between our servers and GRA is a nightmare. Logs don\'t match.', sentiment: 'Negative', theme: 'Reconciliation' },
  { date: '2024-02-14', text: 'Does anyone have the full JSON schema for the API? The Postman docs are missing the specific refund flags.', sentiment: 'Negative', theme: 'Documentation' },
  { date: '2024-03-30', text: 'GRA\'s new e-VAT system will help capture the informal sector and widen the tax net.', sentiment: 'Positive', theme: 'System Intent' },
  { date: '2024-05-21', text: 'Invited to the GRA e-VAT implementation meeting today. Let\'s see how long onboarding takes.', sentiment: 'Neutral', theme: 'Onboarding' },
  { date: '2024-07-11', text: 'The 24-hour limit is ridiculous when ISP goes down for 3 days in rural areas. Need better offline limits.', sentiment: 'Negative', theme: 'Offline Fallback' },
  { date: '2024-09-16', text: 'Happy to see 2000 more businesses onboarded. E-invoicing is the future of African digital tax.', sentiment: 'Positive', theme: 'Phased Rollout' },
  { date: '2024-11-20', text: 'Trying to process a PARTIAL_REFUND and the API throws a 500 error every time. Support is not responding.', sentiment: 'Negative', theme: 'API Errors' },
  { date: '2025-01-10', text: 'Act 1151 changes everything. We have to reprogram our ERP to stop cascading the GETFund and NHIL.', sentiment: 'Neutral', theme: 'Regulatory Change' },
  { date: '2025-02-28', text: 'The free GRA desktop app is actually pretty easy to use for a small shop.', sentiment: 'Positive', theme: 'Free Software' },
  { date: '2025-06-14', text: 'Another Friday evening peak hour, another GRA API timeout. We are switching to offline mode manually.', sentiment: 'Negative', theme: 'API Latency' },
  { date: '2025-09-01', text: 'Waiting on GRA to publish the official list of Accredited Service Providers for 2026.', sentiment: 'Neutral', theme: 'Certification Ecosystem' },
  { date: '2025-12-15', text: 'Ready for the 20% flat rate calculation. Good riddance to the COVID levy.', sentiment: 'Positive', theme: 'Regulatory Change' },
];

export const vendorEcosystem = [
  { name: 'Webhuk ERP', url: 'https://www.scribd.com/document/981376544/', status: 'Active Integration', notes: 'Provides automated VSDC communication, JSON/XML data exchange, and offline fallback mode caching specifically updated for 2026 GRA reforms.' },
  { name: 'GAAP Unity POS', url: 'https://docs.gaapunity.app/', status: 'Active Integration', notes: 'Recently updated to resolve e-VAT payload mismatch issues where local invoice numbers did not match GRA till slips.' },
  { name: 'Ishyiga', url: 'https://documenter.getpostman.com/view/20074551/', status: 'Active Integration', notes: 'Technical API documentation explicitly lists Ishyiga VCIS/VSDC connecting to GRA test and production environments.' },
  { name: 'GRA Free Software', url: 'https://gra.gov.gh/e-services/e-vat/', status: 'Official First-Party', notes: 'Web, Desktop, and Android application provided and certified directly by the GRA for SME use.' },
];
