# AesCode search and entity plan

20 December 2026 · Production project is aescode-company-site. Keep Astro static HTML and derive absolute URLs from Astro.site. The incumbent root app is separate.

## P0 · high impact, moderate effort

1. Establish two distinct homes. Use AesCode (alternate AESCODE) and Nikhil Gour (Nick Gour), solo founder. The existing public profile and company record agree on Gour. Publish only supported biographies. Keep the Kerala workshop distinct from product evidence. Omit unverified addresses, phone numbers, founding dates, certifications and clinical claims.
2. Use one connected graph. All identifiers below resolve against https://www.aescode.nexus.

| Subject | Relationship | Object |
| --- | --- | --- |
| / | mainEntity | /#organization |
| /#organization | founder | /nikhil-gour#person |
| /nikhil-gour#person | worksFor | /#organization |
| /nikhil-gour | mainEntity | /nikhil-gour#person |
| /nikhil-gour#person | mainEntityOfPage | /nikhil-gour |
| /#website | publisher | /#organization |
| Each page | isPartOf | /#website |

Follow Google's [organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [profile](https://developers.google.com/search/docs/appearance/structured-data/profile-page) and [site name](https://developers.google.com/search/docs/appearance/site-names) guidance. [Knowledge panels](https://support.google.com/knowledgepanel/answer/9163198) depend on external evidence. Claim each only if Google creates it. No ranking guarantees.

3. Permanently redirect old team paths to the profile and About to home. Preserve other established slash conventions. Align links, XML and self-canonicals per [Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Keep the 404 and previews out of the index. Static copy avoids rendering dependencies. Eleven pages need no [crawl budget tuning](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget).
4. Keep one main landmark, logical headings, named navigation and machine-readable dates. Use article for independent pieces and address for contact details only. Preserve decorative alt text, dimensions and hero priority. Complete image and card metadata using [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents) and [Open Graph](https://ogp.me/). Retain existing HSTS, compression and revalidation. Avoid duplicate canonical headers.

## P1 · high impact, low to moderate effort

| Search intent | Authoritative answer |
| --- | --- |
| AesCode / AESCODE | / — company purpose and development stage |
| Nikhil Gour / Nikhil Gour AesCode | /nikhil-gour — role, background, work and links |
| Clinical AI monitoring, continuous monitoring and drift detection | /product — what changes and how to investigate |
| Is my clinical AI working? Evaluate AI performance in production | /for-hospitals — eligible exams, coverage, reference outcomes |
| Hospital AI governance framework | /ai-ethics/ — responsibility and review |
| Clinical AI certification | /faq/ — future ambition, no current certification |

Use direct answers and concrete examples. Keep denominators, populations, limitations and citations together. Separate examples from measured outcomes. [Google AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and the [GEO study](https://arxiv.org/abs/2311.09735) give no fixed word-count or citation guarantee. Offer [llms.txt](https://llmstxt.org/) as an optional reading guide. Defer full duplication.

Keep wildcard crawling open. Verify Cloudflare's effective rules independently. Preserve search and assistant access and existing training restrictions. Check [OpenAI](https://developers.openai.com/api/docs/bots/), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Google-Extended](https://developers.google.com/crawling/docs/google-extended) and [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). Use verified traffic, not user-agent strings alone. [Brave](https://search.brave.com/help/brave-search-crawler) respects Googlebot restrictions. [DuckDuckGo](https://duckduckgo.com/duckduckgo-help-pages/results/sources) and [Kagi](https://help.kagi.com/kagi/search-details/search-sources.html) blend sources. [Mojeek](https://www.mojeek.com/bot.html) respects robots rules. Bing can supply [Copilot](https://learn.microsoft.com/en-us/microsoft-365-copilot/manage-public-web-access) results. None guarantees [ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) visibility.

### Discovery runbook

- Review meaningful page changes before updating [lastmod](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Omit unknown dates. Submit /sitemap.xml to verified Google Search Console and Bing Webmaster properties after release.
- Check Cloudflare Crawler Hints first. If inactive, configure INDEXNOW_KEY=<stable 32 hex characters> in production. Generate once with openssl rand -hex 16. The ownership file is public. Never use an account token. After deployment verify the root key file and run npm run indexnow -- / /nikhil-gour /meet-the-team/ for a dry run. Add --submit only on the production release runner with VERCEL_ENV=production and the same key. Supply actual changed, added and retired paths. Never notify on build or preview. [Protocol](https://www.indexnow.org/documentation) and [FAQ](https://www.indexnow.org/faq) describe sharing and pending verification.

## P2 · external corroboration, ongoing effort

Maintain separate organization and person records with consistent names, canonical home, role, bio, logo and portrait. Confirm ownership, HTTPS destination, identity, populated content and verification date before marking a profile active. Recheck before publication. Use [sameAs](https://schema.org/sameAs) only for equivalent identities.

1. Both LinkedIn profiles were confirmed by the founder on 20 December 2026. Recheck periodically.
2. Activate populated X and meaningful public GitHub profiles.
3. Link original bylined work on Medium or Substack.
4. Verify company details on Crunchbase.
5. Link ORCID or Scholar only for an eligible researcher with genuine records.
6. Check duplicates and [Wikidata notability](https://www.wikidata.org/wiki/Wikidata:Notability) independently for both subjects. Keep future personal domain pending until populated.

Add [Article](https://developers.google.com/search/docs/appearance/structured-data/article) with genuine author links and RSS when dated articles exist. Use [breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) only for visible hierarchies. Skip unsupported manifests and redundant metadata.

## Acceptance and measurement

Run production and preview builds with npm run check:seo after each. Check both URL variants and redirects on Vercel staging, validate structured data, inspect 390 and 1440 px layouts, and verify public crawler directives after promotion. At days 7, 30, 60 and 90 record branded and non-branded impressions, indexed URLs, verified bot activity, cited URLs and panel visibility. Assess [field vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) at the 75th percentile against LCP 2.5 s, INP 200 ms and CLS 0.1. Keep unknowns unreported until data exists.
