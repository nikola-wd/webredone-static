# Image sources with real logos: audio, 3D, real-time video AI (and "other types")

Researcher 3 of 4. Checked 21 December 2026. Scope came from the post's sections "Voice, speech and music", "3D model generators", "AI you talk to face to face (real-time video AI)", "What is Nuance Labs?" and "Other types of AI you already use" (plus the table row names for these types).

Method: pages fetched with curl (normal browser User-Agent) and saved, as HTML plus a text copy, in
`(scratch folder, not kept)/p3/`.
Where curl got a 403 or a JavaScript-only page, I tried WebFetch once. What WebFetch returned is in `p3/webfetch-notes.md`. Those quotes come through the tool's summariser, so check them in a browser before relying on them. No kits, ZIPs, PDFs or image files were downloaded. Every "the page says" below is from a page opened today. Search-result snippets are marked as such and are never used as terms.

Not checked, because they are tools the post names but not AI makers in scope: Blender, Unity, Unreal, Bambu Studio, Cura, Three.js. Not makers: Universal Music, Sony, Warner Music Group, BMG, Believe, Lightspeed, Boston.com.

## Summary table

| Brand | Asset | Offered at (URL) | Terms in one line (quoted words) | Terms URL | Could open? |
|---|---|---|---|---|---|
| ElevenLabs | Logo (black/white PNG, SVG), "11" symbol, ElevenMusic logo, founder and team photos | https://elevenlabs.io/brand , https://elevenlabs.io/press | Brand page: "Adherence to these guidelines is crucial". Terms: marks "may not be copied, imitated or used ... without our prior written permission" | https://elevenlabs.io/brand , https://elevenlabs.io/terms-of-use | Yes |
| OpenAI (TTS, GPT-Live) | OpenAI Blossom and wordmark, ChatGPT and Codex logos (ZIPs) | https://openai.com/brand/ | "By using our logos, you agree to our mark usage terms" / "Do use the logo only when it directly relates to OpenAI services." | https://openai.com/brand/#usage-terms | Yes |
| Google (Gemini TTS, Gemini Live, Gemini Transcribe, Lyria; also YouTube) | Gemini logo, Gemini Spark logo, YouTube logo (PNG) | https://blog.google/image-library/ (Press Corner) | "Images on this page may be used for publication with credit: "Source: Google."" | https://blog.google/image-library/ | Yes |
| Google (brand rules for the same) | Logos, product screenshots | none (rules only) | "Never use our logos and icons out of context" / screenshots OK "for educational purposes in textbooks or other standard teaching materials" | https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/ , https://about.google/brand-resource-center/guidance/ | Yes (product brand pages for Gemini and YouTube need a login) |
| Adobe (Firefly) | Product screenshots (no logo kit for third parties) | https://www.adobe.com/legal/permissions/images-user-guides.html | Screenshots OK "on websites", unaltered, with "Adobe product screenshot(s) reprinted with permission from Adobe." Logos: "is not allowed" | same, plus https://www.adobe.com/legal/permissions/trademarks.html | Only through WebFetch (curl 403) |
| DeepL (DeepL Voice) | Logo ZIP, product screenshots ZIP, media kit PDF, team photos | https://www.deepl.com/en/press | Only "Download DeepL's logos for digital and print use here." No usage terms on the page | https://www.deepl.com/en/press | Yes |
| Speechmatics | Logo black/white (SVG, PNG, JPG) | https://www.speechmatics.com/brand | "Download our official logos and brand assets." Don't "Change the logo colours or add effects" | https://www.speechmatics.com/brand | Yes |
| Otter.ai | Logos (blue/white, vertical/horizontal, PNG/SVG), executive photos | https://otter.ai/media-kit | "To make use of our marks or content not covered here, please contact us" | https://otter.ai/media-kit | Yes |
| Suno | No official brand page found | n/a | "without our prior written permission in each instance" | https://suno.com/terms | Yes (terms) |
| Meshy | Media kit (logos) | https://www.meshy.ai/media-kit | Could not read. Free-plan models: "CC BY 4.0", "Yes, with attribution" | https://docs.meshy.ai/en/webapp/pricing , https://help.meshy.ai/en/articles/10137554-what-is-the-ownership-of-the-generated-models | Media kit and terms: No (403). Docs and help: Yes |
| Tripo (Holymolly / VAST) | No brand page found | n/a | Dev-site terms: free users' outputs, "Tripo retains all rights" | https://developers.tripo3d.ai/en/terms | tripo3d.ai: No (403). Dev site and China site: Yes |
| Rodin / Hyper3D (Deemos) | No brand page found | n/a | "you may not make use of any IP contained in the Service unless you get separate permission" | https://hyper3d.ai/legal/terms | Yes |
| Spline | No brand page found (/brand, /press, /media-kit are 404) | n/a | "You shall not use the Company's or Site's name or trademarks" | https://spline.design/terms | Yes |
| Autodesk (Wonder 3D) | Screenshot rules, per a search snippet | https://www.autodesk.com/company/legal-notices-trademarks/intellectual-property/copyright | Not read | same | No (403, also with WebFetch) |
| Microsoft (TRELLIS.2) | Product screenshots, News Center images | https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions | Logos "can never be used without an express license". Screenshots allowed "on websites" with conditions | same, plus https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks | Yes |
| Tencent (Hunyuan3D) | Newsroom media library, brand guides | https://www.tencent.com/newsroom/media-resources/brand-and-usage-guides/ | Not read | same | No (HTTP 567, bot protection) |
| Nuance Labs | No brand kit. Press page has links and a press email only | https://www.nuancelabs.ai/press | Marks "may not be used without permission in connection with your ... products or services" | https://app.nuancelabs.ai/terms | Yes |
| World Labs (Atlas) | No press or brand page (/press is 404) | n/a | Marks "may not be copied, imitated or used ... without World Labs' prior written permission" | https://worldlabs.ai/terms-of-service | Yes |
| Figma (Figma Make) | Logo download, Brand Book | https://www.figma.com/using-the-figma-brand/ | "Download and use the Figma logos consistent with these guidelines." / informational use "in articles, websites, etc." | same | Yes |
| Ollama | No brand page found | n/a | "Ollama and its licensors retain all rights ... in our ... trademarks" | https://ollama.com/terms | Yes |
| TypeSafe AI (Jev) | No brand page found | n/a | "Except as expressly authorized by TypeSafe, you may not use the Materials." | https://typesafe.ai/legal/terms | Yes |
| YouTube (dubbing) | Brand site | https://brand.youtube/ | Not readable (JavaScript only). YouTube logo is also in Google's Press Corner, row 3 | n/a | No |
| Wikimedia Commons | ElevenLabs, DeepL, Suno, Ollama logo files | see the Commons section | Public domain (text logo) with a trademark warning, CC BY-SA 4.0, or MIT, depending on the file | each file page | Yes |

