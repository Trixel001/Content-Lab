# Google Gemini API for Content Creation Apps: Capabilities, Pricing, Rate Limits, and Node.js Integration

## Executive Summary and Recommendations

The Google Gemini Developer API offers a complete, production-ready surface for building content creation applications that generate and refine text, analyze and transform images, understand audio and video, and retrieve information through embeddings. For text generation, Gemini 2.5 Flash provides high throughput and low cost with a one million token context window, while Gemini 2.5 Pro targets complex reasoning and code. Vision analysis is multimodal by default, including captioning, classification, visual question answering, object detection (with bounding boxes), and segmentation (with mask images). Embeddings (gemini-embedding-001) support Retrieval-Augmented Generation (RAG) and search with flexible dimensionality and task-tuned vectors. Thinking models (Gemini 2.5 series) add an internal reasoning process that can be tuned via budgets and optionally surfaced for transparency.

Key integration paths in JavaScript/TypeScript are: server-side use of the Google Gen AI SDK (@google/genai) for production; client-side Firebase AI Logic for secure, managed access; and direct REST for minimal or polyglot stacks. Pricing for text models is token-based with separate input and output rates; batch mode halves output token prices; thinking tokens are included in output charges. Rate limits vary by tier and model, measured in requests per minute (RPM), tokens per minute (TPM), and requests per day (RPD). Context caching—implicit for 2.5 models and explicit for most models—reduces cost and latency on repeated contexts.

To illustrate the model choices, the following at-a-glance comparison focuses on text generation characteristics most relevant to content workflows.

Table 1. At-a-glance model comparison for content creation

| Model              | Typical Use Cases                                           | Context Window            | Cost Tier (Paid)         | Thinking Support                            |
|--------------------|--------------------------------------------------------------|---------------------------|--------------------------|---------------------------------------------|
| Gemini 2.5 Flash   | High-volume drafting, summarization, transformations, RAG   | ~1M tokens                | Lowest-cost text models  | Enabled; can disable via thinkingBudget=0   |
| Gemini 2.5 Pro     | Complex reasoning, coding, multi-step planning              | Large (practical limits per docs) | Higher-cost text models   | Enabled; cannot disable; dynamic by default |
| Gemini 2.0 Flash   | Balanced multimodal tasks with large context                | ~1M tokens                | Mid-cost text models     | N/A (focus on multimodal throughput)        |

Recommendations:
- Adopt a model routing strategy: use Gemini 2.5 Flash for fast, high-volume content; switch to 2.5 Pro when complex reasoning, code, or structured planning is required; use 2.0 Flash where multimodal throughput is the priority and costs/behavior match the workload.
- Enable streaming for user-facing drafting and editing to reduce perceived latency; consider batch mode for asynchronous, bulk workflows.
- Use explicit context caching for repeated large contexts (system instructions, policy bundles, common corpora) to reduce token costs and improve throughput.
- Choose server-side @google/genai for production Node.js apps; use Firebase AI Logic when you need client-side access with managed security and quotas.
- Start with API keys for prototypes, then migrate to OAuth for production where stricter access controls are needed.
- Implement robust error handling, backoff, and request shaping to operate within RPM/TPM/RPD constraints and recover from transient errors.
- Apply vision tiling awareness to cost and latency planning; batch image processing where possible.
- Select embedding dimensions based on storage and recall needs; normalize smaller-dimensional embeddings and pick task_type per use case.
- Treat thinking tokens as part of output cost; calibrate budgets to maintain quality without unnecessary spend or latency.

These recommendations align with official Gemini documentation on capabilities, pricing, rate limits, and SDK usage, and they map directly to the needs of content apps that must balance quality, cost, and performance at scale.[^1][^2][^3][^4][^5][^6][^7][^8][^9][^10][^11][^12][^13]

