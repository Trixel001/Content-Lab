# External Asset APIs: Technical, Pricing, and Licensing Analysis (Unsplash, Pexels, Freepik, The Noun Project, Icons8, Freesound, The Met Museum)

## Executive Summary

This report evaluates seven widely used external asset APIs across images, icons, audio, and museum collections, with a focus on technical integration, pricing and free-tier scope, licensing and commercial use, and the operational constraints that matter for engineering leaders and product teams. The APIs covered are: Unsplash, Pexels, Freepik, The Noun Project, Icons8, Freesound, and The Metropolitan Museum of Art (The Met).

Key findings:
- Authentication and access models vary significantly. Pexels, Icons8, and The Noun Project rely on API keys; Unsplash supports both key-based and OAuth2 flows; Freesound offers both token and OAuth2; The Met requires no authentication; Freepik uses API keys and supports usage-based billing and the x402 crypto payment model. These differences have direct implications for security posture, user login flows, and the ability to call write-sensitive endpoints such as uploads or user data modification.[^2][^7][^9][^12][^18][^20][^25]
- Free-tier realities diverge sharply. Pexels offers a generous default of 200 requests/hour and 20,000/month, with a path to higher or unlimited requests at no cost if attribution and usage guidelines are met. Unsplash’s demo mode defaults to 50 requests/hour; production status may remove some limits, but teams must adhere to API terms and image usage requirements, including attribution and download tracking. The Met is open-access with no authentication and a high throughput ceiling (80 requests/second). Freepik provides 5 EUR in free credits on a pay-per-usage basis; precise numeric rate limits are not documented on the landing pages. Icons8 API has no free tier; the lowest plan is $15/month with explicit download and “other call” quotas. The Noun Project’s API page and pricing suggest a “free to start” approach and paid tiers; exact quotas and numeric rate limits are not captured in the extracted materials. Freesound’s documentation confirms OAuth2 and token auth but does not specify rate limits in the extracted content.[^2][^4][^5][^6][^7][^18][^20][^25][^12][^13][^14][^31][^32][^33]
- Licensing and commercial usage terms are nuanced. Pexels content is free for commercial use with attribution best practice and restrictions against replicating core Pexels functionality. Unsplash content is governed by the Unsplash License and API Terms, which require attribution and mandate practices such as hotlinking image URLs and triggering downloads for analytics and photographer credit. The Met’s open access data and public-domain images are available under CC0 with no attribution required, enabling unrestricted commercial use. Freepik’s API Terms govern usage of AI endpoints and stock content; details should be confirmed in the full terms. The Noun Project and Icons8 both enforce licensing restrictions through their API licenses (e.g., prohibitions on sublicensing, reselling content as standalone files, and caching), which materially constrain redistribution-heavy use cases.[^3][^21][^22][^23][^24][^28][^15][^16][^30][^34][^35]
- Rate limits and quotas affect architectural choices. Pexels exposes explicit monthly and hourly limits and returns rate-limit headers on success. Unsplash documents demo vs. production modes and per-page constraints. The Met specifies a throughput limit (80 requests/second) suitable for large collection scans when properly paginated. Freesound and Icons8 plan usage around monthly quotas (Freesound rate limits unspecified in extracted docs; Icons8 uses monthly quotas and overage fees). Freepik’s documentation references a rate limiting page, but the extracted content lacks numeric thresholds, so designs should incorporate backoff and budget controls.[^2][^7][^18][^25][^20][^26]

Top recommendations:
- Prototype using truly open resources where licensing clarity and throughput are essential (The Met for public-domain artwork metadata and images; Pexels for stock photos/videos under its permissive terms). Production scale-up will demand careful attention to quotas and terms: Pexels higher/ unlimited requests (with attribution), Unsplash production status, and cost planning for Freepik and Icons8. For icon libraries, respect licensing constraints—particularly against content redistribution, sublicensing, and caching—codified by The Noun Project and Icons8.[^2][^5][^6][^18][^25][^28][^30][^34][^35]
- Implement unified integration safeguards: per-provider credential vaulting, request throttling and backoff keyed to rate-limit headers (where exposed), structured pagination, local caching with license-aware TTLs, and observability for error codes and quota consumption. For OAuth2-enabled APIs (Unsplash, Freesound), plan secure token storage, rotation, and revocation handling.[^2][^7][^18][^32]
- Align governance with provider terms: enforce attribution for Pexels and Unsplash, CC0 practices for The Met, and stricter redistribution controls for Icons8 and The Noun Project. Budget for Icons8 overage fees and Freepik usage-based billing; set monthly budgets and alerts to avoid cost surprises. Ensure Unsplash download tracking, hotlinking, and compliance with API guidelines to avoid access revocation.[^3][^6][^22][^23][^24][^25][^30][^34][^35]

## Scope, Methodology, and Source Notes

This analysis covers seven external asset APIs across images, icons, audio, and museum open access:
- Unsplash (photo discovery and management)
- Pexels (photo and video)
- Freepik (AI generation/editing, stock resources)
- The Noun Project (icons)
- Icons8 (icons, illustrations, photos, music, AI utilities)
- Freesound (sound effects and audio data)
- The Metropolitan Museum of Art (The Met) (collection metadata and public-domain images)

Methodology:
- We reviewed official documentation, help center articles, terms, and pricing pages, extracting endpoint categories, authentication flows, rate limits and quotas, pricing models, and licensing terms. We prioritized primary sources and official docs, consolidating details across provider pages and noting any uncertainties.[^1][^2][^7][^9][^12][^18][^20][^25][^28]
- Where the extracted content lacked numeric or granular detail (e.g., exact rate limits for Freesound; per-second limits for Freepik; The Noun Project’s precise quotas), we explicitly mark these as information gaps in the “Source Notes and Caveats” section and flag them in the relevant comparative tables.

