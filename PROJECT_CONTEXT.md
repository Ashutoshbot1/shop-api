# Shop API project context

Read this file before resuming work on the Shop API. Update the checkpoint when a design decision is settled, an implementation is verified, or the next task changes.

## Goal

Build an independent commerce backend that Ashutosh can demo and explain in interviews. Use Vedic Rishi Shop as a production reference and use sample data and test payments in this project. Build with Node.js, Express, TypeScript, and PostgreSQL, using the Notes API as a familiar starting point for how to organize the code.

## How we work

- Keep explanations short. Give one small task at a time and review the result quickly.
- After each code review or verification where all requested checks pass, suggest a concise Conventional Commit message that reflects the verified change. If a required check fails, report the issue first and give the message after the fix passes. Commit or push only when Ashutosh asks.
- Lead the lesson proactively. First state the problem and the behavior we want, then explain why the design fits and where it belongs in the code. Connect it to what Ashutosh already built in Notes API. Introduce syntax after the mental model, give one small task, and use the review to correct any gaps before moving on.
- Ashutosh tries the design and implementation first. Give hints when he gets stuck and explain the trade-offs that affect the outcome.
- Before explaining a concept, use the [Backend notes](https://docs.google.com/document/d/1SoMyPVAmFLR_8nUL7qtYrFIfka8lMYaJKxDJQhowcmc/edit) and [Notes API progress checklist](../BACKEND_CONCEPT_CHECKLIST.md) to check what Ashutosh has already covered or practiced. Check the current Drive notes when relevant because they keep evolving.
- For familiar concepts, point to the relevant section and say in one line how it applies to the current or next task. If the Drive notes are brief, point to the relevant section in [Learning Notes](../LEARNING_NOTES.md) or the Notes API implementation. Explain in more detail when the concept is new or the attempt reveals a gap. Follow the [Mentoring Guide](../MENTORING_GUIDE.md) for the revision approach.
- Use the Notes API Revision Guide for a quick lookup of practiced concepts and pending topics. A [local copy](Notes%20API%20Revision%20Guide.docx) and a copy in the [Learning & Interview Prep Drive folder](https://drive.google.com/drive/folders/1MXhcPyLwJ2kxPJVbj1f2vLbNBX3Bxaar) are available.
- Use the production shop to understand the behavior and trade-offs. Choose a simpler design where it meets the requirements, and measure bottlenecks before optimizing.
- After each completed Shop API step, update the same [Shop API notebook on Drive](https://docs.google.com/document/d/15LP62tDCGi8di-98Ngpg2P_Zy9SFafWq/edit). Record what was built, why, one edge case or verification result, and one short interview answer. Keep proposed work marked as planned. The first entry captures the production reference review and catalog design checkpoint.
- In the Drive notebook, organize entries as milestone → concept → subtopic. Include a short System Design subsection where the feature presents a meaningful design choice. Record the current design, the trade-off or failure case, and what measurable change in load or requirements would justify a different design. Use catalog query cost, stock consistency, webhook retries, and event ingestion as practical examples. Keep future scaling ideas marked as proposed.
- Before using any concept in a Shop API step, including familiar concepts and system design, tell Ashutosh what we are about to use and why it fits this step. Name the relevant revision section or give a search phrase so he can look it up first. If he wants an external reference, find a focused resource. Keep the heads-up short and wait if he asks for time to revise.

## Scope

1. Catalog with products, variants, stock, search, filters, and pagination.
2. Authentication and user-owned carts.
3. Checkout with server-calculated prices, coupons, shipping, and orders. Use transactions where stock and order changes must succeed together.
4. Test payments with verified webhooks and duplicate handling.
5. First-party shop events from product view through checkout and purchase. Track sessions, deduplicate retried events, and record payment outcomes from verified webhooks.
6. Tests, logging, caching where useful, and deployment.

## Production references

- `vedicrishii-website` sends shop events through `/api/shop/events`.
- `vr-app-service` implements the catalog API and stores first-party events in PostgreSQL.
- `order-microservice` initiates payment orders. `payment-webhook-microservice` records verified payment outcomes.
- `vr-admin-sevices` and `app-admin-portal` provide the event API and journey viewer for admins.

## Current checkpoint

- Start with project setup, `GET /health`, and local PostgreSQL before catalog design. Ashutosh implements each step first. Verify that the server starts and the health route returns HTTP 200, then independently verify database connectivity with `SELECT 1`.
- After setup, sketch the columns and foreign key for `products` and `product_variants`. A bracelet has 6 mm and 8 mm variants with separate prices and stock. Ashutosh will propose the schema for review before implementation.
- Current catalog direction is to return one page of product summaries from `GET /products` and load full variant details on the product detail endpoint.
- When implementing the first endpoint, revise **Backend Request Lifecycle → Controller, Service, Repository** and trace the request through those layers.