Information gaps and caveats:
- Public, model-by-model rate limits are subject to change and may vary by tier; verify in AI Studio and the latest docs.
- Exact per-request cost depends on token counts; always meter usage and compute costs using the response’s usageMetadata.
- Live API details (full payload schemas and binary streaming specifics) are referenced but not fully extracted here; confirm in the Live API reference.
- Specific regionales availability and tier transitions beyond general pricing/tier notes should be checked in the latest official pages.
- Maximum file sizes for non-image media via File API are not detailed in the extracted snippets; confirm in the Files documentation.

[^1]: Text generation | Gemini API.  
[^2]: Rate limits | Gemini API.  
[^3]: Pricing | Gemini API.  
[^4]: Quickstart | Gemini API.  
[^5]: Image understanding | Gemini API.  
[^6]: Embeddings | Gemini API.  
[^7]: Thinking | Gemini API.  
[^8]: Context caching | Gemini API.  
[^9]: API reference | Gemini API.  
[^10]: Troubleshooting guide | Gemini API.  
[^11]: Getting started with the Gemini API and Web apps.  
[^12]: Firebase AI Logic: Get started.  
[^13]: Vercel AI SDK example with Gemini.

## API Surface and Endpoints

The Gemini API exposes a cohesive set of endpoints for generating content, streaming incremental output, interacting in real time, batching work, and generating embeddings. Supporting platform APIs handle file uploads and token counting. For content creation apps, the main entry points are generateContent (standard), streamGenerateContent (streaming), batchGenerateContent (batch), and embedContent (embeddings). The Live API enables low-latency bidirectional interactions for voice and video.

Table 2. Endpoint matrix

| Method                     | Purpose                                                | Streaming/Sync         | Typical Use Case                                  | Primary Request Fields                      | Primary Response Fields                      |
|---------------------------|--------------------------------------------------------|------------------------|---------------------------------------------------|---------------------------------------------|----------------------------------------------|
| models.generateContent    | Standard content generation                            | Sync                   | Drafting, editing, single-turn or chat            | contents[], config (GenerationConfig)       | candidates[].content.parts[].text            |
| models.streamGenerateContent | Streaming content generation                         | Streaming (SSE)        | Real-time drafting and chat UX                    | contents[], config                           | Stream of partial GenerateContentResponse     |
| models.batchGenerateContent | Batch processing for asynchronous workloads           | Async batch            | Large-scale content generation                    | batch request with multiple inputs           | Job status, then per-item results            |
| models.embedContent       | Text embeddings                                        | Sync                   | Search, RAG, classification, clustering           | content, task_type, output_dimensionality    | embedding values (vector)                    |
| Live: BidiGenerateContent | Real-time bidirectional voice/video interactions      | WebSocket              | Conversational assistants and live creative tools | live streaming payloads (per Live reference) | Streaming model outputs (voice/text/video)   |
| Files                     | Upload media for prompts                               | Sync                   | Reuse large images/audio/video across requests    | file upload (MIME type)                      | file reference for parts                     |
| Tokens                    | Count tokens                                           | Sync                   | Pre-validate prompt size and cost                 | contents[]                                   | token counts                                 |

For REST, requests are built around Content and Part objects. The contents array holds turns in a conversation; each Content has parts that can include text or inline_data (a blob with MIME type). The same request body works for standard and streaming modes, with streaming delivering partial responses via Server-Sent Events. In Node.js, the Google Gen AI SDK abstracts much of this, but understanding the REST structure is useful for debugging and custom integrations.[^9][^1][^4][^11]

Table 3. Request object map (REST)

| Object            | Description                                                  | Key Fields                                  | Example in Text+Image Prompt                      |
|-------------------|--------------------------------------------------------------|----------------------------------------------|---------------------------------------------------|
| contents[]        | Array of turns; each is user or model                        | role, parts[]                                | One user turn with text and an image part         |
| parts[]           | Pieces within a turn                                         | text, inline_data (Blob)                     | “What’s in this picture?” + image blob            |
| inline_data (Blob)| Embedded media bytes with MIME type                          | mime_type, data (base64)                     | image/jpeg with base64 data                       |
| config            | Generation configuration                                     | system_instruction, temperature, topP, topK, stop_sequences, response_mime_type, thinking_config | Set response_mime_type=application/json; thinking budget |