---

## ElevenLabs (TTS Eleven v4, Dubbing, Music v2.5, ElevenMusic)
1. ElevenLabs: brand-wide; also ElevenAgents, ElevenCreative, ElevenAPI and ElevenMusic logotypes.
2. Wordmark logo (black, white), "11" symbol, ElevenMusic logo (black/white PNG and SVG), co-founder and team photos (press page).
3. Offered at https://elevenlabs.io/brand ("Brand guidelines and press kit") and https://elevenlabs.io/press. Direct files shown on the page:
   - https://11labs-nonprd-15f22c1d.s3.eu-west-3.amazonaws.com/0b9cd3e1-9fad-4a5b-b3a0-c96b0a1f1d2b/elevenlabs-logo-black.svg (also -black.png, -white.png, -white.svg)
   - all logos as a ZIP: https://11labs-nonprd-15f22c1d.s3.eu-west-3.amazonaws.com/45748ad8-5ef9-4843-b060-c73caa462fb0/elevenlabs-logos.zip
   - symbol: .../a2ea339b-8b5e-41bb-b706-24eda8a4c9e3/elevenlabs-symbol.svg (and .png)
   - ElevenMusic: https://eleven-public-cdn.elevenlabs.io/payloadcms/nln959p0tg-ElevenMusic.svg (black SVG; the page lists white SVG and PNGs too)