Source notes and caveats:
- Freepik: Numeric rate limits are referenced via a rate limiting page, but the extracted content does not include specific thresholds; only usage-based pricing and free credits are confirmed.[^9][^10][^11]
- The Noun Project: Pricing and API access are indicated as “free to start” with paid tiers; numeric rate limits are not captured in the extracted documentation index and pricing summary.[^12][^13][^14]
- Icons8: Monthly quotas and overage fees are clear; explicit per-second/minute rate limits are not provided.[^20]
- Freesound: Authentication and flows are documented; numeric rate limits are not present in the extracted content.[^18][^19]
- Unsplash: Demo mode limit is documented; production limits and any technology fee applicability are subject to provider evaluation.[^7][^8]

## Comparative Overview: Access, Pricing, and Licensing at a Glance

To orient engineering and product decisions, Table 1 summarizes the core attributes of each API—authentication model, free access posture, rate limits or quotas, pricing model, licensing/commercial usage highlights, and attribution posture. This view surfaces immediate integration constraints and cost drivers before deep dives into individual APIs.

Table 1. Cross-API comparison (authentication, free tier, rate limits, pricing, licensing, attribution)

| API | Authentication | Free Access | Rate Limits/Quotas | Pricing Model | Licensing/Commercial Usage Highlights | Attribution |
|---|---|---|---|---|---|---|
| Unsplash | API key (Bearer) and OAuth2 with scopes (read/write) | Demo mode free; production access available | Demo: 50 requests/hour; production limits set by provider | Free API; technology fee may apply for certain businesses | Unsplash License and API Terms govern usage; sublicensing requires prior written consent; strict hotlinking and download tracking | Required; photographer link-back and attribution to Unsplash per guidelines |
| Pexels | API key (Authorization header) | Free; higher/unlimited requests available upon request | Default: 200 requests/hour; 20,000/month; rate-limit headers provided | Free; no fee for higher limits subject to attribution and guidelines | Free for commercial use; prohibits replicating core Pexels functionality; abuse leads to termination | Attribution to Pexels and photographer credit recommended |
| Freepik | API key | 5 EUR free credits (usage-based billing) | Numeric rate limits not provided on landing pages | Pay-per-usage; monthly billing; budget up to 5,000 EUR/month; enterprise options | Terms of Use govern API services; confirm constraints per endpoint | Not specified on extracted pages |
| The Noun Project | API key | “Free to start” indicated; paid tiers exist | Not captured in extracted docs | Paid tiers; contact sales; pricing page indicates upgrade anytime | Licensing and “Unacceptable Uses” apply; redistribution constrained | Not specified on extracted pages |
| Icons8 | API key | No free tier | Monthly quotas for downloads and “other calls”; overage fees apply | Plan-based monthly pricing (Basic to Enterprise); 20% yearly discount | API license prohibits sublicensing, reselling as standalone, caching; AI tools misuse restricted | Not specified on extracted pages |
| Freesound | Token and OAuth2 | Free API; rate limits not specified | Not captured in extracted docs | Free API; licensing for commercial usage may be required | Terms of use govern usage; Creative Commons variations per sound | Not specified on extracted pages |
| The Met Museum | None (no authentication) | Open access | 80 requests/second throughput limit | Free | CC0 for data and public-domain images; unrestricted commercial/noncommercial use | CC0 does not require attribution (good practice recommended) |

The primary integration implications are threefold. First, API key–based access is simpler to implement but places responsibility on teams to secure and rotate credentials. OAuth2 enables user login and access to write-sensitive resources, which is valuable for platforms requiring user-generated contributions or private data scopes; it also requires secure token lifecycle management and revocation handling. Second, free tiers differ in both scope and sustainability: Pexels offers a clear path to higher limits without fees, whereas Icons8 begins with paid plans and explicit quotas. Third, licensing posture directly shapes product strategy: CC0 data and public-domain images (The Met) enable flexible reuse with minimal compliance overhead; icon libraries (The Noun Project, Icons8) enforce strict redistribution controls; photo platforms (Unsplash, Pexels) require attribution and, in Unsplash’s case, strict adherence to hotlinking and download tracking.[^2][^3][^4][^5][^6][^7][^18][^20][^21][^22][^23][^24][^25][^28][^30][^34][^35]

## API Deep Dives

### Unsplash API

Overview and endpoint structure. Unsplash’s API is versioned (v1) and follows RESTful conventions, supporting GET, POST, PUT, and DELETE. JSON is the response format. Paginated endpoints return default 10 items per page (max 30), and responses include pagination headers such as X-Per-Page, X-Total, and Link for navigation. The platform offers editorial feeds, user data, photos, collections, topics, and search endpoints, with image URLs delivered via Imgix. Dynamic image manipulation parameters (e.g., width, height, crop, format, quality) allow client-side optimization. All photo objects include a BlurHash string for blurred previews.[^1][^23]

Authentication. Two paths are supported: API key (Bearer token) and OAuth2. OAuth2 supports scopes such as read_user, write_user, write_photos, and write_collections, enabling operations like updating a photo, creating or modifying collections, and accessing private collections. Unsplash also supports dynamic client registration per RFC 7591 for OAuth clients.[^7]

Rate limits and quotas. Demo mode defaults to 50 requests per hour. Production status and any higher limits are subject to provider approval and adherence to the API Terms. Deprecation policies guarantee at least three weeks’ notice for documented fields/endpoints via changelog and warning headers, aiding change management.[^7][^8]