### Request and Response Structures (REST)

A typical generateContent request includes contents[], each with parts[]. For single-turn text, use one Content with a text Part. For multimodal prompts, include both text and inline_data Parts. Multi-turn chat requires alternating roles across contents. Responses contain candidates[] where the generated text resides in parts[].text, accompanied by metadata including usageMetadata for token accounting. Streaming responses return a sequence of partial candidates and metadata, enabling progressive rendering in UIs.[^9]

## Authentication and Security

Gemini supports two primary authentication modes: API keys for simplicity and OAuth for stricter access control. API keys are created in Google AI Studio and passed via the x-goog-api-key header in REST or automatically discovered by the SDK from environment variables (e.g., GEMINI_API_KEY). OAuth is appropriate for production environments with stronger security and auditing requirements; a simplified OAuth quickstart is available for testing and should be extended with standard Google Cloud best practices for production. Keys should never be embedded in client-side code; prefer server-side integrations or Firebase AI Logic for secure client access.[^4][^13][^11][^12]

Table 4. Auth comparison

| Method         | Setup Complexity | Security Posture            | Client vs Server Guidance                              |
|----------------|------------------|-----------------------------|--------------------------------------------------------|
| API Key        | Low              | Suitable for prototypes     | Use server-side only; avoid exposing keys in browsers  |
| OAuth          | Moderate–High    | Production-grade controls   | Prefer server-side; combine with service accounts/roles|

### JavaScript/Node.js Auth Patterns

In Node.js, use @google/genai server-side. The SDK auto-discovers GEMINI_API_KEY from the environment and supports explicit configuration when needed. For client-side web apps, migrate to Firebase AI Logic to avoid exposing credentials; Firebase offers App Check and integration with Cloud Storage for large file uploads. Choose OAuth for enterprise contexts that require fine-grained authorization and auditability.[^4][^11][^12]

## Core Capabilities for Content Creation

Gemini’s capabilities align with content workflows that draft, edit, analyze, retrieve, and transform multimodal content. The Developer API models support system instructions, structured outputs, function calling, and streaming for interactive experiences. Thinking models add internal reasoning budgets and optional thought summaries/signatures for multi-turn coherence.

Table 5. Content workflow mapping

| Workflow Step          | Recommended Model(s)     | Endpoint/Feature                          | Notes                                                                 |
|------------------------|--------------------------|-------------------------------------------|------------------------------------------------------------------------|
| Drafting               | 2.5 Flash, 2.0 Flash     | generateContent + streaming               | High throughput; large context; low latency                            |
| Editing/Refining       | 2.5 Flash, 2.5 Pro       | generateContent; structured output        | Use response_mime_type=application/json for deterministic schemas      |
| Summarization          | 2.5 Flash                | generateContent; batch mode               | Batch halves output token costs for asynchronous runs                  |
| Vision analysis        | 2.5 Pro/Flash, 2.0 Flash | generateContent with image parts          | Object detection (boxes), segmentation (masks), VQA                    |
| RAG retrieval          | gemini-embedding-001     | embedContent; batch embeddings            | Task-tuned embeddings; normalize smaller dimensions                    |
| Code execution/task planning | 2.5 Pro              | generateContent + thinking                | Use thinking budgets; optionally function calling                      |

### Text Generation

The API accepts text and multimodal inputs, supports system instructions to steer behavior, and can stream responses for fluid interactions. Generation parameters—temperature, topP, topK, stop sequences, and response_mime_type—control output diversity, structure, and determinism. For multi-turn chat, SDKs manage history via contents[], while REST clients should construct alternating user/model turns. Structured outputs are enabled by setting response_mime_type to a MIME type like application/json and providing schema instructions in the prompt. Streaming is accessible via streamGenerateContent and can be used in both single-turn and multi-turn contexts to improve responsiveness in editors and collaborative writing tools.[^1][^9]

### Vision Analysis