4. Sizes on the page: logo black PNG 18.88 KB, SVG 3.37 KB, white PNG 19.5 KB, ZIP 40.07 KB, symbol PNG 13.01 KB, symbol SVG 209 B.
5. Terms:
   - "It is designed for all external entities engaging with our brand." (https://elevenlabs.io/brand)
   - "Adherence to these guidelines is crucial when incorporating ElevenLabs branding elements" (https://elevenlabs.io/brand)
   - Name and logos "may not be copied, imitated or used ... without our prior written permission." (https://elevenlabs.io/terms-of-use, section "(c) Trademarks")
6. What the pages say about:
   - Editorial or blog use, and commercial sites: neither page names them.
   - Changing the asset: the brand page sets clear space equal to the logo's height and lists wrong spellings to avoid. It says nothing about cropping or recolouring.
   - Endorsement: the terms say references "does not constitute or imply endorsement" by ElevenLabs (about ElevenLabs referring to others).
   - Written permission: the terms require it (quote above).
   - Screenshots: neither page mentions them. The terms list "the look and feel of the Services" among the trademarks that need written permission.
7. Conflict: the brand page offers downloads "for all external entities", while the terms say use needs "prior written permission". The pages do not say which wins.

## OpenAI (text to speech guide, GPT-Live-1.2, whisper)
1. OpenAI (company); ChatGPT and Codex product logos. The page has no separate logo for the voice products.
2. Blossom symbol, OpenAI wordmark, ChatGPT logo, Codex logo.
3. https://openai.com/brand/. ZIPs linked on the page:
   - https://assets.ctfassets.net/kftzwdyauwt9/1HZOG40P2AQ264b9J2jklX/c16adce3ceff2f2c98669a1c5e100dd9/OpenAI-logos.zip
   - https://assets.ctfassets.net/kftzwdyauwt9/1exDDHrBLBTSASb0tFm1dC/ae14d5e40ce969486e52455205d447aa/ChatGPT-logos.zip
   - https://assets.ctfassets.net/kftzwdyauwt9/2AG56hwUrWBCUH2PaLrLSq/0f4346b572a7f17cf59eef4b2322572c/Codex-logos.zip
4. The page gives no formats or sizes.
5. Terms (all on https://openai.com/brand/):
   - "By using our logos, you agree to our mark usage terms."
   - "Do use the logo only when it directly relates to OpenAI services."
   - "You may not alter the OpenAI trademarks in any manner"
6. What the page says about:
   - Editorial or blog use: not named. For press releases it says to contact partnercomms@openai.com and "Please do not publish anything without approval from OpenAI comms." That sits in the press-release paragraph, about "announcements, blogs or other communications" that go beyond the guidelines.
   - Commercial sites: not named as such.
   - Changing the asset: "Do use the logo exactly as provided". "Do not remove or crop" the clear space. Don't apply "unapproved colors, textures or effects". Don't use the logo "over a busy image".
   - Combining with other logos: the marks "must appear by themselves, with reasonable spacing" from other elements. Don't use the Blossom and the wordmark together.
   - Endorsement: "Don't misrepresent your relationship with OpenAI, imply endorsement". Implying sponsorship needs "express written permission".
   - Written permission: "Don't use the logo without permission or outside OpenAI's terms." Permission requests go to partnercomms@openai.com.
   - Screenshots: only in the Plugins section: "Don't use ChatGPT screenshots, recordings or simulated interfaces in promotional materials." and separate permission is needed "to show the ChatGPT interface in promotional materials". The page has no rule for screenshots in editorial articles.
   - Also: "Don't use the logo more prominently than your own or in unrelated contexts."
7. Unclear: whether an informational article "directly relates to OpenAI services" in the page's sense. The ROW terms point to the same page: "You may only use our name and logo in accordance with our Brand Guidelines" (https://openai.com/policies/row-terms-of-use/).

## Google (Gemini 3.8 Flash TTS, Gemini Transcribe 1, Gemini Live Duplex 1, Lyria 4 by Google DeepMind; YouTube dubbing; Genie 4, Gemini Robotics, Stitch, Gemini Nano in "other types")
1. Google: Gemini, YouTube.
2. Gemini primary logo, Gemini Spark logo (icon), YouTube logo, plus headshots and office photos.
3. Press Corner image library, https://blog.google/image-library/ (https://blog.google/press/ redirects there). Direct files listed in the page data:
   - Gemini logo: https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Gemini_PrimaryLogo_FullColor_1.original.png
   - Gemini Spark logo: https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Gemini_SparkIcon_4C.original.png
   - YouTube logo: https://storage.googleapis.com/gweb-uniblog-publish-prod/images/yt_logo_rgb_light.original.png
4. Sizes in the page data: Gemini logo PNG 1510×340, Gemini Spark 560×560, YouTube 794×178. I found no Lyria, Genie or DeepMind logo in the library.
5. Terms:
   - "Images on this page may be used for publication with credit: "Source: Google."" (https://blog.google/image-library/)
   - "Never use our logos and icons out of context" (https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/, the page about "books, articles, blog posts, podcasts")
   - "Include a legal attribution line when using any of Google's trademarks" (same page)
6. What the pages say about:
   - Editorial or blog use: the Books and media page covers "books, articles, blog posts, podcasts, and similar content". It says you can refer to Google products "by name in plain text, without needing to get our explicit permission". Do: "Include a prominent disclaimer of affiliation". Don't: imply editorial content is "authored by, or represents the views" of Google.
   - Commercial sites: not addressed directly. The brand guidance bans brand elements on merchandise and in contests.
   - Changing the asset and combining logos: the guidance page says "Don't imitate Google's logo or visual identity". I saw no specific crop or recolour rule on the pages I could open.
   - Endorsement: don't use brand elements in a way that "suggests a relationship, affiliation, sponsorship, or endorsement" (books and media page).
   - Written permission: plain-text references need none. "Product icons" are under "Ask first" on https://about.google/brand-resource-center/guidance/.
   - Screenshots: "You can use unaltered static screenshots or video captures of our products," and the logo or product icons, "for educational purposes in textbooks or other standard teaching materials" (https://about.google/brand-resource-center/guidance/). The current Books and media page only bans screenshots on book covers. I did not find a line on it allowing screenshots in blog posts. A search snippet claimed such a line exists, but it is not on the page as opened today.
7. Conflicts and unclear points:
   - Press Corner says its images "may be used for publication" with a credit. The brand guidance limits logos and screenshots and asks for an attribution line and a disclaimer.
   - It is not stated whether a commercial agency's blog counts as "publication".
   - The Gemini and YouTube product brand pages on the Partner Marketing Hub need a login: https://partnermarketinghub.withgoogle.com/brands/google-gemini/brand-introduction/ and https://partnermarketinghub.withgoogle.com/brands/youtube/overview/.
   - https://deepmind.google/press/ is a 404. I found no DeepMind press-image page.

## Adobe (Firefly, music and sound effects)
1. Adobe Firefly.
2. Product screenshots and box shots. The pages say third parties may not use logos or product icons.
3. Rules at https://www.adobe.com/legal/permissions/images-user-guides.html (screenshots), https://www.adobe.com/legal/permissions/trademarks.html (logos) and https://www.adobe.com/legal/permissions/icons-web-logos.html (icons). The pages offer no logo download for this use.
4. No formats given.
5. Terms (read through WebFetch; curl got a 403):
   - Screenshots: "You may use screenshots ... in video, or on websites, provided you meet the following guidelines" (images-user-guides page)
   - required credit line: "Adobe product screenshot(s) reprinted with permission from Adobe." (same page)
   - Logos: use of an Adobe corporate or product logo "is not allowed." (trademarks page, unless licensed)
6. What the pages say about:
   - Editorial use: "For use by the press in articles or other news reports, visit the Adobe Newsroom." I did not open the Newsroom.
   - Commercial sites: screenshots are allowed in advertising and on websites, under conditions.
   - Changing the asset: "You may not alter the screenshot in any way except to resize it." The whole screenshot is required, with no portions.
   - Endorsement: trademarks must not be used in a way that "expresses or implies Adobe sponsorship".
   - Written permission: none needed for screenshots that meet the criteria. "All other requests require written permission."
   - Screenshots: also no beta products and "You may not use screenshots that contain third-party content." Product icons: Adobe "does not allow the use of its product icons by third parties" in their products, except through a partnership.
7. Unclear: the page does not say whether a Firefly screenshot showing generated output counts as "third-party content". The pages have no Firefly-specific rules.

## DeepL (DeepL Voice, Aure v2)
1. DeepL.
2. Logos, "high-resolution product screenshots of the DeepL interface", media kit PDF (company information), leadership photos.
3. https://www.deepl.com/en/press, section "Resources". Files linked (not downloaded):
   - Logos ZIP: https://assets.ctfassets.net/pplyeawnfzc7/2vv9U6WXbhq7TteXDBMIAf/6da6c10c83676960468a3a8b58956757/DeepL_Official_Logo_-20250707T082253Z-1-001.zip
   - Product screenshots ZIP: https://assets.ctfassets.net/pplyeawnfzc7/6ggTVy4pBgRTx0gqYKN5Ih/3ef1df01766d4558096ff3fc70b8021c/product_2025_2.zip
   - Media kit PDF: https://images.ctfassets.net/pplyeawnfzc7/9bWeZuLJvPs1DcYHmD2U2/33f686abb27e92f817a82dfbebad048c/Media_Kit_Update_EN.pdf
   - Team photos ZIP: https://downloads.ctfassets.net/pplyeawnfzc7/3UBzriRGyqf6xOUGeK0ya0/d998ad3d0585ec31309200c126e48fe6/DeepL-Team-Nov-2026.zip
4. No sizes given.
5. Terms on the page:
   - "Download DeepL's logos for digital and print use here."
   - "Download high-resolution product screenshots of the DeepL interface."
   - "For press inquiries, please contact our team at press@deepl.com"
6. Editorial, commercial, changing the asset, endorsement, written permission, screenshots: the page states no rules on any of these. The API terms (https://www.deepl.com/en/pro-license, 8.3.3) cover showing the DeepL logo inside customer apps that use the API. Not this use.
7. Unclear: a search summary said DeepL's assets are "for editorial purposes only", but neither my curl copy nor WebFetch found that wording on https://www.deepl.com/en/press today. The media kit PDF may hold terms; I did not open it because it is a kit file.

## Speechmatics (Melia)
1. Speechmatics.
2. Logo, black (light backgrounds) and white (dark backgrounds).
3. https://www.speechmatics.com/brand. Files referenced in the page:
   - https://www.speechmatics.com/static/assets/logos/logo_speechmatics_black.svg (also .png, .jpg)
   - https://www.speechmatics.com/static/assets/logos/logo_speechmatics_white.svg (also .png, .jpg)
4. SVG, PNG and JPG. No pixel sizes given.
5. Terms (https://www.speechmatics.com/brand):
   - "Download our official logos and brand assets."
   - "Please follow our usage guidelines to maintain brand consistency across all materials."
   - Don't: "Recreate or modify the logo elements"
6. What the page says about:
   - Editorial or commercial use: not named.
   - Changing the asset: don't "Change the logo colours or add effects", "Rotate, skew, or distort the logo", or "Place the logo on busy or conflicting backgrounds". "Scale proportionally".
   - Endorsement and screenshots: not mentioned.
   - Permission: questions and extra assets go to marketing@speechmatics.com.
7. The page has no licence wording. It offers the logos and sets style rules only.

## Otter.ai
1. Otter.ai.
2. Logos (blue/white × vertical/horizontal), executive headshots.
3. https://otter.ai/media-kit. Logos ZIP: https://public.otter.ai/media-kit/otter+logos.zip. Single files, for example https://public.otter.ai/img/blue-horizontal.svg (also .png and the other variants).
4. PNG and SVG.
5. Terms (https://otter.ai/media-kit):
   - "Here are a collection of Otter marketing resources and identity guidelines"
   - "To make use of our marks or content not covered here, please contact us"
6. Editorial, commercial, changing the asset, endorsement, screenshots: none stated. The press page (https://otter.ai/press) says the media kit has "product screenshots", but the media kit page lists only logos and executive photos.
7. Unclear: the page says what is "covered" without stating what use is covered.

## Suno (v6, v6.1)
1. Suno.
2. No official brand, press or media page found. https://suno.com/press and https://suno.com/about/press return 404, and the about page has no brand links. Search results showed only third-party logo sites.
3. n/a.
4. n/a.
5. Terms (https://suno.com/terms, "Trademarks"):
   - Nothing grants "any license or right to use any of Suno Trademarks"
   - "without our prior written permission in each instance"
   - "Service Content": you agree not to "modify, copy, frame, scrape ... distribute" it
6. Written permission: needed for each use, per the terms. Screenshots: not named. The Service Content clause covers content and features of the Service.
7. See the Commons section for a Suno logo file.

## Meshy
1. Meshy (Meshy LLC).
2. A media kit page exists at https://www.meshy.ai/media-kit (localised copies such as /it/media-kit appear in search). It could not be opened: Cloudflare "Just a moment..." page with HTTP 403 via curl, and 403 via WebFetch. Search snippets describe wordmark and logomark files and rules, but those are not verified.
3. https://www.meshy.ai/media-kit (unread).
4. Unknown.
5. Terms for showing a model made on the free plan:
   - Licensing table, Free plan: "CC BY 4.0", "Yes, with attribution", "You own the output" (https://docs.meshy.ai/en/webapp/pricing)
   - "including for commercial projects, as long as you credit Meshy" (https://help.meshy.ai/en/articles/10137554-what-is-the-ownership-of-the-generated-models)
   - Suggested credit line on that help page: "Model created with Meshy – CC BY 4.0 License"
6. More on showing models:
   - Publishing to the Meshy Community: "The 3D model is shared under CC0." Uploaded images in such posts are "CC BY-NC 4.0" (same help page). So a community model is a possible source of a real Meshy-made model. The community pages are on www.meshy.ai, which I could not open.
   - On a paid plan, CC BY 4.0 models can be switched to Private, "including models you generated before you subscribed" (same help page).
   - Logo, endorsement and screenshot rules: not read, because the media kit and https://www.meshy.ai/terms-of-use both return 403.
7. Conflict: the post itself says Meshy's terms give Meshy ownership of free-plan output. I could not open those terms today to re-check. The docs and help pages I opened say "You own the output".

## Tripo (Holymolly Limited; Beijing VAST for the China site)
1. Tripo / Tripo3D / Tripo Studio.
2. No brand or press page found. https://www.tripo3d.com/en/brand, /press and /media-kit are 404. tripo3d.ai and studio.tripo3d.ai give 403 (Cloudflare). Press releases on Business Wire mention a press kit link, but that release returned 403 to curl.
3. n/a.
4. n/a.
5. Terms for showing a model made on the free plan, from three different documents:
   - Developer-site terms (Holymolly Ltd, "Last updated: July 11, 2025", Hong Kong law). For Free Users, "Tripo retains all rights", including to "publish" and "display" their Outputs (https://developers.tripo3d.ai/en/terms, 5.2.1).
   - China-site terms (北京哇嘶嗒科技有限公司, effective 29 Sept 2026; the terms say the service is for mainland China users only). Free content is public by default, and the user waives copyright so anyone may use it, quote: "复制、修改、传播或商业化利用" (copy, modify, distribute or commercially use; my translation). Buying a paid plan later does not undo that. The waiver "不涉及商标权" (does not cover trademark rights; my translation). (https://www.tripo3d.com/en/terms, 6.4)
   - The international terms the post cites (https://www.tripo3d.ai/terms) and the pricing and product-doc pages could not be opened (403).
6. What the pages say about:
   - Logos: China terms 6.1 say the "Tripo", "Tripo 3D", "Tripo Studio" and "VAST" logos belong to the company, and 6.2 bars using them without written consent. The developer terms bar framing "any trademark, logo" of the Company.
   - Screenshots: China terms say normal public sharing, including screenshots and screen recordings (截图、录屏), does not by itself breach the confidentiality clause.
   - Endorsement: not addressed.
7. Conflict: the developer-site terms (2025) say Tripo keeps all rights in free-plan outputs. The post describes the tripo3d.ai terms as letting anyone "commercially exploit" free models. The China terms waive rights in free content. Which document applies to an international free account was not checked, because tripo3d.ai is blocked.

## Rodin / Hyper3D (Deemos Tech)
1. Hyper3D platform, Rodin model (Rodin Gen-2.5).
2. No brand or press page found. https://hyper3d.ai/press is a 404, and search found press releases only, with contact hello@deemos.com.
3. n/a. 4. n/a.
5. Terms (https://hyper3d.ai/legal/terms):
   - "you may not make use of any IP" in the Service without "separate permission from the owner."
   - "We reserve all rights to the IP not granted expressly in these Agreements."
6. Written permission: needed (separate permission). Screenshots and endorsement: not addressed.
7. None.

## Spline (Spline AI)
1. Spline.
2. No brand kit. https://spline.design/brand, /press and /media-kit are all 404.
3. n/a. 4. n/a.
5. Terms (https://spline.design/terms):
   - "You shall not use the Company's or Site's name or trademarks"
   - nor create the impression the Company "endorses, or is in any way connected with you"
6. Endorsement: barred. Screenshots: not addressed.
7. The clause sits in a user-conduct list. It does not say whether it covers editorial mentions.

## Autodesk (Wonder 3D)
- Could not open. https://www.autodesk.com/company/legal-notices-trademarks/intellectual-property/copyright and https://www.autodesk.com/company/legal-notices-trademarks/trademarks/guidelines-for-use gave 403 to curl and WebFetch.
- A search snippet (not verified) says Autodesk has a "Pre-approved Use" for screenshots under "Usage Rules", and that logos need a specific agreement. Someone should open these in a browser.

## Microsoft (TRELLIS.2)
1. Microsoft. TRELLIS.2 is an open model, so the post would show model output rather than a Microsoft product UI.
2. Product screenshots and News Center images. Logos need a licence.
3. https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions (screenshots); https://news.microsoft.com/imagegallery/ (press images, not opened).
4. n/a.
5. Terms:
   - Logos, icons and similar "can never be used without an express license" (https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks)
   - Screenshots may be used "in videos, or on websites, provided that" the conditions are met (permissions page)
   - "You must include the following statement: "Used with permission from Microsoft."" (permissions page)
6. What the pages say about:
   - Editorial use: News Center images "may be used for editorial purposes only by the press and/or industry analysts".
   - Changing the asset: "Do not alter the screenshot except to resize it" and "Do not use portions of screenshots".
   - Other screenshot limits: no screenshots with third-party content or "an image of an identifiable individual", and no beta or splash screens.
   - Endorsement: don't "Imply Microsoft sponsorship, affiliation, or endorsement."
7. Not relevant to TRELLIS.2 unless a Microsoft product screen is shown.

## Tencent (Hunyuan3D-2.1)
- Could not open. https://www.tencent.com/en-us/media/library.html, https://www.tencent.com/newsroom/media-resources/brand-and-usage-guides/ and https://www.tencent.com/newsroom/media-resources/photos/ return HTTP 567 to curl and an empty page to WebFetch.
- A search snippet (not verified) says the media library images are "for editorial use only", with some pages adding "personal". Someone should open these in a browser.

## Nuance Labs (Emma, Nora, Nuplex 1.0, Nuance Live)
1. Nuance Labs, Inc.
2. No brand or press kit. https://www.nuancelabs.ai/press lists press coverage and the address media@nuancelabs.ai. The Series A release page (https://www.nuancelabs.ai/press/nuance-labs-series-a-release) and the Emma launch post (https://www.nuancelabs.ai/research/meet-emma-the-first-nuplex-persona) have images, but neither states terms for them.
3. n/a.
4. n/a.
5. Terms (https://app.nuancelabs.ai/terms, "Last Updated Date: November 9, 2026"):
   - Marks "may not be used without permission in connection with your ... products or services." (4.2)
   - "You may not use any Clip for any commercial purpose" (Clips are recorded parts of a conversation)
   - Nuance keeps all rights in the avatars' "images, voice, appearance ... likeness" (4.1)
6. What the terms say about:
   - Screenshots and recordings of Emma or Nora: the Clip rule bars commercial use of exported recordings. The avatar likeness stays Nuance's. The terms do not mention screenshots as such.
   - Endorsement: not addressed beyond the trademark clause.
7. Unclear: whether an illustration in a company blog counts as use "in connection with" the company's services.

## World Labs (Atlas)
1. World Labs.
2. No press or brand page. https://worldlabs.ai/press is a 404, and the about page has no press links.
3. n/a. 4. n/a.
5. Terms (https://worldlabs.ai/terms-of-service, "Trademarks"):
   - Marks "may not be copied, imitated or used ... without World Labs' prior written permission."
   - authorized use "must comply with World Labs' trademark and brand guidelines"
6. Written permission: required. Screenshots: not addressed. The terms count "the look and feel of the Services" among the trademarks.
7. None.

## Figma (Figma Make)
1. Figma.
2. Logos and a Brand Book.
3. https://www.figma.com/using-the-figma-brand/. Logos download: https://static.figma.com/uploads/4fbf4d754dbbc027ba1530205f8747cd97d532e5. Brand Book (download): https://static.figma.com/uploads/6645755656177435f83e10b48d9947645b55a033. Community file: https://www.figma.com/community/file/1124444401887822125.
4. No formats given.
5. Terms (https://www.figma.com/using-the-figma-brand/):
   - "Download and use the Figma logos consistent with these guidelines."
   - you can refer to Figma "in an informational context in articles, websites, etc."
   - your own branding "should be larger and more prominent than the Figma marks."
6. What the page says about:
   - Changing the asset: "Don't modify our marks in any way"
   - Endorsement: don't use the marks in a way that "inaccurately implies affiliation, sponsorship, or endorsement".
   - Screenshots: screenshots or video captures are allowed "for educational purposes in teaching materials and school projects."
   - Written permission: other uses go to press@figma.com.
7. The page says the marks may be used "to identify Figma or its products so long as you are truthful, fair, and not misleading".

## Ollama
1. Ollama.
2. No brand page found on ollama.com, and search showed only third-party logo sites.
3. n/a. See the Commons section for an Ollama logo file.
4. n/a.
5. Terms (https://ollama.com/terms):
   - "Ollama and its licensors retain all rights" in their "Service, software, trademarks, and content."
6. Nothing on editorial use, changing the asset or screenshots.
7. None.

## TypeSafe AI (Jev)
1. TypeSafe AI.
2. No brand or press page linked from https://typesafe.ai/.
3. n/a. 4. n/a.
5. Terms (https://typesafe.ai/legal/terms, 4):
   - "Except as expressly authorized by TypeSafe, you may not use the Materials."
   - The Materials include "visual interfaces, graphics, designs" of the Site.
6. Nothing on editorial use.
7. None.

## YouTube (automatic dubbing)
- The brand site https://brand.youtube/ (where https://www.youtube.com/howyoutubeworks/resources/brand-resources/ redirects) renders only with JavaScript. curl and WebFetch got no rule text. Image names hint at logo, icon and "promoting" sections.
- The YouTube logo is in Google's Press Corner (see Google). The YouTube brand page on the Partner Marketing Hub needs a login.

## Wikimedia Commons files (free-licence source)
Each file page states its licence. The public-domain ones carry Commons' trademark warning: "you have to ensure that you have the legal right to do so".
| File | Licence on the page | Size | URL |
|---|---|---|---|
| ElevenLabs logo.png (the "Updated Logo") | Public domain, under the text-logo threshold, plus the trademark warning | 1,988×257 PNG, 18 KB | https://commons.wikimedia.org/wiki/File:ElevenLabs_logo.png |
| ElevenLabs Logo 01.svg | CC BY-SA 4.0, uploader says "Own work" | SVG 694×90, 3 KB | https://commons.wikimedia.org/wiki/File:ElevenLabs_Logo_01.svg |
| DeepL logo.svg (2019 logo, source given as deepl.com press logo) | Public domain, text logo, plus the trademark warning | SVG 1,024×365, 6 KB | https://commons.wikimedia.org/wiki/File:DeepL_logo.svg |
| DeepL Logo - RGB.svg (June 2025) | CC BY-SA 4.0, uploader says "Own work" | SVG 512×232, 3 KB | https://commons.wikimedia.org/wiki/File:DeepL_Logo_-_RGB.svg |
| Suno logo July 2024.svg | Public domain, text logo, plus the trademark warning | SVG 512×125, 3 KB | https://commons.wikimedia.org/wiki/File:Suno_logo_July_2024.svg |
| Ollama-logo.svg (source: github.com/ollama/ollama docs/ollama-logo.svg) | MIT (Expat) licence | SVG 17×25, 7 KB | https://commons.wikimedia.org/wiki/File:Ollama-logo.svg |

Unclear:
- Two files are a company's logo uploaded as the uploader's "Own work" under CC BY-SA. The pages do not explain how the uploader holds that copyright.
- Neither CC BY-SA page carries the trademark warning.
- I found no Commons files for Otter.ai, Speechmatics, Meshy, Tripo, Spline, Hyper3D or World Labs.
- The Commons API rate-limited me (HTTP 429), so I searched for files through web search and then opened each file page.

---

## No terms found (pages exist, but state no permission; don't search them again)
- https://www.deepl.com/en/press: logos, product screenshots and media kit are offered with no usage terms on the page.
- https://otter.ai/press: links to the media kit and mentions screenshots, but states no terms.
- https://www.nuancelabs.ai/press, https://www.nuancelabs.ai/press/nuance-labs-series-a-release and https://www.nuancelabs.ai/research/meet-emma-the-first-nuplex-persona: images, no terms.
- https://hyper3d.ai/ and https://spline.design/: product images, no brand page.
- https://www.tripo3d.com/en (China site): images and a gallery, no brand page.
- https://developers.tripo3d.ai/en (showcase pages): no image terms seen.
- https://worldlabs.ai/ and https://worldlabs.ai/about: no press or brand page.
- https://typesafe.ai/: no press or brand page.
- https://suno.com/about: no press or brand page.
- https://ollama.com/ and https://ollama.com/blog: no brand page.
- https://deepmind.google/: no press-image page found (/press is a 404).

## Could not open (for the main session to try in a browser)
- https://www.meshy.ai/media-kit : Cloudflare 403 (curl and WebFetch)
- https://www.meshy.ai/terms-of-use : 403
- https://www.tripo3d.ai/terms , https://www.tripo3d.ai/pricing , https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits , https://studio.tripo3d.ai/ : 403
- https://www.businesswire.com/news/home/20250820723593/en/Tripo-the-Frontrunner-of-3D-AI-Boom-Supercharges-New-Era-in-Content-Creation-with-3.0-Upgrade (Tripo 3.0 press kit link) : 403
- https://www.adobe.com/legal/permissions/trademarks.html and its sub-pages : 403 to curl. Read through WebFetch only; check the quotes in a browser.
- https://news.adobe.com/ (Adobe Newsroom, press use) : not opened
- https://www.autodesk.com/company/legal-notices-trademarks/intellectual-property/copyright , https://www.autodesk.com/company/legal-notices-trademarks/trademarks/guidelines-for-use : 403
- https://www.tencent.com/newsroom/media-resources/brand-and-usage-guides/ , https://www.tencent.com/newsroom/media-resources/photos/ , https://www.tencent.com/en-us/media/library.html : HTTP 567 / empty
- https://brand.youtube/ : JavaScript only
- https://partnermarketinghub.withgoogle.com/brands/google-gemini/brand-introduction/ , https://partnermarketinghub.withgoogle.com/brands/youtube/overview/ : login required
- https://news.microsoft.com/imagegallery/ : not opened (TRELLIS.2 is a minor mention)