Pricing and terms. The API is free, but Unsplash may charge a technology fee to certain businesses, especially those heavily interacting with the API; negotiated fees can be a condition for continued use. Teams must manage costs by monitoring usage and evaluating fee implications for scale use cases.[^6]

Licensing and compliance. Image usage is governed by the Unsplash License and API Terms, which require attribution each time an image is displayed, including a link back to the photographer’s profile. Sublicensing requires prior written consent. Developers must hotlink image URLs and trigger download events to report views and ensure photographer credit. These requirements are integral to API compliance and access continuity.[^3][^22][^23][^24]

Integration requirements and SDKs. The official JavaScript SDK (unsplash-js) is available, and Imgix’s URL API parameters enable on-the-fly image transformations. Teams should centralize photo retrieval behind a service that enforces hotlinking, preserves the ixid parameter for reporting, and manages pagination consistently across endpoints.[^27][^23][^1]

Table 2. Selected Unsplash endpoints by category

| Category | Endpoint | Method | Notes |
|---|---|---|---|
| Photos | /photos | GET | Editorial feed page |
| Photos | /photos/:id | GET | Retrieve a single photo |
| Photos | /photos/random | GET | Random photo(s) with filters (count up to 30) |
| Photos | /photos/:id/download | POST | Track download event |
| Search | /search/photos | GET | Query-based photo search with filters |
| Users | /users/:username | GET | Public user details |
| Users | /users/:username/photos | GET | User uploads with ordering and stats options |
| Collections | /collections | GET | List of collections |
| Collections | /collections/:id/photos | GET | Retrieve collection photos |
| Topics | /topics/:id_or_slug | GET | Topic details |
| Topics | /topics/:id_or_slug/photos | GET | Topic’s photos |

This endpoint landscape supports both discovery (editorial and search) and user-centric workflows (collections, likes, and private data with OAuth2 scopes). The download event endpoint is critical for compliance, ensuring attribution and photographer analytics.[^1][^24]

Table 3. Unsplash authentication flows and scopes

| Flow | Mechanism | Typical Use Cases | Scope Examples |
|---|---|---|---|
| API Key | Authorization: Bearer {key} | Server-to-server reads, simple integrations | N/A |
| OAuth2 | Authorization Code Grant | User login, write operations, private collections | read_user, write_user, write_photos, write_collections |

OAuth2 adds operational complexity (token lifetimes, refresh, revocation) but unlocks write operations and private resources. Teams should standardize token handling and scope assignment per application feature set.[^7]

### Pexels API

Overview. Pexels provides a RESTful JSON API for photos and videos, with endpoints for search, curated/editorial feeds, and collections. Pagination defaults to 15 items per page (max 80), with page and per_page parameters. Responses include pagination metadata and explicit rate-limit headers on successful responses. Collections include featured and user-owned sets; collections management occurs via the website/apps rather than the API.[^2]

Authentication. API keys are issued upon account creation and must be included in the Authorization header for all requests.[^2]

Rate limits and higher limits. Default limits are 200 requests per hour and 20,000 per month. Pexels encourages developers to contact the team for higher limits; “unlimited requests” are available for free if the platform can demonstrate and show acceptable attribution. Pexels emphasizes attribution best practices and prohibits attempts to work around limits; abuse leads to termination of API access.[^2][^4][^5][^6]

Pricing. The API is free, including paths to higher limits at no cost subject to attribution and guidelines.[^4][^6]

Licensing and commercial usage. All photos and videos are free for commercial use, subject to Pexels guidelines. Attribution to Pexels is recommended, and photographer credit is encouraged when feasible. The API prohibits replicating core Pexels functionality (e.g., building a wallpaper app that re-hosts content), which is material for product strategy and compliance.[^3]

Integration. The API exposes rich photo and video fields, including multiple image renditions (src object) and video files with quality and fps attributes, plus orientation and locale filters. Rate-limit headers enable programmatic throttle control. Official SDKs exist for Ruby, JavaScript, and .NET.[^2]

Table 4. Pexels endpoints (photos, videos, collections)

| Area | Endpoint | Method | Notes |
|---|---|---|---|
| Photos | /v1/search | GET | Query, orientation, size, color, locale filters |
| Photos | /v1/curated | GET | Editorially curated feed |
| Photos | /v1/photos/:id | GET | Retrieve a single photo |
| Videos | /videos/search | GET | Query-based search with orientation, size, locale |
| Videos | /videos/popular | GET | Trending videos with min/max dimension and duration filters |
| Videos | /videos/videos/:id | GET | Retrieve a single video |
| Collections | /v1/collections/featured | GET | Featured collections |
| Collections | /v1/collections | GET | User’s collections (auth required) |
| Collections | /v1/collections/:id | GET | Media within a collection (type and sort filters) |

Table 5. Pexels rate-limit headers and usage

| Header | Meaning | Notes |
|---|---|---|
| X-Ratelimit-Limit | Total request limit for the monthly period | Only on 2xx responses |
| X-Ratelimit-Remaining | Requests remaining in current period | Only on 2xx responses |
| X-Ratelimit-Reset | UNIX timestamp when monthly period resets | Only on 2xx responses |

These headers enable dynamic throttling and budget-aware retries, preventing 429 responses and ensuring compliance with Pexels’ abuse policy.[^2]

### Freepik API

Overview. Freepik provides a broad suite of APIs, including AI image generation and editing, video generation, icon generation, a stock content API, and supporting endpoints such as classifier and sound effects. Documentation emphasizes LLM-friendly formats and quickstart guidance.[^9]

Authentication. API keys are required in request headers. Webhooks and rate-limit documentation are available in the developer hub.[^11]