Gemini’s image understanding capabilities cover captioning, classification, visual question answering, object detection, and segmentation. Images can be provided inline (base64) for small files or uploaded via the File API for reuse across requests. Supported formats include common web types (PNG, JPEG, WEBP) and HEIC/HEIF. To control tokenization and cost, Gemini tiles larger images into 768×768 tiles, charging per tile. Object detection returns normalized bounding box coordinates in a 0–1000 scale; segmentation returns mask images and boxes with labels. These outputs can be constrained to structured formats like JSON for downstream automation and analytics pipelines.[^5]

Table 6. Vision features, outputs, and tokenization

| Feature                     | Output Format                                  | Tokenization Notes                              |
|----------------------------|-------------------------------------------------|-------------------------------------------------|
| Captioning                 | Text                                            | Small images may be a single tile               |
| Classification             | Text or JSON labels                             | Depends on resolution                           |
| Visual Q&A                 | Text                                            | Tiling applies for larger images                |
| Object detection           | Bounding boxes (normalized 0–1000)              | 768×768 tiles; per-tile token cost              |
| Segmentation               | Mask image + box + label in JSON                | Requires post-processing (resize/binarize)      |

### Embeddings for Search and RAG

Embeddings turn text into vectors optimized for semantic tasks. The gemini-embedding-001 model supports flexible output dimensionality (typically 128–3072), with recommendations at 768/1536/3072. Because smaller-dimensional embeddings are not normalized by default, normalize them (e.g., cosine normalization) before similarity comparisons. Task types guide the model to optimize for specific relationships (similarity, classification, clustering, retrieval, QA, fact verification, code retrieval). Batch embeddings are priced at half the interactive rate, which is ideal for indexing workloads where latency is not critical.[^6]

Table 7. Embedding parameters

| Parameter             | Description                                  | Recommended Values                 |
|----------------------|----------------------------------------------|------------------------------------|
| task_type            | Task-optimized objective                     | SEMANTIC_SIMILARITY, RETRIEVAL_QUERY, etc. |
| output_dimensionality| Size of the output vector                    | 768, 1536, 3072                    |
| Normalization        | For dimensions < 3072                        | Apply cosine normalization         |
| Distance Metric      | Cosine similarity                            | Compare direction, not magnitude   |

### Thinking Models

Gemini 2.5 series models incorporate internal thinking to improve multi-step reasoning and planning. Thinking budgets (thinkingBudget) control token usage; higher budgets can enhance quality at the cost of latency and output tokens. Thought summaries can be surfaced with includeThoughts for transparency during streaming. Thought signatures maintain context across multi-turn interactions when function calling is enabled, and must be returned intact across turns. Thought tokens are included in output pricing, so budgets affect both performance and cost. Flash supports disabling thinking (thinkingBudget=0) for speed; Pro enables thinking by default and cannot be disabled.[^7]

Table 8. Thinking configuration by model

| Model                 | Default Thinking          | Budget Range                 | Disable Option |
|-----------------------|---------------------------|------------------------------|----------------|
| Gemini 2.5 Pro        | Dynamic                   | 128–32768                    | No             |
| Gemini 2.5 Flash      | Dynamic                   | 0–24576                      | Yes (0)        |
| Gemini 2.5 Flash-Lite | Off by default            | 512–24576                    | Yes (0)        |

## JavaScript/Node.js Integration Guide

For server-side Node.js applications, use @google/genai. The SDK’s GoogleGenAI client auto-discovers the API key from environment variables (GEMINI_API_KEY) and exposes generateContent and streamGenerateContent. For client-side web apps, Firebase AI Logic provides a secure path to access the Gemini API without exposing keys, along with quotas and security controls. Alternatively, use direct REST for minimal dependencies or in polyglot service meshes. Vercel’s AI SDK offers patterns for integrating Gemini in modern Node.js frameworks.[^4][^11][^12][^13][^9]

Table 9. Integration paths matrix

| Path                     | Security Posture             | Pros                                              | Cons                                 | Recommended Use Cases                  |
|-------------------------|------------------------------|---------------------------------------------------|--------------------------------------|----------------------------------------|
| @google/genai (server)  | Strong (keys stay server-side) | Simple API, streaming support, SDK abstractions   | Requires backend deployment           | Production Node.js services            |
| Firebase AI Logic (web) | Strong (client-secure access) | Managed auth, quotas, App Check, storage integration | Requires Firebase setup               | Client-side apps at scale              |
| Direct REST             | Varies                       | Full control, minimal dependencies                | Manual auth, streaming parsing        | Polyglot stacks, gateways              |
| Vercel AI SDK           | Strong (server-side patterns) | Opinionated streaming, framework integrations     | Framework coupling                    | Next.js/Nuxt apps with AI UX           |

### Streaming and Live Interactions

Streaming via streamGenerateContent improves perceived latency, enabling progressive display of generated text for drafting and editing UIs. For real-time voice/video interactions, the Live API (BidiGenerateContent) provides low-latency bidirectional streaming; consult its reference for payload specifics. In practice, choose streaming for near-real-time text flows and Live for fully interactive audio/video experiences.[^9][^11]

## Pricing and Cost Planning

The Developer API offers free and paid tiers with different data-handling policies and rate limits. Token-based pricing separates input and output, with batch mode halving output token costs for eligible models. Grounding with Google Search and Google Maps has specific pricing and request-per-day allowances. Context caching offers reduced token rates for repeated large contexts, with explicit caching guaranteeing savings and implicit caching active on Gemini 2.5 models. Image and video generation are priced separately; for images, token-based pricing translates to per-image rates.[^3]

Table 10. Text generation pricing (paid tier, per 1M tokens)

| Model             | Input (Text/Image/Video) | Input (Audio) | Output (incl. thinking tokens) | Batch Output | Context Caching (Input) | Notes |
|-------------------|---------------------------|---------------|---------------------------------|--------------|-------------------------|-------|
| Gemini 2.5 Pro    | $1.25 (≤200k), $2.50 (>200k) | N/A           | $10.00 (≤200k), $15.00 (>200k)  | 50% of std   | $0.125 / $0.25          | Higher reasoning quality |
| Gemini 2.5 Flash  | $0.30                     | $1.00         | $2.50                           | $1.25        | $0.03 / $0.10           | High throughput          |
| Gemini 2.5 Flash-Lite | $0.10                | $0.30         | $0.40                           | $0.20        | $0.01 / $0.03           | Cost-optimized           |
| Gemini 2.0 Flash  | $0.10                     | $0.70         | $0.40                           | $0.20        | $0.025 / $0.175         | Balanced multimodal      |

Table 11. Live API pricing (per 1M tokens)

| Model                     | Input (Text) | Input (Audio/Image/Video) | Output (Text) | Output (Audio) |
|---------------------------|--------------|----------------------------|---------------|----------------|
| Gemini 2.5 Flash          | $0.50        | $3.00                      | $2.00         | $12.00         |
| Gemini 2.0 Flash          | $0.35        | $2.10                      | $1.50         | $8.50          |

Table 12. Media generation pricing

| Model/Service  | Pricing Unit         | Price                   | Notes                               |
|----------------|----------------------|-------------------------|-------------------------------------|
| Imagen 4       | Per image            | Fast: $0.02; Standard: $0.04; Ultra: $0.06 | Better text rendering/quality       |
| Imagen 3       | Per image            | $0.03                   | Stable image generation             |
| Veo 3.1        | Per second           | Standard: $0.40; Fast: $0.15 | Charged only on success             |
| Veo 3          | Per second           | Standard: $0.40; Fast: $0.15 | Stable video generation             |
| Veo 2          | Per second           | $0.35                   | State-of-the-art video              |

Table 13. Embeddings pricing (per 1M tokens)

| Mode         | Price  | Notes                           |
|--------------|--------|----------------------------------|
| Interactive  | $0.15  | gemini-embedding-001            |
| Batch        | $0.075 | Higher throughput; lower price  |

Grounding allowances:
- Google Search: 1,500 requests per day (RPD) free; $35 per 1,000 grounded prompts beyond free quota.
- Google Maps: 1,500 RPD free (Flash); $25 per 1,000 grounded prompts beyond free quota (Flash); 10,000 RPD for Pro (free tier specifics vary).