Pricing and billing. Freepik uses a pay-per-usage model with no upfront fees or commitments. New users receive 5 EUR in free credits. Billing is monthly, and teams can set a budget up to 5,000 EUR/month via the dashboard. For usage exceeding this threshold, enterprise plans offer custom rate limits, volume discounts, and dedicated support. Freepik also supports x402 crypto payments for select AI endpoints, enabling decentralized settlement of usage charges.[^10][^25]

Cost examples (for planning): AI image generation using Classic Fast is priced at 0.004 EUR per image; higher-end models vary (e.g., Flux Dev at 0.01 EUR/image; Pro 1.1 at 0.036 EUR/image; Google Imagen 3 at 0.04 EUR/image; Seedream v3/v4 at 0.027 EUR/image). These unit economics help teams budget for pilot runs and production scale.[^10]

Terms of use. API services are governed by Freepik’s Terms of Use, which define permissible use, licensing, and commercial constraints. Teams should confirm specific endpoint licensing and usage rules in the full Terms.[^26]

Rate limits. Numeric thresholds are referenced via a rate limiting documentation page, but the extracted content does not include specific values. Integrations should implement robust backoff, budget caps, and webhook-based handling where applicable.[^9][^10]

Table 6. Freepik API families and example operations

| API Family | Example Operation | Notes |
|---|---|---|
| AI Image Generator | Text-to-image (e.g., Classic Fast, Flux, Mystic, Google Imagen 3) | Unit pricing per image varies by model |
| AI Image Editing | Upscaler, relight, transform | Usage-based billing |
| AI Video Generator | Image-to-video (Kling v2) | Custom motion effects |
| Icon Generation | Generate icons from prompts | Style controls vary |
| Classifier | Detect AI-generated content | Quality tiers vary |
| Stock Content | Access vectors, photos, icons, templates | Coverage across 200M+ resources |
| Supporting APIs | Lip Sync, Image-to-Prompt, Improve Prompt, Sound Effects | Availability per docs |

Table 7. Freepik pricing snapshots and budget planning

| Operation | Unit Cost (EUR) | Approx. Images/Operations per 5 EUR |
|---|---|---|
| Classic Fast (AI Image Generator) | 0.004 | ~1250 |
| Flux Dev | 0.01 | ~500 |
| Flux Pro 1.1 | 0.036 | ~138 |
| Google Imagen 3 | 0.04 | ~125 |
| Seedream v3/v4 | 0.027 | ~185 |
| LoRAs Training (styles, medium quality) | 1.15 | ~4 |
| LoRAs Training (characters, high quality) | 1.15 | ~4 |

These unit economics allow product teams to forecast costs for common workloads and set dashboard budgets accordingly. Enterprise usage beyond 5,000 EUR/month can be negotiated with custom rate limits and pricing.[^10][^25]

### The Noun Project API

Overview and endpoints. The Noun Project provides an Icon API that delivers PNG and vector icon assets, with documentation sections covering blacklist, usage, icon, collection, and autocomplete. The API exposes metadata and style filtering, enabling consistent iconography across applications.[^12]

Authentication. Access begins with API key creation under a Noun Project account (including Playground accounts). Authentication and request-making guidance is provided in the documentation.[^13]

Rate limits. Numeric rate limits are not specified in the extracted content. Integrations should assume quota constraints and implement caching and backoff consistent with provider feedback.[^12]

Pricing. The pricing page and API overview suggest a “free to start” model with paid plans for higher volumes. Teams should confirm plan specifics and quotas with the provider for production scale-up.[^14]

Licensing and unacceptable uses. The API license and documentation sections reference unacceptable uses and licensing constraints. Redistribution and sublicensing are constrained, and teams should consult the full license before building products that repackage icon content at scale.[^12]

SDKs and samples. Sample code references are included in the docs; while community wrappers exist, official SDK references are limited in the extracted pages.[^12]

Table 8. The Noun Project endpoint categories and formats

| Category | Function | Formats |
|---|---|---|
| Icon | Retrieve icons (metadata, style filtering) | SVG, PNG (as per documentation sections) |
| Collection | Access collections | SVG, PNG |
| Autocomplete | Search and suggest icon terms | JSON metadata |
| Blacklist | Filtering for unacceptable uses | Policy enforcement metadata |
| Usage | Reporting and compliance metrics | JSON metadata |

### Icons8 API

Overview. Icons8 offers multiple API services: Icons, Photos, Music, Illustrations, and AI utilities (Smart Upscaler and Background Remover). The APIs are modern REST endpoints with token authentication.[^28]

Authentication. Access is via API key obtained from the provider.[^28]

Rate limits and quotas. Plans define monthly quotas for “downloads” and “other calls” with overage charges. No free tier is mentioned; the lowest plan is $15/month. Overages are priced per additional download and per additional “other call.”[^20]

Pricing. Monthly plans range from Basic ($15) to Enterprise (starting from $2,000), with yearly billing discounts (20%). Download quotas scale from 100/month (Basic) to 100,000/month (Enterprise), and “other calls” quotas scale accordingly.[^20]

Licensing and usage restrictions. The API license prohibits sublicensing, reselling content as standalone files, and caching; AI tool misuse is disallowed (e.g., disinformation or document forgery). These constraints significantly impact product designs that might otherwise redistribute assets or maintain large offline caches.[^30][^35]

Operational guidance. Engineers should architect around monthly quotas—tracking consumption per endpoint family—and avoid caching to stay compliant. For high-volume workloads, plan overage costs and consider consolidating requests to minimize “other calls.”[^20][^30][^35]

Table 9. Icons8 plan tiers (monthly quotas and overage)