Context caching:
- Implicit caching: automatic on Gemini 2.5 models; cache hits reduce costs where applicable.
- Explicit caching: configurable on most models; cache token rates reduced vs. non-cached input; storage billed by TTL; metadata accessible via SDK.[^3][^8]

### Sample Cost Calculations

To estimate cost per request, combine input and output token counts from usageMetadata with the appropriate model rates. For example, a 2.5 Flash request with 1,000 input tokens and 800 output tokens costs approximately (1,000/1,000,000 × $0.30) + (800/1,000,000 × $2.50) = $0.00030 + $0.00200 = $0.00230. In batch mode, output would be halved to approximately $0.00100, for a total of ~$0.00130. If context caching applies and the cached prefix is 20,000 tokens, the cached portion is billed at the reduced cache rate, while the remaining input tokens and all output tokens follow standard rates.[^3][^8]

## Rate Limits and Throughput Planning

Rate limits are enforced per project and measured by requests per minute (RPM), tokens per minute (TPM), and requests per day (RPD). Experimental/preview models may have stricter limits. Batch API concurrency limits and token queue sizes govern asynchronous workloads. Your production tier (Free, Tier 1, Tier 2, Tier 3) determines the ceilings; upgrades and quota increases are available based on need.[^2][^3]

Table 14. Rate limits snapshot (illustrative, verify latest)

| Tier    | Model                 | RPM         | TPM         | RPD     | Batch Enqueued Tokens |
|---------|-----------------------|-------------|-------------|---------|-----------------------|
| Free    | 2.5 Flash             | 10          | 250,000     | 250     | N/A                   |
| Free    | Embeddings            | 100         | 30,000      | 1,000   | N/A                   |
| Tier 1  | 2.5 Flash             | 1,000       | 1,000,000   | 10,000  | 3,000,000             |
| Tier 1  | Embeddings            | 3,000       | 1,000,000   | N/A     | N/A                   |
| Tier 2  | 2.5 Flash             | 2,000       | 3,000,000   | 100,000 | 400,000,000           |
| Tier 2  | Embeddings            | 5,000       | 5,000,000   | N/A     | N/A                   |

Batch API constraints:
- Concurrent batch requests: up to 100.
- Input file size limit: 2 GB.
- File storage limit: 20 GB.
- Enqueued token limits vary by tier and model; monitor job queues to avoid throttling.[^2]

## Performance and Reliability Best Practices

Operating a content app at scale requires systematic optimization and resilience. Streaming is the default for interactive UX; batch mode is ideal for bulk processing; explicit context caching is essential when prompts reuse large contexts. Safety, recursion, and repetitive token issues can arise with complex prompts and structured outputs; the troubleshooting guide provides practical mitigations. Shape requests to fit model constraints, use token counting for pre-validation, and design your SDK integration for streaming, retries, and observability.[^1][^5][^10][^9]

Table 15. Optimization strategy matrix

| Technique              | Primary Benefit                  | Latency Impact     | Cost Impact             | Typical Use Case                          |
|-----------------------|----------------------------------|--------------------|-------------------------|-------------------------------------------|
| Streaming responses   | Faster time-to-first-token       | Reduces perceived latency | Neutral (token-based)   | Drafting and editing UIs                  |
| Batch mode            | Throughput for bulk jobs         | Not real-time      | 50% off output tokens   | Nightly content processing                |
| Explicit context caching | Lower cost on repeated contexts | Reduces latency on cache hits | Reduced token rates     | Large system instructions, corpora reuse  |
| Structured output     | Deterministic downstream parsing | Slight overhead    | Neutral                 | Programmatic editing pipelines            |
| Thought budget tuning | Quality vs. speed/cost trade-offs| May increase latency | Output tokens include thinking | Complex reasoning, coding          |
| Vision tiling awareness| Predict token cost and latency   | More tiles, more time | More tokens, more cost  | Large images, batch analysis              |
| Token pre-validation  | Avoid 413/timeout errors         | Prevents retries   | Neutral                 | Large prompts, compliance checks          |