| Plan | Price/Month | Downloads Included | Other Calls Included | Overage Cost (Download) | Overage Cost (Other Call) |
|---|---|---|---|---|---|
| Basic | $15 | 100 | 250 | $0.20 | $0.001 |
| Startup | $250 | 1,000 | 5,000 | $0.05 | $0.001 |
| Growth | $400 | 10,000 | 50,000 | $0.03 | $0.001 |
| Enterprise | From $2,000 | 100,000 | 500,000 | $0.01 | $0.001 |

Table 10. Icons8 services and quota implications

| Service | Typical Use | Quota Considerations |
|---|---|---|
| Icons | UI iconography retrieval | Counts as downloads when fetching assets; style queries count as “other calls” |
| Photos | Studio-shot imagery | Similar download vs. query distinction applies |
| Music | Streaming-licensed tracks | Streaming metadata calls count as “other calls” |
| Illustrations | Vector assets | Download and query distinction applies |
| AI Utilities (Upscaler, Background Remover) | Image enhancement | Calls counted as “other calls”; AI misuse prohibited |

### Freesound API

Overview. Freesound’s APIv2 enables browsing, searching, and retrieving information on users, packs, and sounds, including content analysis features, similar-sound discovery, and user interactions (upload, comment, rate, bookmark). APIv1 is end-of-life.[^18]

Authentication. Two strategies are supported: token-based authentication and OAuth2. Token auth is simplest for read-only use cases. OAuth2 enables user login and access to write endpoints (upload, comment, etc.). Authorization code lifetime is 10 minutes; access tokens last 24 hours and can be refreshed via refresh tokens. All OAuth requests must use HTTPS.[^32]

Rate limits. Numeric rate limits are not captured in the extracted documentation; teams should design for dynamic throttling, graceful retries, and provider feedback in absence of explicit thresholds.[^18]

Terms of use and licensing. The API Terms of Use govern usage. Since Freesound hosts Creative Commons–licensed content, each sound may have distinct licensing terms; teams must check per-sound licenses before commercial use and ensure compliance with attribution and usage restrictions.[^33]

Client libraries. Official client libraries are referenced in the documentation, reducing integration effort and providing patterns for authentication and calls.[^31]

Table 11. Freesound authentication flows

| Flow | Mechanism | Lifetime | Usage |
|---|---|---|---|
| Token | Authorization: Token {API key} | N/A | Read-only operations |
| OAuth2 (Authorization Code) | /apiv2/oauth2/authorize → /apiv2/oauth2/access_token | Code: 10 minutes; Access token: 24 hours; Refresh token: issued with access token | User login and write operations (upload, comment, rate, bookmark) |

Table 12. Freesound resources and capabilities

| Category | Capabilities |
|---|---|
| Search resources | Text and advanced queries combining metadata and analysis |
| Sound resources | Retrieve sound info, content features, and similar sounds |
| User resources | Profile, contributions, and interactions |
| Pack resources | Curated sets of sounds |
| Analysis | Automatically extracted audio features |

### The Met Museum Collection API

Overview. The Met’s Collection API is a RESTful web service returning JSON data with public-domain images in JPEG. It provides access to object metadata, departments, and search across rich filters, enabling scalable integration of museum collection data. No authentication is required.[^25]

Rate limits and throughput. The service allows up to 80 requests per second, which supports large-scale ingestion when requests are paginated and filtered appropriately.[^25]

Licensing. The Met’s Open Access program releases select datasets and public-domain images under Creative Commons Zero (CC0), allowing unrestricted commercial and noncommercial use without permission or fee. While CC0 does not require attribution, it is considered good practice for transparency and provenance.[^28]

Endpoints and filters. The Objects endpoint returns a list of all valid object IDs, optionally filtered by metadataDate and departmentIds. The Object endpoint returns comprehensive fields for a specific object, including isPublicDomain, primaryImage, measurements, constituents, and more. The Departments endpoint lists curatorial departments. The Search endpoint supports filters such as title, tags, isHighlight, isOnView, medium, hasImages, geoLocation, and date ranges.[^25]

Table 13. The Met endpoints and key filters

| Endpoint | Purpose | Key Filters/Parameters |
|---|---|---|
| /public/collection/v1/objects | List of object IDs | metadataDate, departmentIds (pipe-delimited) |
| /public/collection/v1/objects/{objectID} | Detailed object record | N/A (objectID required) |
| /public/collection/v1/departments | List of departments | N/A |
| /public/collection/v1/search | Search object IDs by criteria | q, title, tags, isHighlight, isOnView, departmentId, medium, hasImages, geoLocation, dateBegin/dateEnd |

Table 14. Representative object record fields

| Field | Description |
|---|---|
| objectID | Unique identifier |
| isPublicDomain | Indicates public-domain status |
| primaryImage / primaryImageSmall | URLs to JPEG images |
| additionalImages | Array of JPEG URLs |
| constituents | Artist/culture info with roles and ULAN/Wikidata URLs |
| measurements | Structured size and weight data |
| medium / dimensions | Materials and size descriptors |
| creditLine | Acquisition acknowledgment |
| tags | Subject keyword tags and AAT URLs |
| isHighlight | Flags important works |
| objectURL / linkResource | Object page links |

The breadth of metadata and permissive licensing make The Met API highly suitable for data enrichment, educational products, and commercial applications that benefit from public-domain imagery, provided that teams leverage the 80 RPS ceiling responsibly through pagination and caching strategies.[^25][^28]

## Integration Architecture and Best Practices

Unified integration blueprint. Despite varied authentication models and quotas, asset APIs benefit from common patterns:
- Credential management: Vault API keys and OAuth2 client secrets; enforce least privilege and rotate credentials periodically. For OAuth2, store access and refresh tokens securely and handle revocation by monitoring provider responses.
- Transport and pagination: Standardize pagination utilities keyed to provider specifics (e.g., per_page and page for Pexels; per_page with headers for Unsplash; objectIDs arrays for The Met search). Avoid deep client-side loops; implement server-side pagination with capped batch sizes to stay within per-page limits.
- Caching strategy: Respect provider licensing and terms regarding caching. For The Met (CC0), caching is generally acceptable; for Icons8 and The Noun Project, caching restrictions are strict, so prefer on-demand retrieval or short-lived caches where allowed. For Unsplash, hotlinking is mandatory—caching the raw asset may breach terms.
- Rate limit handling: For Pexels, use X-Ratelimit-* headers to dynamically throttle and schedule retries around reset windows. For The Met, design for 80 RPS bursts with queues and backpressure. For Unsplash, treat demo mode as a hard throttle and plan for production approval workflows. For Freepik and Icons8, implement monthly budget and quota monitoring, with alerts on “other calls” and download counts to avoid overage charges.
- Image handling: Where dynamic image URLs exist (Unsplash via Imgix), use URL parameters to optimize delivery (format, quality, DPR). Preserve tracking parameters (e.g., ixid) in Unsplash image URLs for compliance. For The Met, store objectURL and primaryImageSmall for thumbnails and fetch high-resolution images only when needed.
- Observability: Track HTTP status codes (401, 403, 429), rate-limit headers, and error payloads. Emit metrics for quota consumption (e.g., Pexels monthly remaining; Icons8 downloads vs. other calls) and budget spend (Freepik monthly costs).
- Compliance enforcement: Embed attribution links and photographer credit into UI templates for Pexels and Unsplash. Build automated checks for hotlinking and download triggers (Unsplash) and ensure per-sound license checks for Freesound content before commercial deployment.[^2][^7][^18][^25][^30]

Table 15. Cross-API authentication patterns and lifecycle considerations

| Provider | Auth Pattern | Lifecycle Considerations |
|---|---|---|
| Unsplash | API key and OAuth2 (scoped) | Manage Bearer tokens; OAuth2 scopes for write; secure RFC 7591 dynamic client registration if used |
| Pexels | API key | Key rotation and header injection; monitor rate-limit headers |
| Freepik | API key | Budget caps; webhook-based processing where applicable; x402 crypto payments option |
| The Noun Project | API key | Confirm quotas; implement style filtering to reduce calls |
| Icons8 | API key | Quota monitoring for downloads vs. other calls; no caching per license |
| Freesound | Token and OAuth2 | Handle authorization code (10 min), access token (24 hours), and refresh tokens; HTTPS required |
| The Met | None | No auth; rely on throughput controls and pagination |

Table 16. Cross-API rate-limit and quota strategies

| Provider | Strategy |
|---|---|
| Pexels | Header-driven throttling; schedule retries around reset timestamps |
| Unsplash | Demo throttle (50/hour); plan for production status; paginate and batch requests |
| Freepik | Budget-based throttling; backoff pending provider numeric thresholds |
| The Noun Project | Assume quotas; backoff and style filtering to minimize calls |
| Icons8 | Monthly quota tracking; avoid caching; account for overage fees |
| Freesound | Unknown numeric limits; implement generic backoff and provider feedback |
| The Met | 80 RPS ceiling; queueing and batch processing for large scans |

## Licensing and Commercial Usage Compliance

Pexels. Photos and videos are free for commercial use under Pexels guidelines. Attribution to Pexels is recommended; photographer credit is encouraged when practical. Prohibited actions include replicating core Pexels functionality and attempting to work around rate limits; abuse results in API access termination.[^2][^3]

Unsplash. Image usage is governed by the Unsplash License and API Terms. Attribution is required each time an image is displayed, including a link to the photographer’s profile. Sublicensing requires prior written consent. Developers must hotlink image URLs and trigger downloads to enable tracking and photographer credit; failing to comply can result in access revocation.[^3][^22][^23][^24]

Freepik. API services are governed by the Terms of Use, which define permitted and restricted uses. Teams should confirm licensing for stock content and AI endpoints, including commercial restrictions and attribution requirements, in the full Terms before deployment.[^26]

The Noun Project. The API documentation references “Unacceptable Uses” and licensing constraints. Redistribution and sublicensing are constrained, and integration must respect format and usage boundaries. Confirm specific license terms in the full API license for production use.[^12]

Icons8. The API license prohibits sublicensing, reselling content as standalone files, and caching content. AI tools must not be used for unlawful activities, including disinformation or document forgery. These constraints should drive architectural decisions to avoid content redistribution patterns.[^30][^35]

Freesound. The Terms of Use govern API usage. Sounds may carry Creative Commons licenses with varying commercial-use allowances and attribution requirements. Before commercial deployment, teams must verify per-sound licenses and ensure compliance with attribution and restrictions.[^33]

The Met. The Met’s Open Access datasets and public-domain images are released under CC0, permitting unrestricted commercial and noncommercial use without permission or fee. While attribution is not legally required, it is considered good practice.[^28]

Table 17. Licensing and commercial usage summary

| Provider | License/Terms Basis | Key Constraints |
|---|---|---|
| Pexels | Pexels guidelines | Free commercial use; attribution recommended; no replicating core functionality; no rate-limit circumvention |
| Unsplash | Unsplash License + API Terms | Attribution and link-back; hotlinking; download tracking; sublicensing requires consent |
| Freepik | Terms of Use (API services) | Confirm per-endpoint rules; pay-per-usage billing; budget constraints |
| The Noun Project | API documentation + license | “Unacceptable Uses”; redistribution/sublicensing restricted |
| Icons8 | API license | No sublicensing/reselling as standalone; no caching; AI tools lawful-use only |
| Freesound | API Terms of Use | Per-sound CC licenses; attribution varies; confirm commercial allowance |
| The Met | CC0 | Unrestricted use; attribution not required (recommended) |