### Rate Limit Handling and Resilience

Design client-side and server-side logic to detect 429 errors (RESOURCE_EXHAUSTED) and apply exponential backoff with jitter. Queue workloads to respect RPM/TPM limits, and shift non-urgent tasks to batch mode when possible. Upgrade tiers as needed and request quota increases in AI Studio. Handle 400-series invalid arguments by validating request schema and API versions; treat 5xx as transient and retry with backoff. Always log response metadata for metering and troubleshooting.[^10]

## Reference Implementation Plan (Node.js)

A pragmatic Node.js setup for a content creation app uses server-side @google/genai with a routing layer that selects models based on task, enabling streaming for interactive flows and batch for bulk jobs. Environment variables store API keys or OAuth credentials. Wrap calls in robust error handling with retries and backoff, and emit metrics for cost and performance observability.

Table 16. Implementation checklist

| Step                             | Description                                        | Success Criteria                         |
|----------------------------------|----------------------------------------------------|------------------------------------------|
| Model routing                    | Map task types to models                           | Correct model selection per request      |
| Streaming enablement             | Use streamGenerateContent for interactive UX       | Progressive text rendering               |
| Batch workflows                  | Use batchGenerateContent for bulk jobs             | Lower output costs; reliable completion  |
| Context caching setup            | Cache repeated large contexts                      | Cache hit rate visible in metadata       |
| Error handling & backoff         | Detect HTTP 429/5xx; retry with jitter             | No customer-facing timeouts              |
| Token metering                   | Record usageMetadata per request                   | Accurate cost dashboards                 |
| Observability                    | Logs, traces, dashboards                           | Clear view of throughput/latency/cost    |
| Security posture                 | Server-side keys; OAuth where needed               | No keys exposed client-side              |

### Minimal Viable Code Paths

Below are minimal code examples for Node.js. In production, wrap these in try/catch, add retries/backoff, and collect usageMetadata for metering.

- Basic generateContent (text)

```ts
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function generateText(prompt: string) {
  const res = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  return res.text;
}
```

- Streaming generateContent

```ts
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function* generateTextStream(prompt: string) {
  const stream = await ai.models.streamGenerateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  for await (const chunk of stream) {
    yield chunk.text();
  }
}
```

- Embeddings with task_type and dimensionality

```ts
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function embedTexts(texts: string[]) {
  const outputs = [];
  for (const text of texts) {
    const res = await ai.models.embedContent({
      model: "gemini-embedding-001",
      content: { role: "user", parts: [{ text }] },
      // @ts-expect-error: SDK supports config via method parameters in examples
      task_type: "RETRIEVAL_QUERY",
      // @ts-expect-error
      output_dimensionality: 768,
    });
    outputs.push(res.embedding.values);
  }
  return outputs;
}
```

- Vision prompt (text + image, inline)

```ts
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function analyzeImage(base64Image: string, mimeType: string, question: string) {
  const res = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          { text: question },
          { inlineData: { mimeType, data: base64Image } },
        ],
      },
    ],
  });
  return res.text;
}
```

These examples align with the SDK’s quickstart patterns and REST semantics. For client-side web apps, replace direct SDK usage with Firebase AI Logic to avoid exposing credentials.[^4][^9][^12]

## Compliance, Data Usage, and Policies

The free tier differs from the paid tier in data usage: in free tier, content may be used to improve Google products; in paid tier, content is not used for such improvements. Grounding with Google Search and Maps has pricing and RPD caps; costs apply only to grounded requests that include support URLs, and standard Gemini charges always apply. Language support may be limited; prompts in unsupported languages can produce unexpected or blocked responses. Review Google’s Generative AI Prohibited Use Policy and the Gemini Terms before launch.[^3][^10]

Table 17. Policy and compliance matrix

| Area                 | Free Tier                             | Paid Tier                               | Notes                                       |
|----------------------|----------------------------------------|------------------------------------------|---------------------------------------------|
| Data usage           | May be used to improve products        | Not used to improve products             | Tier selection affects data handling        |
| Grounding (Search)   | 1,500 RPD free                         | $35 per 1,000 grounded prompts beyond free | Only charged when support URLs in response |
| Grounding (Maps)     | Up to 1,500–10,000 RPD (model-specific)| $25 per 1,000 grounded prompts (Flash)   | Model-specific RPD caps                     |
| Prohibited uses      | Policy applies                         | Policy applies                           | Review before production                    |
| Regional availability| May vary                               | May vary                                 | Verify latest availability                  |

## Appendices

The appendices provide endpoint and model cheat sheets, token counting guidance, and a glossary.

Table 18. Endpoint cheat sheet

| Endpoint                          | Purpose                                  | Key Request Fields                       | Key Response Fields                      | Notes                          |
|-----------------------------------|------------------------------------------|-------------------------------------------|-------------------------------------------|---------------------------------|
| models.generateContent            | Standard generation                       | contents[], config                        | candidates[].content.parts[].text         | Core text/multimodal endpoint  |
| models.streamGenerateContent      | Streaming generation                      | contents[], config                        | Stream of partial responses               | Progressive UX                  |
| models.batchGenerateContent       | Batch generation                          | Batch job config                          | Job status, per-item results              | Output cost halved              |
| models.embedContent               | Embeddings                                | content, task_type, output_dimensionality | embedding.values                          | Batch available                 |
| Live: BidiGenerateContent         | Real-time bidirectional interactions      | Live streaming payloads                    | Live model outputs                        | Low-latency voice/video         |
| Files                             | Upload reusable media                     | file upload                                | file reference                            | Use for large media             |
| Tokens                            | Token counting                            | contents[]                                 | token counts                              | Pre-validate costs              |

Table 19. Model cheat sheet

| Model                  | Primary Use Case                 | Notes (Thinking, Context, Special)                    |
|------------------------|----------------------------------|-------------------------------------------------------|
| Gemini 2.5 Flash       | High-volume text and multimodal  | Thinking supported; can disable; ~1M context          |
| Gemini 2.5 Pro         | Complex reasoning and code       | Thinking enabled by default; cannot disable           |
| Gemini 2.0 Flash       | Balanced multimodal              | ~1M context; strong throughput                        |
| gemini-embedding-001   | Embeddings for RAG/search        | Flexible dimensionality; normalize smaller sizes      |

### Information Gaps

Some details vary over time or by environment. Confirm the latest RPM/TPM/RPD per project and tier in AI Studio. Live API payload specifics and File API size limits should be verified in the respective references. Maximum context windows and per-model capabilities can evolve; always consult the Models page before deployment. Regional availability and tier transitions may affect pricing and limits.[^2][^9][^8][^3]

## References

[^1]: Text generation | Gemini API. https://ai.google.dev/gemini-api/docs/text-generation  
[^2]: Rate limits | Gemini API. https://ai.google.dev/gemini-api/docs/rate-limits  
[^3]: Pricing | Gemini API. https://ai.google.dev/gemini-api/docs/pricing  
[^4]: Quickstart | Gemini API. https://ai.google.dev/gemini-api/docs/quickstart  
[^5]: Image understanding | Gemini API. https://ai.google.dev/gemini-api/docs/image-understanding  
[^6]: Embeddings | Gemini API. https://ai.google.dev/gemini-api/docs/embeddings  
[^7]: Thinking | Gemini API. https://ai.google.dev/gemini-api/docs/thinking  
[^8]: Context caching | Gemini API. https://ai.google.dev/gemini-api/docs/caching  
[^9]: API reference | Gemini API. https://ai.google.dev/api  
[^10]: Troubleshooting guide | Gemini API. https://ai.google.dev/gemini-api/docs/troubleshooting  
[^11]: Getting started with the Gemini API and Web apps. https://developers.google.com/learn/pathways/solution-ai-gemini-getting-started-web  
[^12]: Firebase AI Logic: Get started. https://firebase.google.com/docs/ai-logic/get-started  
[^13]: Vercel AI SDK example with Gemini. https://ai.google.dev/gemini-api/docs/vercel-ai-sdk-example