## Recommendations and Decision Guide

Use-case mapping:
- Stock photos and videos: Prefer Pexels for permissive free usage, explicit rate-limit headers, and a path to higher/unlimited requests with attribution. Use Unsplash when editorial curation, collections, topics, and rich metadata are desired, but budget for potential technology fees and enforce strict compliance (hotlinking, download tracking, attribution).[^2][^3][^4][^5][^6][^22][^23][^24]
- AI generation and editing: Freepik’s usage-based pricing and 5 EUR free credits make it ideal for pilots; mature products should set monthly budgets and model-specific caps and consider x402 payments for decentralized workflows. Confirm licensing and commercial allowances in Freepik’s Terms.[^10][^25][^26]
- Icons and illustrations: The Noun Project and Icons8 both enforce strong redistribution constraints. Icons8’s clear monthly quotas and overage fees help forecast costs; The Noun Project’s “free to start” model suits prototyping but requires confirmation of quotas and paid tiers for production. In both cases, avoid caching and reselling assets as standalone files.[^12][^14][^20][^30][^34][^35]
- Sound effects: Freesound’s dual auth model supports read-only integrations via token and write-sensitive workflows via OAuth2. Verify per-sound licenses and attribution requirements before commercial launch.[^18][^32][^33]
- Museum open access: The Met’s CC0 dataset and public-domain images are ideal for enrichment and commercial use with minimal compliance friction. Architect for 80 RPS throughput using pagination and queueing.[^25][^28]

Risk mitigation:
- Compliance automation: Implement automated attribution insertion and photographer credit rendering for Pexels and Unsplash. For Unsplash, enforce download tracking per endpoint call and ensure hotlinking is preserved in client applications. Maintain per-sound license checks for Freesound.
- Cost controls: Set monthly budgets and alerts for Freepik usage; track Icons8 downloads and other calls against plan quotas and model overage scenarios. Consider pre-aggregating icon and illustration queries to minimize “other calls.”
- Scalability strategies: Batch requests and paginate carefully; prefetch metadata for The Met during off-peak windows; for Pexels, schedule batch retrieval around rate-limit reset times using X-Ratelimit-Reset. For Unsplash, plan production approval early to avoid demo throttle bottlenecks.[^2][^7][^25]

Table 18. Decision matrix: API selection by use case and constraint

| Use Case | Primary Option | Secondary Option | Key Constraints |
|---|---|---|---|
| Stock photos | Pexels | Unsplash | Pexels free with higher/unlimited upon attribution; Unsplash requires attribution, hotlinking, download tracking; potential technology fee |
| Stock videos | Pexels | — | Same as above; Pexels provides video endpoints and filters |
| AI generation | Freepik | — | Usage-based pricing; budget caps; confirm Terms for commercial usage |
| Icons/illustrations | Icons8 | The Noun Project | Quotas and overage fees (Icons8); licensing constraints against caching/reselling; confirm Noun Project quotas |
| Sound effects | Freesound | — | OAuth2 for write operations; per-sound CC licenses and attribution requirements |
| Museum open access | The Met | — | CC0; 80 RPS throughput; strong metadata and public-domain images |

## Appendices

### Appendix A: Endpoint Summaries

Table 19. Endpoint catalog by API (selected)

| API | Endpoint Category | Example Endpoints |
|---|---|---|
| Unsplash | Photos, Search, Users, Collections, Topics | /photos, /photos/:id, /photos/random, /search/photos, /users/:username, /collections/:id/photos, /topics/:id_or_slug/photos |
| Pexels | Photos, Videos, Collections | /v1/search, /v1/curated, /v1/photos/:id, /videos/search, /videos/popular, /videos/videos/:id, /v1/collections/:id |
| Freepik | AI generation/editing, Stock content, Supporting APIs | AI image generators (Classic Fast, Flux, Mystic), stock resources, classifier, lip sync, image-to-prompt |
| The Noun Project | Icons, Collections, Autocomplete, Blacklist, Usage | Icon retrieval and style filtering, collection access, autocomplete search |
| Icons8 | Icons, Photos, Music, Illustrations, AI utilities | Icons API, Photos API, Music API, Illustrations API, Smart Upscaler, Background Remover |
| Freesound | Search, Sound, User, Pack, Analysis | Text search, sound info and similar-sound, user profile, pack retrieval, content features |
| The Met | Objects, Departments, Search | /public/collection/v1/objects, /public/collection/v1/departments, /public/collection/v1/search |

### Appendix B: Rate-limit and Quota Catalog

Table 20. Rate-limits and quotas summary

| API | Rate-Limit/Quota Detail |
|---|---|
| Unsplash | Demo mode: 50 requests/hour; production limits set by provider |
| Pexels | Default: 200/hour; 20,000/month; rate-limit headers on success; path to unlimited requests with attribution |
| Freepik | Numeric thresholds not specified in extracted docs; usage-based billing with free credits and monthly budget caps |
| The Noun Project | Not specified in extracted docs |
| Icons8 | Monthly quotas for downloads and other calls; overage charges per unit; no free tier |
| Freesound | Not specified in extracted docs |
| The Met | 80 requests/second throughput limit |

### Appendix C: Pricing and Free Credits Summary

Table 21. Pricing and free credits

| API | Pricing/Free Credits |
|---|---|
| Unsplash | Free API; technology fee may apply for certain businesses |
| Pexels | Free API; higher/unlimited requests available at no cost subject to attribution/guidelines |
| Freepik | Pay-per-usage; 5 EUR free credits; monthly billing; budget up to 5,000 EUR/month; enterprise options; x402 crypto payments |
| The Noun Project | “Free to start”; paid tiers for higher volumes |
| Icons8 | Monthly plans: Basic $15, Startup $250, Growth $400, Enterprise from $2,000; 20% yearly discount; overage fees apply |
| Freesound | Free API; licensing requirements vary per sound for commercial usage |
| The Met | Free and open access under CC0 |

### Appendix D: Glossary

- Attribution: Giving credit to the content creator and platform (e.g., links to photographer profiles and platform name) when displaying images or media.
- CC0 (Creative Commons Zero): A public domain dedication that allows unrestricted use of data and images without permission or fee.
- Hotlinking: Using the original asset URL provided by the platform rather than downloading and re-hosting the asset.
- OAuth2 scopes: Permissions that determine access levels for user data and write operations.
- Quotas: Monthly or hourly limits on API calls or downloads defined by provider plans.

### Appendix E: Source Notes and Caveats

Information gaps identified during extraction:
- Freepik numeric rate limits (available in rate-limit documentation but not extracted).
- The Noun Project API rate limits and precise free-tier quotas.
- Icons8 per-minute/per-second rate limits (plans define monthly quotas and overage charges; no explicit per-second limits captured).
- Freesound numeric rate limits.
- Freepik API Terms of Use specifics for commercial usage beyond the pay-per-usage model.
- The Noun Project API license text for redistribution and sublicensing constraints.

These gaps do not prevent integration planning but require teams to confirm thresholds and constraints with providers prior to production deployment.

## References

[^1]: Unsplash API Documentation | Free HD Photo API. https://unsplash.com/documentation  
[^2]: Pexels API Documentation. https://www.pexels.com/api/documentation/  
[^3]: Unsplash API Terms of Use. https://unsplash.com/api-terms  
[^4]: Is the Pexels API free to use? https://help.pexels.com/hc/en-us/articles/47677890260761-Is-the-Pexels-API-free-to-use  
[^5]: How do I get unlimited requests? https://help.pexels.com/hc/en-us/articles/900005852323-How-do-I-get-unlimited-requests  
[^6]: Do I have to pay for higher limits? https://help.pexels.com/hc/en-us/articles/900005851863-Do-I-have-to-pay-for-higher-limits  
[^7]: User authentication workflow | Unsplash API. https://unsplash.com/documentation/user-authentication-workflow  
[^8]: Unsplash API Changelog. https://unsplash.com/documentation/changelog  
[^9]: Freepik API Documentation (Welcome). https://docs.freepik.com/  
[^10]: Freepik API Pricing. https://www.freepik.com/api/pricing  
[^11]: Freepik API Authentication. https://docs.freepik.com/authentication  
[^12]: Noun Project API — 1.0 documentation. https://api.thenounproject.com/  
[^13]: Getting Started — Noun Project 1.0 documentation. https://api.thenounproject.com/getting_started.html  
[^14]: Icon & Photo Pricing and Royalty-Free Licenses | The Noun Project. https://thenounproject.com/pricing/  
[^15]: Icons8 API Pricing. https://developers.icons8.com/pricing  
[^16]: Icons8 API (Old Version) · Apiary. https://icons8.docs.apiary.io/  
[^17]: Icons8 API License. https://intercom.help/icons8-7fb7577e8170/en/articles/8095597-icons8-api-license  
[^18]: Universal Multimedia License Agreement (Paid License). https://intercom.help/icons8-7fb7577e8170/en/articles/5534926-universal-multimedia-license-agreement-for-icons8  
[^19]: Freesound API documentation. https://freesound.org/docs/api/  
[^20]: Authentication — Freesound API documentation. https://freesound.org/docs/api/authentication.html  
[^21]: Terms of use of the Freesound API. https://freesound.org/help/tos_api/  
[^22]: The Metropolitan Museum of Art Collection API: Latest Updates. https://metmuseum.github.io/  
[^23]: Frequently Asked Questions: Image and Data Resources. https://www.metmuseum.org/policies/frequently-asked-questions-image-and-data-resources  
[^24]: Guideline: Attribution | Unsplash. https://help.unsplash.com/api-guidelines/guideline-attribution  
[^25]: Unsplash API Guidelines. https://help.unsplash.com/api-guidelines/unsplash-api-guidelines  
[^26]: Freepik API Terms of Use (API Services). https://www.freepik.com/legal/terms-of-use#api-services  
[^27]: Official JavaScript wrapper for the Unsplash API. https://github.com/unsplash/unsplash-js  
[^28]: The Met Museum Open Access and CC0. https://www.metmuseum.org/policies/frequently-asked-questions-image-and-data-resources and https://creativecommons.org/publicdomain/zero/1.0/  
[^29]: RFC 7591: OAuth 2.0 Dynamic Client Registration Protocol. https://tools.ietf.org/html/rfc7591  
[^30]: BlurHash. https://blurha.sh/  
[^31]: Freesound APIv2 Client Libraries. https://freesound.org/docs/api/client_libs.html  
[^32]: Unsplash API Guidelines (Attribution, Hotlinking, Download Trigger). https://help.unsplash.com/api-guidelines/unsplash-api-guidelines  
[^33]: Pexels Help Center: API. https://help.pexels.com/hc/en-us/categories/900001326143-API  
[^34]: Scaling the Mission: The Met Collection API. https://www.metmuseum.org/perspectives/met-collection-api-2  
[^35]: Connecting to art – Increment: APIs. https://increment.com/apis/metropolitan-museum-api-connecting-to-art/