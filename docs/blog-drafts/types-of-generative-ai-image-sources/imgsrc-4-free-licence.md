# Free-licence image sources for the generative AI post: Wikimedia Commons, free stock photos, open icon sets

Researcher 4 of 4. Checked 21 December 2026. Scope: free-licence sources only (not the makers' own sites). Nothing here is a legal conclusion: every line says what a page says, with its URL. Nothing was downloaded except HTML/JSON pages and licence text files.

How this was done:
- Wikimedia Commons: logo files found through Wikidata's logo property (P154/P8972), the images on each English Wikipedia article and Commons category listings (Commons full-text search returned "Search is currently too busy" most of the day, so some brands may have files I did not find). For each file I read the Commons API (`prop=imageinfo&iiprop=extmetadata`) and the rendered file page (`action=parse`). Rendered pages are saved in `p4/commons/`, API results in `p4/commons-meta.json` and `p4/commons-meta-2.json`.
- Unsplash, Pexels, Pixabay: curl got bot-check pages (saved as `p4/BLOCKED-curl-*.html`), so licence pages, search pages and photo pages were read with WebFetch. Quotes and URLs are in `p4/stock-sites-webfetch-notes.md`.
- Icon sets: licence, disclaimer and README files read from GitHub (saved in `p4/iconsets/`).
- All `p4/...` paths are under (scratch folder, not kept)/ .
- Quotes are kept under 15 words. Where a template's text is longer, the full wording is in the saved page.

## Summary table

Legend: PD-textlogo = Commons public-domain tag for simple text/shape logos; TM notice = Commons "Trademarked" template; FLAG = the licence looks disputed or questionable, see the brand section.

| Brand | Asset | Offered at (URL) | Terms in one line (quoted words) | Terms URL | Could open? |
|---|---|---|---|---|---|
| OpenAI (ChatGPT, Sora, Codex) | logo: ChatGPT-Logo.svg | https://commons.wikimedia.org/wiki/File%3AChatGPT-Logo.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: OpenAI logo 2025 (symbol).svg | https://commons.wikimedia.org/wiki/File%3AOpenAI_logo_2025_%28symbol%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: OpenAI logo 2025 (wordmark).svg | https://commons.wikimedia.org/wiki/File%3AOpenAI_logo_2025_%28wordmark%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: OpenAI Blossom and wordmark combination 2025.svg | https://commons.wikimedia.org/wiki/File%3AOpenAI_Blossom_and_wordmark_combination_2025.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: OpenAI Sora icon.png | https://en.wikipedia.org/wiki/File%3AOpenAI_Sora_icon.png | non-free: "protected by copyright"; "Any other uses ... may be copyright infringement"; TM notice: "may be subject to trademark laws" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: ChatGPT logo.svg | https://commons.wikimedia.org/wiki/File%3AChatGPT_logo.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: ChatGPT Atlas Logo.png | https://commons.wikimedia.org/wiki/File%3AChatGPT_Atlas_Logo.png | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: Tabler-icons brand-openai.svg | https://commons.wikimedia.org/wiki/File%3ATabler-icons_brand-openai.svg | MIT: "licensed under the Expat License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | logo: OpenAI Logo Since February 2025.png | https://commons.wikimedia.org/wiki/File%3AOpenAI_Logo_Since_February_2025.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | photo: Person holding the OpenAI icon.jpg | https://commons.wikimedia.org/wiki/File%3APerson_holding_the_OpenAI_icon.jpg | CC BY 4.0 International (attribution) | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | photo: Businessman using Smart Phone with ChatGPT (52917074749).jpg | https://commons.wikimedia.org/wiki/File%3ABusinessman_using_Smart_Phone_with_ChatGPT_%2852917074749%29.jpg | CC BY 2.0 Generic (attribution) | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | screenshot: ChatGPT screenshot.png | https://commons.wikimedia.org/wiki/File%3AChatGPT_screenshot.png | CC BY-SA 3.0 Unported (attribution, share-alike) | same page | yes (API + rendered page) |
| OpenAI (ChatGPT, Sora, Codex) | screenshot: Screenshot of OpenAI Codex.png | https://commons.wikimedia.org/wiki/File%3AScreenshot_of_OpenAI_Codex.png | CC0: "dedicated the work to the public domain" | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Anthropic logo.svg | https://commons.wikimedia.org/wiki/File%3AAnthropic_logo.svg | PD-textlogo: "does not meet the threshold of originality" | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Claude AI logo.svg | https://commons.wikimedia.org/wiki/File%3AClaude_AI_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Claude AI symbol.svg | https://commons.wikimedia.org/wiki/File%3AClaude_AI_symbol.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Claude Code loGO.png | https://commons.wikimedia.org/wiki/File%3AClaude_Code_loGO.png | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Claude icon.png | https://commons.wikimedia.org/wiki/File%3AClaude_icon.png | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | logo: Anthropic Logo 2.webp | https://commons.wikimedia.org/wiki/File%3AAnthropic_Logo_2.webp | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Anthropic (Claude, Claude Code) | screenshot: Claude chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3AClaude_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google Gemini logo 2025.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_logo_2025.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google Gemini icon 2025.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_icon_2025.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google Gemini logo.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google-gemini-icon.svg | https://commons.wikimedia.org/wiki/File%3AGoogle-gemini-icon.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google DeepMind logo.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_DeepMind_logo.svg | PD-textlogo: "does not meet the threshold of originality"; CC BY-SA 3.0 Unported (attribution, share-alike); TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: DeepMind new logo.svg | https://commons.wikimedia.org/wiki/File%3ADeepMind_new_logo.svg | PD-textlogo: "does not meet the threshold of originality"; CC BY-SA 3.0 Unported (attribution, share-alike); FLAG | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Gemma icon.png | https://commons.wikimedia.org/wiki/File%3AGemma_icon.png | Apache 2.0: "Licensed under the Apache License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google 2026 logo.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_2026_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google "G" logo.svg | https://commons.wikimedia.org/wiki/File%3AGoogle_%22G%22_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Google Meet icon (2026).svg | https://commons.wikimedia.org/wiki/File%3AGoogle_Meet_icon_%282026%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: YouTube full-color icon (2024).svg | https://commons.wikimedia.org/wiki/File%3AYouTube_full-color_icon_%282024%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | logo: Gemini sparkle v002.svg | https://commons.wikimedia.org/wiki/File%3AGemini_sparkle_v002.svg | PD-shape: "ineligible for copyright" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | photo: Google Bard with magnifying glass (52917382803).jpg | https://commons.wikimedia.org/wiki/File%3AGoogle_Bard_with_magnifying_glass_%2852917382803%29.jpg | CC BY 2.0 Generic (attribution) | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | screenshot: Gemini 2.5 Pro output example screenshot.webp | https://commons.wikimedia.org/wiki/File%3AGemini_2.5_Pro_output_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| Google (Gemini, Gemma, DeepMind) | screenshot: Google Gemini Screenshot (2026).png | https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_Screenshot_%282026%29.png | PD-shape: "ineligible for copyright"; PD-text: "The depicted text is ineligible for copyright" | same page | yes (API + rendered page) |
| Meta (Meta AI, Muse) | logo: Meta AI Logo (2026).svg | https://commons.wikimedia.org/wiki/File%3AMeta_AI_Logo_%282026%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Meta (Meta AI, Muse) | logo: Meta Platforms Inc. logo.svg | https://commons.wikimedia.org/wiki/File%3AMeta_Platforms_Inc._logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Meta (Meta AI, Muse) | logo: Meta AI Logo (Ring Only).svg | https://commons.wikimedia.org/wiki/File%3AMeta_AI_Logo_%28Ring_Only%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Meta (Meta AI, Muse) | screenshot: Llama chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3ALlama_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Grok-2025-logo.svg | https://commons.wikimedia.org/wiki/File%3AGrok-2025-logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Grok-feb-2025-logo.svg | https://commons.wikimedia.org/wiki/File%3AGrok-feb-2025-logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Grok logo (2023-2025).svg | https://commons.wikimedia.org/wiki/File%3AGrok_logo_%282023-2025%29.svg | PD-textlogo: "does not meet the threshold of originality"; CC BY-SA 4.0 International (attribution, share-alike); FLAG | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: SpaceXAI logo.svg | https://commons.wikimedia.org/wiki/File%3ASpaceXAI_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: XAI-Logo.svg | https://commons.wikimedia.org/wiki/File%3AXAI-Logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: SpaceX logo black.svg | https://commons.wikimedia.org/wiki/File%3ASpaceX_logo_black.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Cursor logo.svg | https://commons.wikimedia.org/wiki/File%3ACursor_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Anysphere logo 3.svg | https://commons.wikimedia.org/wiki/File%3AAnysphere_logo_3.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: Grok-icon.svg | https://commons.wikimedia.org/wiki/File%3AGrok-icon.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | logo: SpaceXAI 2026 logo.svg | https://commons.wikimedia.org/wiki/File%3ASpaceXAI_2026_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | screenshot: Grok chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3AGrok_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| SpaceXSI / xAI (Grok) and Cursor (Grok Build) | screenshot: Cursor Screenshot.png | https://commons.wikimedia.org/wiki/File%3ACursor_Screenshot.png | CC BY 4.0 International (attribution) | same page | yes (API + rendered page) |
| DeepSeek | logo: DeepSeek logo.svg | https://commons.wikimedia.org/wiki/File%3ADeepSeek_logo.svg | MIT: "licensed under the Expat License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| DeepSeek | logo: Deepseek-logo-icon.svg | https://commons.wikimedia.org/wiki/File%3ADeepseek-logo-icon.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| DeepSeek | logo: DeepSeek-icon.svg | https://commons.wikimedia.org/wiki/File%3ADeepSeek-icon.svg | MIT: "licensed under the Expat License" | same page | yes (API + rendered page) |
| DeepSeek | screenshot: DeepSeek chatbot example screenshot.png | https://commons.wikimedia.org/wiki/File%3ADeepSeek_chatbot_example_screenshot.png | PD-text: "The depicted text is ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: Qwen Logo.svg | https://commons.wikimedia.org/wiki/File%3AQwen_Logo.svg | Apache 2.0: "Licensed under the Apache License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: Alibaba en logo.svg | https://commons.wikimedia.org/wiki/File%3AAlibaba_en_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: Alibaba-Group-Logo.svg | https://en.wikipedia.org/wiki/File%3AAlibaba-Group-Logo.svg | non-free: "protected by copyright"; "Any other uses ... may be copyright infringement"; TM: "Certain commercial use of this image may also be trademark ..." | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: Alibaba Cloud.png | https://commons.wikimedia.org/wiki/File%3AAlibaba_Cloud.png | CC BY-SA 4.0 International (attribution, share-alike); FLAG | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: AlibabaCloudLogo.svg | https://commons.wikimedia.org/wiki/File%3AAlibabaCloudLogo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | logo: Qwen logo.svg | https://commons.wikimedia.org/wiki/File%3AQwen_logo.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Alibaba (Qwen, Wan, Alibaba Cloud) | screenshot: Qwen 3 chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3AQwen_3_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| Moonshot AI (Kimi) | logo: Moonshot AI logo 2.svg | https://en.wikipedia.org/wiki/File%3AMoonshot_AI_logo_2.svg | non-free: "protected by copyright"; "Any other uses ... may be copyright infringement"; TM: "Certain commercial use of this image may also be trademark ..." | same page | yes (API + rendered page) |
| Moonshot AI (Kimi) | screenshot: Kimi K2 chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3AKimi_K2_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| Z.ai (Zhipu AI) | logo: Z.ai (company logo).svg | https://commons.wikimedia.org/wiki/File%3AZ.ai_%28company_logo%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Z.ai (Zhipu AI) | logo: Z.ai (formerly Zhipu AI)(2025 logo).jpg | https://commons.wikimedia.org/wiki/File%3AZ.ai_%28formerly_Zhipu_AI%29%282025_logo%29.jpg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Z.ai (Zhipu AI) | logo: Zhipu AI.png | https://commons.wikimedia.org/wiki/File%3AZhipu_AI.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Mistral AI (Vibe, formerly Le Chat) | logo: Mistral AI logo (2025–).svg | https://commons.wikimedia.org/wiki/File%3AMistral_AI_logo_%282025%E2%80%93%29.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Mistral AI (Vibe, formerly Le Chat) | screenshot: Le Chat.png | https://commons.wikimedia.org/wiki/File%3ALe_Chat.png | PD-algorithm: "the work of a computer algorithm or artificial intelligence"; CC0: "dedicated the work to the public domain" | same page | yes (API + rendered page) |
| Mistral AI (Vibe, formerly Le Chat) | screenshot: Le Chat chatbot example screenshot.webp | https://commons.wikimedia.org/wiki/File%3ALe_Chat_chatbot_example_screenshot.webp | PD-algorithm: "the work of a computer algorithm or artificial intelligence" | same page | yes (API + rendered page) |
| Proton (Lumo) | logo: Proton AG Logo 02.svg | https://commons.wikimedia.org/wiki/File%3AProton_AG_Logo_02.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Proton (Lumo) | logo: Lumo x Proton Horizontal logo.png | https://commons.wikimedia.org/wiki/File%3ALumo_x_Proton_Horizontal_logo.png | PD-textlogo: "does not meet the threshold of originality"; CC BY 3.0 Unported (attribution); TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| Proton (Lumo) | logo: Proton Lumo Ic launcher-playstore.png | https://commons.wikimedia.org/wiki/File%3AProton_Lumo_Ic_launcher-playstore.png | GPL: "GNU General Public License" | same page | yes (API + rendered page) |
| Proton (Lumo) | screenshot: Proton Lumo PhoneScreenshot1.png | https://commons.wikimedia.org/wiki/File%3AProton_Lumo_PhoneScreenshot1.png | GPL: "GNU General Public License" | same page | yes (API + rendered page) |
| GitHub (Copilot) | logo: GitHub Copilot logo.svg | https://commons.wikimedia.org/wiki/File%3AGitHub_Copilot_logo.svg | PD-textlogo: "does not meet the threshold of originality" | same page | yes (API + rendered page) |
| GitHub (Copilot) | logo: GitHub logo 2013.svg | https://commons.wikimedia.org/wiki/File%3AGitHub_logo_2013.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| GitHub (Copilot) | logo: Codicons – copilot.svg | https://commons.wikimedia.org/wiki/File%3ACodicons_%E2%80%93_copilot.svg | CC BY 4.0 International (attribution); MIT: "licensed under the Expat License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Adobe (Firefly) | logo: Adobe Corporate logo.svg | https://commons.wikimedia.org/wiki/File%3AAdobe_Corporate_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Adobe (Firefly) | logo: Adobe Firefly Logo.svg | https://commons.wikimedia.org/wiki/File%3AAdobe_Firefly_Logo.svg | PD-textlogo: "does not meet the threshold of originality"; CC BY-SA 4.0 International (attribution, share-alike); TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| Adobe (Firefly) | logo: Adobe Firefly CC 2026 icon.svg | https://commons.wikimedia.org/wiki/File%3AAdobe_Firefly_CC_2026_icon.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Ideogram | logo: Ideogram logo black 2026.svg | https://en.wikipedia.org/wiki/File%3AIdeogram_logo_black_2026.svg | non-free: "protected by copyright"; "Any other uses ... may be copyright infringement"; TM: "Certain commercial use of this image may also be trademark ..." | same page | yes (API + rendered page) |
| Kuaishou (Kling) | logo: Kling-ai-logo-png.png | https://commons.wikimedia.org/wiki/File%3AKling-ai-logo-png.png | CC BY-SA 4.0 International (attribution, share-alike); FLAG | same page | yes (API + rendered page) |
| Kuaishou (Kling) | logo: Kuaishou logo.png | https://commons.wikimedia.org/wiki/File%3AKuaishou_logo.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| ByteDance (Seedream, Seedance, CapCut) | logo: ByteDance logo English.svg | https://commons.wikimedia.org/wiki/File%3AByteDance_logo_English.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| ByteDance (Seedream, Seedance, CapCut) | logo: Capcut-icon.svg | https://commons.wikimedia.org/wiki/File%3ACapcut-icon.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Canva | logo: Canva Logo.jpg | https://commons.wikimedia.org/wiki/File%3ACanva_Logo.jpg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| Stability AI | logo: Stability Ai — wordmark.png | https://commons.wikimedia.org/wiki/File%3AStability_Ai_%E2%80%94_wordmark.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Stability AI | photo: Homepage of STABILITY AI Website magnified on logo with magnifying glass (53146373922).jpg | https://commons.wikimedia.org/wiki/File%3AHomepage_of_STABILITY_AI_Website_magnified_on_logo_with_magnifying_glass_%2853146373922%29.jpg | CC BY 2.0 Generic (attribution) | same page | yes (API + rendered page) |
| Runway | logo: Runway Logo.png | https://commons.wikimedia.org/wiki/File%3ARunway_Logo.png | PD-textlogo: "does not meet the threshold of originality" | same page | yes (API + rendered page) |
| Runway | logo: Runway Black Logo SVG.svg | https://commons.wikimedia.org/wiki/File%3ARunway_Black_Logo_SVG.svg | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| HeyGen | logo: HeyGen logo.svg | https://commons.wikimedia.org/wiki/File%3AHeyGen_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Synthesia | logo: Synthesia Logo 2024.png | https://commons.wikimedia.org/wiki/File%3ASynthesia_Logo_2024.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Synthesia | logo: Synthesia Logo.png | https://commons.wikimedia.org/wiki/File%3ASynthesia_Logo.png | CC0: "dedicated the work to the public domain"; FLAG | same page | yes (API + rendered page) |
| ElevenLabs | logo: ElevenLabs Logo 03.svg | https://commons.wikimedia.org/wiki/File%3AElevenLabs_Logo_03.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| ElevenLabs | logo: ElevenLabs logo.png | https://commons.wikimedia.org/wiki/File%3AElevenLabs_logo.png | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| ElevenLabs | logo: ElevenLabs Logo 01.svg | https://commons.wikimedia.org/wiki/File%3AElevenLabs_Logo_01.svg | CC BY-SA 4.0 International (attribution, share-alike); FLAG | same page | yes (API + rendered page) |
| Otter | logo: Otter.ai Logo.svg | https://commons.wikimedia.org/wiki/File%3AOtter.ai_Logo.svg | PD-textlogo: "does not meet the threshold of originality" | same page | yes (API + rendered page) |
| Speechmatics | logo: SM-Icon-Dark Cyan1000.png | https://commons.wikimedia.org/wiki/File%3ASM-Icon-Dark_Cyan1000.png | CC BY 4.0 International (attribution); FLAG | same page | yes (API + rendered page) |
| DeepL | logo: DeepL logo.svg | https://commons.wikimedia.org/wiki/File%3ADeepL_logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Suno | logo: Suno AI icon.svg | https://commons.wikimedia.org/wiki/File%3ASuno_AI_icon.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Suno | logo: Suno logo July 2024.svg | https://commons.wikimedia.org/wiki/File%3ASuno_logo_July_2024.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Midjourney (named in the brief, not in the post) | logo: Midjourney Emblem — Discord.svg | https://commons.wikimedia.org/wiki/File%3AMidjourney_Emblem_%E2%80%94_Discord.svg | PD-shape: "ineligible for copyright"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Midjourney (named in the brief, not in the post) | logo: Midjourney Emblem.svg | https://commons.wikimedia.org/wiki/File%3AMidjourney_Emblem.svg | PD-shape: "ineligible for copyright"; CC0: "dedicated the work to the public domain"; TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| Autodesk (Wonder 3D) | logo: Autodesk Logo 2021.svg | https://commons.wikimedia.org/wiki/File%3AAutodesk_Logo_2021.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Microsoft, NVIDIA, Tencent (TRELLIS.2, Teams, Hunyuan3D) | logo: NVIDIA logo.svg | https://commons.wikimedia.org/wiki/File%3ANVIDIA_logo.svg | Apache 2.0: "Licensed under the Apache License"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Microsoft, NVIDIA, Tencent (TRELLIS.2, Teams, Hunyuan3D) | logo: Tencent logo 2017.svg | https://commons.wikimedia.org/wiki/File%3ATencent_logo_2017.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Microsoft, NVIDIA, Tencent (TRELLIS.2, Teams, Hunyuan3D) | logo: Microsoft logo (2012).svg | https://commons.wikimedia.org/wiki/File%3AMicrosoft_logo_%282012%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Microsoft, NVIDIA, Tencent (TRELLIS.2, Teams, Hunyuan3D) | logo: Microsoft Office Teams (2025–present).svg | https://commons.wikimedia.org/wiki/File%3AMicrosoft_Office_Teams_%282025%E2%80%93present%29.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Manus | logo: Manus logo.svg | https://en.wikipedia.org/wiki/File%3AManus_logo.svg | non-free: "protected by copyright"; "Any other uses ... may be copyright infringement"; TM: "Certain commercial use of this image may also be trademark ..." | same page | yes (API + rendered page) |
| Model Context Protocol | logo: Model Context Protocol logo.svg | https://commons.wikimedia.org/wiki/File%3AModel_Context_Protocol_logo.svg | PD-textlogo: "does not meet the threshold of originality"; MIT: "licensed under the Expat License"; TM notice: "may be protected as a trademark"; FLAG | same page | yes (API + rendered page) |
| Other names in the post (Figma, Ollama, Replit, Zoom) | logo: Figma-logo.svg | https://commons.wikimedia.org/wiki/File%3AFigma-logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Other names in the post (Figma, Ollama, Replit, Zoom) | logo: Ollama-logo.svg | https://commons.wikimedia.org/wiki/File%3AOllama-logo.svg | MIT: "licensed under the Expat License" | same page | yes (API + rendered page) |
| Other names in the post (Figma, Ollama, Replit, Zoom) | logo: New Replit Logo.svg | https://commons.wikimedia.org/wiki/File%3ANew_Replit_Logo.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| Other names in the post (Figma, Ollama, Replit, Zoom) | logo: Zoom Logo 2022.svg | https://commons.wikimedia.org/wiki/File%3AZoom_Logo_2022.svg | PD-textlogo: "does not meet the threshold of originality"; TM notice: "may be protected as a trademark" | same page | yes (API + rendered page) |
| ChatGPT, Grok, Gemini, Meta AI | photo: phone home screen with the four app icons (Salvador Rios) | https://unsplash.com/photos/smartphone-screen-displays-ai-app-icons-chatgpt-grok-meta-ai-gemini-tkkOCi1Wgx0 | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Muse (Meta), ChatGPT, Gemini, Suno | photo: phone with AI app icons (Caleb Oquendo, 11 Oct 2026) | https://www.pexels.com/photo/close-up-of-ai-app-icons-on-smartphone-40193375/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| Claude | photo: phone showing the "Ask Claude" screen (Tom Shutkin, 17 Dec 2026) | https://www.pexels.com/photo/smartphone-display-with-ask-claude-ui-41735695/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| DeepSeek | photo: phone on a table showing DeepSeek (Airam Dato-on) | https://www.pexels.com/photo/smartphone-displaying-ai-chatbot-interface-30479283/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| DeepSeek | photo: phone showing DeepSeek chat (Matheus Bertelli) | https://www.pexels.com/photo/smartphone-displaying-chat-interface-30530421/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| ChatGPT | photo: phone with ChatGPT on a keyboard (Zulfugar Karimov) | https://unsplash.com/photos/smartphone-screen-displaying-chatgpt-interface-on-keyboard-YaBg6nBPEWI | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Gemini | image of the Gemini start screen (Planet Volumes; page does not say photo or screenshot) | https://unsplash.com/photos/gemini-ai-interface-asking-where-should-we-start--watxsKZK9E | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Grok | photo: Grok interface on a desktop screen (Salvador Rios) | https://unsplash.com/photos/grok-ai-interface-with-a-question-prompt-M2YkFuHgXAY | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Midjourney | photo: screen with the word "mid - journey" (Jonathan Kemper, 2023) | https://unsplash.com/photos/a-close-up-of-a-computer-screen-with-the-words-mid-journey-on-it-hpz88a0NUS8 | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Cursor (now Grok Build) | photo: laptop showing the Cursor site (Aerps.com) | https://unsplash.com/photos/laptop-displays-the-ai-code-editor-website-wjFOjA2zXy8 | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| ChatGPT Atlas | image: Atlas logo on a big curved screen (BoliviaInteligente; no camera data) | https://unsplash.com/photos/chatgpt-atlas-logo-displayed-on-a-large-curved-screen-JsiYMHo8f_E | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| OpenAI | photo: OpenAI logo on a monitor (Andrew Neel, 2023) | https://www.pexels.com/photo/computer-monitor-with-openai-website-loading-screen-15863000/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| ChatGPT | photo: laptop showing ChatGPT (Hatice Baran, 2023) | https://www.pexels.com/photo/a-laptop-displaying-chatgpt-site-16037282/ | Pexels: "Attribution is not required."; "Don't imply endorsement of your product by people or brands on the imagery."; Terms: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ | yes (WebFetch; curl blocked) |
| Claude | image: Claude logo in glass shapes (Brecht Corbeel; no camera data) | https://unsplash.com/photos/W56tWqJ0Azo | Unsplash License: commercial use "without permission from or attributing the photographer"; licence "does not include the right to use" "Trademarks, logos, or brands that appear in Images" | https://unsplash.com/license , https://unsplash.com/terms | yes (WebFetch; curl blocked) |
| Many AI brands (see section C) | single-colour SVG icons (Simple Icons) | https://github.com/simple-icons/simple-icons | project "CC0 1.0 Universal"; disclaimer: "doesn't mean to imply that all icons within the project are also CC0" | https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md | yes |
| Many AI brands (see section C) | colour and mono SVG/PNG logos (Lobe Icons) | https://github.com/lobehub/lobe-icons | MIT License, "Copyright (c) 2023 LobeHub"; no trademark statement found | https://github.com/lobehub/lobe-icons/blob/master/LICENSE | yes |
| OpenAI, Claude, Anthropic, Gemini, Grok, DeepSeek, Qwen, Midjourney, Meta, others | line icons (Tabler Icons) | https://github.com/tabler/tabler-icons | MIT License; no trademark statement found | https://github.com/tabler/tabler-icons/blob/main/LICENSE | yes |
| OpenAI, Claude, Meta, Google, GitHub, others | brand icons (Font Awesome Free) | https://github.com/FortAwesome/Font-Awesome | "Icons: CC BY 4.0 License"; "All brand icons are trademarks of their respective owners." | https://github.com/FortAwesome/Font-Awesome/blob/7.x/LICENSE.txt | yes |
| Codex, TypeSafe AI, others | SVG logos (SVGL) | https://svgl.app/ | MIT License, "Copyright (c) 2022 Pablo Hdez"; no trademark statement on svgl.app | https://github.com/pheralb/svgl/blob/main/LICENSE | yes |

## What the Commons pages say on the brief's six points

These are the standard texts that appear on the file pages above (full text in the saved pages):
- PD-textlogo pages say the logo "does not meet the threshold of originality needed for copyright protection" and add that it "may still be subject to other restrictions". PD-shape pages say the image "is ineligible for copyright and therefore in the public domain".
- The Trademarked template says the work "may be protected as a trademark in some jurisdictions" and that "you have to ensure that you have the legal right to do so". It links to the Commons general disclaimer. It says nothing specific about editorial, blog or commercial use.
- CC BY and CC BY-SA pages require credit ("You must give appropriate credit"), and their text says not "in any way that suggests the licensor endorses you or your use". CC BY-SA adds share-alike for adaptations. CC0 pages say "You can copy, modify, distribute and perform the work, even for commercial purposes".
- English Wikipedia non-free logo pages (not on Commons) say the logo "is protected by copyright", that "Any other uses of this image, on Wikipedia or elsewhere, may be copyright infringement", and that "Certain commercial use of this image may also be trademark infringement."
- None of the Commons pages addresses changing the logo (crop, recolour, combining) or needing written permission, except through the licence texts above. None of them is the brand owner's own permission: uploaders are Wikimedia volunteers (a few usernames suggest company staff, noted below, but the pages do not confirm it).
- Screenshots: the Commons screenshot files listed below carry the uploader's licence. Whether that covers the product's interface is not stated in a way I can quote as settled; see each record.

## Per brand

### OpenAI (ChatGPT, Sora, Codex)

Notes: `ChatGPT-Logo.svg` had two deletion requests, both closed as kept: 3 July 2025 "Kept: Nomination withdrawn." and 2 July 2026 "Kept: per COM:INUSE." (https://commons.wikimedia.org/wiki/Commons:Deletion_requests/File:ChatGPT-Logo.svg, read via WebFetch). `OpenAI Logo Since February 2025.png` carries a {{Delete}} template (open deletion request). The Sora icon exists only as a non-free English Wikipedia file. No Codex or Skydive logo file found; Commons has Codex screenshots. Three photos on Commons show OpenAI/ChatGPT branding (records below).

**ChatGPT-Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AChatGPT-Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/ef/ChatGPT-Logo.svg
- Format: image/svg+xml, 512x512 px, 1739 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: OpenAI. Source field: Own work based on: ChatGPT-Logo.png
- Uploader: 丁志仁, 2024-02-14
- Flags: page links to deletion request page(s): https://commons.wikimedia.org/wiki/Commons:Deletion_requests/File:ChatGPT-Logo.svg

**OpenAI logo 2025 (symbol).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOpenAI_logo_2025_%28symbol%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/66/OpenAI_logo_2025_%28symbol%29.svg
- Format: image/svg+xml, 512x507 px, 1894 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: OpenAI. Source field: This file was derived from: OpenAI logo 2025.svg
- Uploader: Yayan550, 2025-02-05 (latest version: Yedaman54, 2026-08-24)

**OpenAI logo 2025 (wordmark).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOpenAI_logo_2025_%28wordmark%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/a/af/OpenAI_logo_2025_%28wordmark%29.svg
- Format: image/svg+xml, 512x138 px, 1799 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: OpenAI. Source field: https://openai.com/brand/
- Uploader: Yayan550, 2025-02-05

**OpenAI Blossom and wordmark combination 2025.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOpenAI_Blossom_and_wordmark_combination_2025.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/04/OpenAI_Blossom_and_wordmark_combination_2025.svg
- Format: image/svg+xml, 512x139 px, 2954 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: OpenAI. Source field: https://openai.com/brand/
- Uploader: ElijahPepe, 2025-02-04

**OpenAI Sora icon.png** (logo)
- Page: https://en.wikipedia.org/wiki/File%3AOpenAI_Sora_icon.png (English Wikipedia only (local non-free file, not on Commons)). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/en/2/29/OpenAI_Sora_icon.png
- Format: image/png, 315x316 px, 106846 bytes
- Licence tag(s) on page: non-free (en.wikipedia) (API: Fair use; attribution required: None)
- Licence wording on page: "This image is a copyright -protected computer icon of a computer program ."
- Trademark notice on page: "This work contains material which may be subject to trademark laws in one or ..."
- Author field: OpenAI. Source field: https://openai.com/vi-VN/sora/
- Uploader: Hwi.padam, 2025-11-28 (latest version: DatBot, 2025-11-30)

**ChatGPT logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AChatGPT_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg
- Format: image/svg+xml, 512x512 px, 972 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Original: OpenAI Vector: Zhing Za. Source field: This vector image includes elements that have been taken or adapted from this file:
- Uploader: Aerrapc, 2023-02-10 (latest version: QuickQuokka, 2023-09-03)

**ChatGPT Atlas Logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AChatGPT_Atlas_Logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/a/af/ChatGPT_Atlas_Logo.png
- Format: image/png, 620x622 px, 240855 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: ChatGPT. Source field: https://cdn.openai.com/chatgpt/ctf-cdn/icon-a6dcee5a.mp4
- Uploader: WhatADrag07, 2025-10-24

**Tabler-icons brand-openai.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ATabler-icons_brand-openai.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/05/Tabler-icons_brand-openai.svg
- Format: image/svg+xml, 24x24 px, 834 bytes
- Licence tag(s) on page: MIT (API: MIT; attribution required: true)
- Licence wording on page: "This file is licensed under the Expat License , sometimes known as the MIT ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Tabler ( https://github.com/tabler / https://web.archive.org/web/20230424163711/https://github.com/tabler ). Source field: https://github.com/tabler/tabler-icons Archive link: https://web.archive.org/web/20230424163545/https://github.com/tabler/tabler-icons tabler-icons-master\icons https://tabler-icons.io/ Archive link: https://web.archive.
- Uploader: PantheraLeo1359531, 2023-04-25
- Flags: licence is the one on the code repository the file came from (source field)

**OpenAI Logo Since February 2025.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOpenAI_Logo_Since_February_2025.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/4b/OpenAI_Logo_Since_February_2025.png
- Format: image/png, 607x164 px, 21789 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: OpenAI. Source field: https://openai.com/
- Uploader: Yass2929, 2025-02-06 (latest version: DatBot, 2025-02-07)
- Flags: MARKED FOR DELETION / DISPUTED: {{Delete}}, {{Deletion template tag}}, Category:Deletion requests July 2026; page links to deletion request page(s): https://commons.wikimedia.org/wiki/Commons:Deletion_requests/2026/12/21, https://commons.wikimedia.org/wiki/Commons:Deletion_requests/File:OpenAI_Logo_Since_February_2025.png

**Person holding the OpenAI icon.jpg** (photo)
- Page: https://commons.wikimedia.org/wiki/File%3APerson_holding_the_OpenAI_icon.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/03/Person_holding_the_OpenAI_icon.jpg
- Format: image/jpeg, 1313x1751 px, 726735 bytes
- Licence tag(s) on page: CC BY 4.0 International (API: CC BY 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 4.0 International license."
- Trademark notice on page: none
- Author field: FoxTPNL. Source field: Own work
- Uploader: FoxTPNL, 2026-08-29

**Businessman using Smart Phone with ChatGPT (52917074749).jpg** (photo)
- Page: https://commons.wikimedia.org/wiki/File%3ABusinessman_using_Smart_Phone_with_ChatGPT_%2852917074749%29.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c4/Businessman_using_Smart_Phone_with_ChatGPT_%2852917074749%29.jpg
- Format: image/jpeg, 4263x2961 px, 7889570 bytes
- Licence tag(s) on page: CC BY 2.0 Generic (API: CC BY 2.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 2.0 Generic license."
- Trademark notice on page: none
- Author field: Jernej Furman from Slovenia. Source field: Businessman using Smart Phone with ChatGPT
- Uploader: Yacàwotçã, 2023-07-06
- Flags: photo imported from Flickr (licence per the Flickr page as reviewed on Commons)

**ChatGPT screenshot.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AChatGPT_screenshot.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/0a/ChatGPT_screenshot.png
- Format: image/png, 2160x1620 px, 405721 bytes
- Licence tag(s) on page: CC BY-SA 3.0 Unported (API: CC BY-SA 3.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution-Share Alike 3.0 Unported license."
- Trademark notice on page: none
- Author field: IP address is the worst2. Source field: Own work
- Uploader: IP address is the worst2, 2023-08-07
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

**Screenshot of OpenAI Codex.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AScreenshot_of_OpenAI_Codex.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/e2/Screenshot_of_OpenAI_Codex.png
- Format: image/png, 5096x2656 px, 3212041 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Wikideas1. Source field: Own work
- Uploader: Wikideas1, 2026-07-29
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Unsplash Zulfugar Karimov (ChatGPT on phone), BoliviaInteligente (ChatGPT Atlas logo), Salvador Rios (ChatGPT icon among others); Pexels Andrew Neel (OpenAI logo on monitor, 2023), Hatice Baran (ChatGPT on laptop, 2023), Caleb Oquendo (ChatGPT icon among others). See section B.

Icon sets: Lobe Icons (OpenAI, Sora, Codex), Tabler Icons (brand-openai), Font Awesome Free (openai). Not in Simple Icons.

### Anthropic (Claude, Claude Code)

Notes: `Anthropic logo.svg` was first uploaded to English Wikipedia as "a non-free logo" (its upload log says so) and later moved to Commons with the PD-textlogo tag. Four Claude/Anthropic files carry CC0 dedications by uploaders whose pages show no link to Anthropic and no permission ticket (see flags); `Anthropic Logo 2.webp` names brandfetch.com as author and source.

**Anthropic logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAnthropic_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg
- Format: image/svg+xml, 1024x115 px, 1969 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: Anthropic. Source field: Own work
- Uploader: Mr.Fine24, 2023-07-01

**Claude AI logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AClaude_AI_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/8a/Claude_AI_logo.svg
- Format: image/svg+xml, 690x148 px, 6003 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Anthropic. Source field: https://claude.ai/
- Uploader: Aidenios, 2024-08-02 (latest version: 人人生來平等, 2024-08-03)

**Claude AI symbol.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AClaude_AI_symbol.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/b0/Claude_AI_symbol.svg
- Format: image/svg+xml, 512x512 px, 1155 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Claude Logo Symbol. Source field: https://www.anthropic.com
- Uploader: Katoirc, 2025-04-27 (latest version: Giga Bang, 2026-04-28)
- Flags: a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown

**Claude Code loGO.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AClaude_Code_loGO.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c2/Claude_Code_loGO.png
- Format: image/png, 2000x2000 px, 108189 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: WOTW2026. Source field: Own work
- Uploader: WOTW2026, 2026-05-20
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**Claude icon.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AClaude_icon.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/79/Claude_icon.png
- Format: image/png, 415x413 px, 32815 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Logoover23. Source field: Own work
- Uploader: Logoover23, 2026-05-19
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**Anthropic Logo 2.webp** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAnthropic_Logo_2.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/d/da/Anthropic_Logo_2.webp
- Format: image/webp, 800x90 px, 6810 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: https://brandfetch.com/anthropic.com?view=library&library=default&collection=logos&asset=idBLFXf2oS. Source field: https://brandfetch.com/anthropic.com?view=library&library=default&collection=logos&asset=idBLFXf2oS
- Uploader: Osamaalshuaili, 2025-02-26
- Flags: a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown; source field names a third-party logo website, not the brand owner

**Claude chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AClaude_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/81/Claude_chatbot_example_screenshot.webp
- Format: image/webp, 594x599 px, 73592 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Anthropic PBC Screenshot: VulcanSphere. Source field: Self-taken; derivative work
- Uploader: VulcanSphere, 2024-12-10 (latest version: VulcanSphere, 2025-06-13)
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Pexels Tom Shutkin ("Ask Claude" on phone, 17 Dec 2026); Unsplash Brecht Corbeel (Claude and Anthropic logos in glass styles; no camera data). See section B.

Icon sets: Simple Icons (Anthropic, Claude, Claude Code), Lobe Icons (Anthropic, Claude, ClaudeCode), Tabler Icons (brand-anthropic, brand-claude), Font Awesome Free (claude).

### Google (Gemini, Gemma, DeepMind)

Notes: `Gemma icon.png` is tagged Apache 2.0 with the source given as Google DeepMind's gemma GitHub repository. `Google DeepMind logo.svg` and `DeepMind new logo.svg` carry PD-textlogo and a CC BY-SA 3.0 licence from the uploader at the same time. Nothing found for Nano Banana, Lyria, Genie or Stitch. YouTube and Meet icons are listed because the post names them.

**Google Gemini logo 2025.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_logo_2025.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/d/d9/Google_Gemini_logo_2025.svg
- Format: image/svg+xml, 288x65 px, 15703 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google LLC. Source field: Extracted from About Gemini (Inline SVG)
- Uploader: Yayan550, 2025-07-02

**Google Gemini icon 2025.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_icon_2025.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/1d/Google_Gemini_icon_2025.svg
- Format: image/svg+xml, 512x512 px, 8712 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google LLC. Source field: Extracted from About Gemini (Inline SVG)
- Uploader: Yayan550, 2025-07-02 (latest version: Usertoop, 2025-07-28)

**Google Gemini logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg
- Format: image/svg+xml, 344x127 px, 6747 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google. Source field: https://gemini.google.com
- Uploader: AppGoo0011, 2024-02-22

**Google-gemini-icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle-gemini-icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/8f/Google-gemini-icon.svg
- Format: image/svg+xml, 512x512 px, 599 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Rolexsyntax. Source field: Own work
- Uploader: Rolexsyntax, 2024-08-26
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**Google DeepMind logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_DeepMind_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/d/dc/Google_DeepMind_logo.svg
- Format: image/svg+xml, 512x84 px, 17612 bytes
- Licence tag(s) on page: PD-textlogo, CC BY-SA 3.0 Unported (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google DeepMind. Source field: Own work based on: File:GoogleDeepMindLogo.png by User:4shadoww
- Uploader: Haley.Parrot, 2023-11-07
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**DeepMind new logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepMind_new_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/6a/DeepMind_new_logo.svg
- Format: image/svg+xml, 512x119 px, 5208 bytes
- Licence tag(s) on page: PD-textlogo, CC BY-SA 3.0 Unported (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: Google DeepMind. Source field: Logo may be based here
- Uploader: Haley.Parrot, 2023-11-07
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**Gemma icon.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGemma_icon.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/6d/Gemma_icon.png
- Format: image/png, 785x785 px, 85549 bytes
- Licence tag(s) on page: Apache 2.0 (API: Apache License 2.0; attribution required: true)
- Licence wording on page: "Licensed under the Apache License , Version 2.0 (the "License"); you may not use ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google DeepMind. Source field: https://github.com/google-deepmind/gemma/blob/92a84b68456f73221f881860892beaed06d6e895/docs/images/favicon.png
- Uploader: Newslinger, 2026-04-11
- Flags: licence is the one on the code repository the file came from (source field)

**Google 2026 logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_2026_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/ee/Google_2026_logo.svg
- Format: image/svg+xml, 270x82 px, 3211 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google LLC. Source field: https://www.google.com/ (with explaination about the font sourced from Linkedin )
- Uploader: Yayan550, 2026-05-22

**Google "G" logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_%22G%22_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg
- Format: image/svg+xml, 24x24 px, 742 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google LLC. Source field: google.com Google icon-Sep15 Google "G" Logo
- Uploader: SLembas, 2015-09-02 (latest version: Leonel Sohns, 2023-08-22)

**Google Meet icon (2026).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Meet_icon_%282026%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/e4/Google_Meet_icon_%282026%29.svg
- Format: image/svg+xml, 176x138 px, 3870 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Google. Source field: https://workspace.google.com/products/meet/
- Uploader: Yayan550, 2026-05-20 (latest version: Yayan550, 2026-05-20)

**YouTube full-color icon (2024).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AYouTube_full-color_icon_%282024%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/fd/YouTube_full-color_icon_%282024%29.svg
- Format: image/svg+xml, 1184x816 px, 1376 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Original: Google, Inc. Vector: Logopedia. Source field: This file was derived from: YouTube 2024.svg (original source from https://static.wikia.nocookie.net/logopedia/images/9/9f/YouTube_icon_2024.svg/revision/latest?cb=20240718123533 )
- Uploader: Yayan550, 2024-10-18

**Gemini sparkle v002.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGemini_sparkle_v002.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/5/51/Gemini_sparkle_v002.svg
- Format: image/svg+xml, 28x28 px, 1144 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: none
- Author field: Google. Source field: https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg
- Uploader: Sebbog13, 2024-12-02

**Google Bard with magnifying glass (52917382803).jpg** (photo)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Bard_with_magnifying_glass_%2852917382803%29.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c3/Google_Bard_with_magnifying_glass_%2852917382803%29.jpg
- Format: image/jpeg, 6720x4247 px, 8688240 bytes
- Licence tag(s) on page: CC BY 2.0 Generic (API: CC BY 2.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 2.0 Generic license."
- Trademark notice on page: none
- Author field: Jernej Furman from Slovenia. Source field: Google Bard with magnifying glass
- Uploader: Yacàwotçã, 2023-07-06
- Flags: photo imported from Flickr (licence per the Flickr page as reviewed on Commons)

**Gemini 2.5 Pro output example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AGemini_2.5_Pro_output_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/2a/Gemini_2.5_Pro_output_example_screenshot.webp
- Format: image/webp, 1207x593 px, 44934 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Google LLC Screenshot: VulcanSphere. Source field: Self-taken; derivative work
- Uploader: VulcanSphere, 2025-09-03
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

**Google Gemini Screenshot (2026).png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AGoogle_Gemini_Screenshot_%282026%29.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Gemini_Screenshot_%282026%29.png
- Format: image/png, 1920x1080 px, 441188 bytes
- Licence tag(s) on page: PD-shape, PD-text (API: Public domain; attribution required: false)
- Licence wording on page: "The depicted text is ineligible for copyright and therefore in the public domain because ..."
- Trademark notice on page: none
- Author field: Google. Source field: gemini.google.com
- Uploader: Paowee, 2025-03-20 (latest version: Paowee, 2026-11-12)
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Unsplash Planet Volumes (Gemini start screen), Salvador Rios (Gemini icon among others); Pexels Caleb Oquendo (Gemini icon among others); Pexels Markus Winkler Scrabble-tile photos spelling GEMINI and DEEPMIND (no logos). See section B.

Icon sets: Simple Icons (Google Gemini, DeepMind), Lobe Icons (Gemini, Gemma, DeepMind, NanoBanana, Google), Tabler Icons (brand-google-gemini, brand-google), Font Awesome Free (google, youtube, chrome).

### Meta (Meta AI, Muse)

Notes: `Meta AI Logo (2026).svg` and the ring-only version are both PD-textlogo with a trademark notice. No separate Muse logo file found on Commons. The Llama screenshot shows Meta's earlier chatbot.

**Meta AI Logo (2026).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMeta_AI_Logo_%282026%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/2f/Meta_AI_Logo_%282026%29.svg
- Format: image/svg+xml, 800x800 px, 49407 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Meta Platforms, Inc.. Source field: https://accountscenter.facebook.com/profiles (accessed on 2026 April 10 00:23 UTC+08:00) https://meta.ai/images/meta-ai-orbit-logo-gradient-3d_light.svg (accessed on 2026 April 27 02:12 UTC+08:00)
- Uploader: Ethan8192, 2026-04-09 (latest version: Ethan8192, 2026-04-26)

**Meta Platforms Inc. logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMeta_Platforms_Inc._logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg
- Format: image/svg+xml, 948x191 px, 3383 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Meta Platforms. Source field: about.meta.com/brand/resources/meta/company-brand
- Uploader: Thibaut120094, 2021-10-28 (latest version: Pendethan, 2023-06-20)

**Meta AI Logo (Ring Only).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMeta_AI_Logo_%28Ring_Only%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/bd/Meta_AI_Logo_%28Ring_Only%29.svg
- Format: image/svg+xml, 16x16 px, 5339 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Meta Platforms, Inc.. Source field: https://accountscenter.facebook.com/profiles (accessed on 2026 April 07 23:51 UTC+08:00)
- Uploader: Ethan8192, 2026-04-03 (latest version: Ethan8192, 2026-04-07)

**Llama chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3ALlama_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/e8/Llama_chatbot_example_screenshot.webp
- Format: image/webp, 587x435 px, 23698 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Meta AI Screenshot: VulcanSphere. Source field: Self-taken; derivative work from https://www.meta.ai/
- Uploader: VulcanSphere, 2024-12-13 (latest version: VulcanSphere, 2025-07-01)
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Unsplash Salvador Rios (Meta AI icon among others); Pexels Caleb Oquendo (Muse icon among others). See section B.

Icon sets: Simple Icons (Meta, Meta AI), Lobe Icons (Meta, MetaAI, Muse), Tabler Icons (brand-meta), Font Awesome Free (meta).

### SpaceXSI / xAI (Grok) and Cursor (Grok Build)

Notes: on Wikipedia the xAI article now resolves to "SpaceXSI", and Commons has a category "SpaceX Super Intelligence logos". `Grok logo (2023-2025).svg` carries PD-textlogo plus the uploader's own CC BY-SA 4.0. Cursor files are listed here because the post says Cursor was renamed Grok Build; no Grok Build logo was found.

**Grok-2025-logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGrok-2025-logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/5/51/Grok-2025-logo.svg
- Format: image/svg+xml, 512x142 px, 1668 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: X.AI Corp.. Source field: https://grok.com
- Uploader: Max1298, 2025-01-03

**Grok-feb-2025-logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGrok-feb-2025-logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/f7/Grok-feb-2025-logo.svg
- Format: image/svg+xml, 512x192 px, 2380 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: X.AI Corp.. Source field: https://grok.com
- Uploader: Max1298, 2025-02-26

**Grok logo (2023-2025).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGrok_logo_%282023-2025%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/8b/Grok_logo_%282023-2025%29.svg
- Format: image/svg+xml, 512x175 px, 2076 bytes
- Licence tag(s) on page: PD-textlogo, CC BY-SA 4.0 International (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: Xheea. Source field: Own work
- Uploader: Xheea, 2023-11-06
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**SpaceXAI logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASpaceXAI_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/63/SpaceXAI_logo.svg
- Format: image/svg+xml, 205x25 px, 2139 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Space Exploration Technologies Corp.. Source field: spacex.ai
- Uploader: Олексій Непота, 2026-07-07

**XAI-Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AXAI-Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/5/57/XAI-Logo.svg
- Format: image/svg+xml, 512x568 px, 399 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: X.AI Corp.. Source field: https://x.ai/
- Uploader: CordAxyl, 2024-09-12

**SpaceX logo black.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASpaceX_logo_black.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/2e/SpaceX_logo_black.svg
- Format: image/svg+xml, 512x64 px, 1211 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: SpaceX. Source field: https://www.spacex.com/
- Uploader: Saucy, 2020-05-31

**Cursor logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ACursor_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/42/Cursor_logo.svg
- Format: image/svg+xml, 800x195 px, 6200 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Anysphere. Source field: https://cursor.com
- Uploader: Nawrocki85, 2025-10-31

**Anysphere logo 3.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAnysphere_logo_3.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/29/Anysphere_logo_3.svg
- Format: image/svg+xml, 3740x1071 px, 7487 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Unknown author Unknown author. Source field: https://www.anysphere.com/
- Uploader: Global Donald, 2025-08-09

**Grok-icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGrok-icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/f9/Grok-icon.svg
- Format: image/svg+xml, 512x510 px, 1148 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Usertoop. Source field: Own work
- Uploader: Usertoop, 2025-07-28
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**SpaceXAI 2026 logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASpaceXAI_2026_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/81/SpaceXAI_2026_logo.svg
- Format: image/svg+xml, 240x92 px, 737 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: SpaceXAI. Source field: https://x.ai/
- Uploader: Hwi.padam, 2026-07-07

**Grok chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AGrok_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/d/d9/Grok_chatbot_example_screenshot.webp
- Format: image/webp, 812x644 px, 78604 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: xAI Screenshot: VulcanSphere. Source field: Self-taken; derivative work
- Uploader: VulcanSphere, 2024-12-10 (latest version: VulcanSphere, 2025-06-16)
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

**Cursor Screenshot.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3ACursor_Screenshot.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/44/Cursor_Screenshot.png
- Format: image/png, 1920x1080 px, 232061 bytes
- Licence tag(s) on page: CC BY 4.0 International (API: CC BY 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 4.0 International license."
- Trademark notice on page: none
- Author field: Newmcpe. Source field: Own work
- Uploader: Newmcpe, 2025-10-25
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Unsplash Salvador Rios (Grok icon among others; Grok interface on desktop), Aerps.com (Cursor site on laptop). See section B.

Icon sets: Lobe Icons (Grok, XAI, Cursor), Tabler Icons (brand-grok), Simple Icons (Cursor only).

### DeepSeek

Notes: the main file `DeepSeek logo.svg` is tagged MIT, with the source given as GitHub and "Copyright © 2023 DeepSeek" in the licence text. `DeepSeek-icon.svg` is also tagged MIT (source: chat.deepseek.com). `Deepseek-logo-icon.svg` is a CC0 own-work claim.

**DeepSeek logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepSeek_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/ec/DeepSeek_logo.svg
- Format: image/svg+xml, 512x109 px, 7649 bytes
- Licence tag(s) on page: MIT (API: MIT; attribution required: true)
- Licence wording on page: "This file is licensed under the Expat License , sometimes known as the MIT ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: DeepSeek. Source field: GitHub
- Uploader: Lordoftheoats, 2025-01-27
- Flags: licence is the one on the code repository the file came from (source field)

**Deepseek-logo-icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepseek-logo-icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/ba/Deepseek-logo-icon.svg
- Format: image/svg+xml, 512x510 px, 3174 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Usertoop. Source field: Own work
- Uploader: Usertoop, 2025-07-28
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

**DeepSeek-icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepSeek-icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/9/95/DeepSeek-icon.svg
- Format: image/svg+xml, 512x512 px, 3605 bytes
- Licence tag(s) on page: MIT (API: MIT; attribution required: true)
- Licence wording on page: "This file is licensed under the Expat License , sometimes known as the MIT ..."
- Trademark notice on page: none
- Author field: Unknown author Unknown author. Source field: chat.deepseek.com (logged in)
- Uploader: Heroblineg, 2025-06-30
- Flags: licence is the one on the code repository the file came from (source field)

**DeepSeek chatbot example screenshot.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepSeek_chatbot_example_screenshot.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/1f/DeepSeek_chatbot_example_screenshot.png
- Format: image/png, 1159x833 px, 110625 bytes
- Licence tag(s) on page: PD-text (API: Public domain; attribution required: false)
- Licence wording on page: "The depicted text is ineligible for copyright and therefore in the public domain because ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: User:Phudeptrai47540370870. Source field: https://chat.deepseek.com
- Uploader: Phudeptrai47540370870, 2025-08-21 (latest version: Phudeptrai47540370870, 2025-12-16)
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: Pexels Airam Dato-on and Matheus Bertelli (DeepSeek on phones, Jan/Feb 2025); Pexels Markus Winkler Scrabble tiles spelling DEEPSEEK. See section B.

Icon sets: Simple Icons (DeepSeek), Lobe Icons (DeepSeek), Tabler Icons (brand-deepseek).

### Alibaba (Qwen, Wan, Alibaba Cloud)

Notes: two different Commons files differ only in capital letters. `Qwen Logo.svg` (capital L) is tagged Apache 2.0 with the source given as the QwenLM GitHub repository; its rendered page is saved in `p4/qwen-case/commons/` because the Mac file system merged the two names. `Qwen logo.svg` (small l) is a CC0 own-work claim and sits in "Items with disputed copyright information". Nothing found for Wan or HappyWan.

**Qwen Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AQwen_Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/65/Qwen_Logo.svg
- Format: image/svg+xml, 583x171 px, 7329 bytes
- Licence tag(s) on page: Apache 2.0 (API: Apache License 2.0; attribution required: true)
- Licence wording on page: "Licensed under the Apache License , Version 2.0 (the "License"); you may not use ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: w:Alibaba Cloud. Source field: https://github.com/QwenLM/Qwen
- Uploader: DatBot, 2025-06-13
- Flags: licence is the one on the code repository the file came from (source field)

**Alibaba en logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAlibaba_en_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/41/Alibaba_en_logo.svg
- Format: image/svg+xml, 773x122 px, 6989 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Alibaba Group Holding Limited. Source field: Extracted from wikia:logos:File:Alibaba Group 2022.svg
- Uploader: Akonnchiroll, 2023-09-18 (latest version: Ixfd64, 2025-01-28)

**Alibaba-Group-Logo.svg** (logo)
- Page: https://en.wikipedia.org/wiki/File%3AAlibaba-Group-Logo.svg (English Wikipedia only (local non-free file, not on Commons)). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/en/8/80/Alibaba-Group-Logo.svg
- Format: image/svg+xml, 884x113 px, 5217 bytes
- Licence tag(s) on page: non-free (en.wikipedia) (API: Fair use; attribution required: None)
- Licence wording on page: "This is a logo of an organization, item, or event, and is protected by ..."
- Trademark notice on page: "Certain commercial use of this image may also be trademark infringement."
- Author field: (empty). Source field: The logo may be obtained from Alibaba Group.
- Uploader: RaphaelQS, 2018-01-15 (latest version: DatBot, 2023-06-01)

**Alibaba Cloud.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAlibaba_Cloud.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/b2/Alibaba_Cloud.png
- Format: image/png, 1024x129 px, 21532 bytes
- Licence tag(s) on page: CC BY-SA 4.0 International (API: CC BY-SA 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution-Share Alike 4.0 International license."
- Trademark notice on page: none
- Author field: Alibaba Pictures. Source field: Alibaba.com
- Uploader: Jiblolds, 2023-06-26
- Flags: a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown

**AlibabaCloudLogo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAlibabaCloudLogo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/b3/AlibabaCloudLogo.svg
- Format: image/svg+xml, 512x65 px, 4229 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Alibaba Group. Source field: Alibaba Cloud
- Uploader: JaJaWa, 2021-06-18

**Qwen logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AQwen_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/69/Qwen_logo.svg
- Format: image/svg+xml, 200x200 px, 1619 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Mr. Ibrahem. Source field: Own work
- Uploader: Mr. Ibrahem, 2025-03-27
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work"); MARKED FOR DELETION / DISPUTED: Category:Items with disputed copyright information

**Qwen 3 chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AQwen_3_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/5/50/Qwen_3_chatbot_example_screenshot.webp
- Format: image/webp, 1032x597 px, 35724 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Alibaba Cloud Screenshot: VulcanSphere. Source field: Self-taken; derivative work from https://huggingface.co/spaces/Qwen/Qwen3-Demo
- Uploader: VulcanSphere, 2025-06-30
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: none found on Unsplash, Pexels or Pixabay.

Icon sets: Simple Icons (QWen, Alibaba Cloud), Lobe Icons (Qwen, Alibaba, AlibabaCloud), Tabler Icons (brand-qwen).

### Moonshot AI (Kimi)

Notes: only a non-free English Wikipedia logo exists. Commons has a Kimi screenshot (record below).

**Moonshot AI logo 2.svg** (logo)
- Page: https://en.wikipedia.org/wiki/File%3AMoonshot_AI_logo_2.svg (English Wikipedia only (local non-free file, not on Commons)). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/en/8/81/Moonshot_AI_logo_2.svg
- Format: image/svg+xml, 783x128 px, 5058 bytes
- Licence tag(s) on page: non-free (en.wikipedia) (API: Fair use; attribution required: None)
- Licence wording on page: "This is a logo of an organization, item, or event, and is protected by ..."
- Trademark notice on page: "Certain commercial use of this image may also be trademark infringement."
- Author field: (empty). Source field: https://platform.moonshot.ai
- Uploader: Imcdc, 2025-11-23 (latest version: DatBot, 2025-11-24)

**Kimi K2 chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AKimi_K2_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/a/a4/Kimi_K2_chatbot_example_screenshot.webp
- Format: image/webp, 634x437 px, 24048 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Moonshot AI Screenshot: VulcanSphere. Source field: Self-taken; derivative work
- Uploader: VulcanSphere, 2025-11-03
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: none found.

Icon sets: Simple Icons (Kimi, with a guidelines link to https://moonshotai.github.io/Branding-Guide , and Moonshot AI), Lobe Icons (Kimi, Moonshot).

### Z.ai (Zhipu AI)

**Z.ai (company logo).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AZ.ai_%28company_logo%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/f4/Z.ai_%28company_logo%29.svg
- Format: image/svg+xml, 512x512 px, 11037 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Z.ai. Source field: https://chat.z.ai/
- Uploader: Nawrocki85, 2025-10-17 (latest version: MrWikidragon, 2026-04-06)

**Z.ai (formerly Zhipu AI)(2025 logo).jpg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AZ.ai_%28formerly_Zhipu_AI%29%282025_logo%29.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/14/Z.ai_%28formerly_Zhipu_AI%29%282025_logo%29.jpg
- Format: image/jpeg, 197x65 px, 7427 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Z.ai (formerly Zhipu AI). Source field: https://zhipuai.cn/h5/
- Uploader: AsianStuff03, 2025-08-19

**Zhipu AI.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AZhipu_AI.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/62/Zhipu_AI.png
- Format: image/png, 1024x402 px, 25911 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Zhipu AI. Source field: Zhipu AI
- Uploader: Imcdc, 2024-09-08

Stock photos: none found.

Icon sets: Simple Icons (Z.ai), Lobe Icons (ZAI, Zhipu, ChatGLM).

### Mistral AI (Vibe, formerly Le Chat)

Notes: no Vibe logo found (the post says Le Chat was renamed Vibe on 28 May 2026). `Le Chat.png` is a screenshot, not a logo.

**Mistral AI logo (2025–).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMistral_AI_logo_%282025%E2%80%93%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/e6/Mistral_AI_logo_%282025%E2%80%93%29.svg
- Format: image/svg+xml, 512x361 px, 1434 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Original: Mistral AI Vector: Pantarch. Source field: https://mistral.ai/en
- Uploader: Pantarch, 2025-02-07

**Le Chat.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3ALe_Chat.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/3a/Le_Chat.png
- Format: image/png, 833x618 px, 141748 bytes
- Licence tag(s) on page: PD-algorithm (AI output), CC0 (API: Public domain; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Oprogramowanie: Mistral AI Zrzut ekranu: Vfg5. Source field: Own work
- Uploader: Vfg5, 2025-02-09
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

**Le Chat chatbot example screenshot.webp** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3ALe_Chat_chatbot_example_screenshot.webp (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/81/Le_Chat_chatbot_example_screenshot.webp
- Format: image/webp, 612x429 px, 22166 bytes
- Licence tag(s) on page: PD-algorithm (AI output) (API: Public domain; attribution required: false)
- Licence wording on page: "This file is in the public domain because it is the work of a ..."
- Trademark notice on page: none
- Author field: Software: Mistral AI Screenshot: VulcanSphere. Source field: Self-taken; derivative work
- Uploader: VulcanSphere, 2024-12-11 (latest version: VulcanSphere, 2025-03-10)
- Flags: page says "VulcanSphere does not claim any new copyright of this derivative work"; UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: none found.

Icon sets: Simple Icons (Mistral AI), Lobe Icons (Mistral).

### Proton (Lumo)

Notes: the Lumo app icon and phone screenshots on Commons are tagged GPLv3, with the source given as Proton's android-lumo GitHub repository.

**Proton AG Logo 02.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AProton_AG_Logo_02.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/9/99/Proton_AG_Logo_02.svg
- Format: image/svg+xml, 1000x291 px, 4377 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Proton AG. Source field: Extracted from official Proton site www.proton.me
- Uploader: Jorgebarrios, 2023-04-02

**Lumo x Proton Horizontal logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ALumo_x_Proton_Horizontal_logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/39/Lumo_x_Proton_Horizontal_logo.png
- Format: image/png, 1445x376 px, 17492 bytes
- Licence tag(s) on page: PD-textlogo, CC BY 3.0 Unported (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Unknown author Unknown author. Source field: Lumo.com
- Uploader: Jackky Bin, 2025-11-07
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown

**Proton Lumo Ic launcher-playstore.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AProton_Lumo_Ic_launcher-playstore.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/77/Proton_Lumo_Ic_launcher-playstore.png
- Format: image/png, 512x512 px, 31886 bytes
- Licence tag(s) on page: GPL (API: GPLv3; attribution required: true)
- Licence wording on page: "This work is free software ; you can redistribute it and/or modify it under ..."
- Trademark notice on page: none
- Author field: Proton AG. Source field: https://github.com/ProtonLumo/android-lumo/tree/main/metadata/en-US/images https://github.com/ProtonLumo/android-lumo/tree/main/app/src/main
- Uploader: PantheraLeo1359531, 2026-07-02
- Flags: licence is the one on the code repository the file came from (source field)

**Proton Lumo PhoneScreenshot1.png** (screenshot)
- Page: https://commons.wikimedia.org/wiki/File%3AProton_Lumo_PhoneScreenshot1.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/5/5d/Proton_Lumo_PhoneScreenshot1.png
- Format: image/png, 288x512 px, 67951 bytes
- Licence tag(s) on page: GPL (API: GPLv3; attribution required: true)
- Licence wording on page: "This work is free software ; you can redistribute it and/or modify it under ..."
- Trademark notice on page: none
- Author field: Proton AG. Source field: https://github.com/ProtonLumo/android-lumo/tree/main/metadata/en-US/images https://github.com/ProtonLumo/android-lumo/tree/main/app/src/main
- Uploader: PantheraLeo1359531, 2026-07-02
- Flags: UI screenshot of a third-party product: licence tags apply to the upload as described on the page; check what the page says about the interface itself

Stock photos: none found.

Icon sets: Simple Icons (Proton). Not in Lobe Icons.

### GitHub (Copilot)

Notes: `Codicons – copilot.svg` is Microsoft's VS Code icon font glyph, tagged CC BY 4.0 (and MIT).

**GitHub Copilot logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGitHub_Copilot_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/8/8a/GitHub_Copilot_logo.svg
- Format: image/svg+xml, 180x23 px, 7067 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: GitHub. Source field: https://copilot.github.com/
- Uploader: Elli, 2021-07-06

**GitHub logo 2013.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AGitHub_logo_2013.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/29/GitHub_logo_2013.svg
- Format: image/svg+xml, 1020x291 px, 1281 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: GitHub. Source field: Own work using: https://github.com/logos
- Uploader: Alex.muller, 2013-04-16 (latest version: Andrew Pertsev, 2022-08-10)

**Codicons – copilot.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ACodicons_%E2%80%93_copilot.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/33/Codicons_%E2%80%93_copilot.svg
- Format: image/svg+xml, 16x16 px, 3116 bytes
- Licence tag(s) on page: CC BY 4.0 International, MIT (API: CC BY 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 4.0 International license."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Microsoft Corporation. Source field: https://github.com/microsoft/vscode-codicons?tab=readme-ov-file#readme https://microsoft.github.io/vscode-codicons/dist/codicon.html
- Uploader: PantheraLeo1359531, 2025-01-08
- Flags: licence is the one on the code repository the file came from (source field)

Stock photos: none found.

Icon sets: Simple Icons (GitHub Copilot, licence field MIT), Lobe Icons (GithubCopilot, Copilot), Tabler Icons (brand-github-copilot), Font Awesome Free (github).

### Adobe (Firefly)

Notes: `Adobe Firefly Logo.svg` carries PD-textlogo and a CC BY-SA 4.0 licence at the same time; `Adobe Firefly CC 2026 icon.svg` is PD-textlogo with the source on adobe.com.

**Adobe Corporate logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAdobe_Corporate_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/6e/Adobe_Corporate_logo.svg
- Format: image/svg+xml, 512x135 px, 3715 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Adobe Inc.. Source field: https://get.adobe.com/reader/afe53b9/images/adobe_logo_header.svg
- Uploader: Baidax, 2020-11-11 (latest version: Nikon1803, 2022-08-20)

**Adobe Firefly Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAdobe_Firefly_Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/0e/Adobe_Firefly_Logo.svg
- Format: image/svg+xml, 512x494 px, 1280 bytes
- Licence tag(s) on page: PD-textlogo, CC BY-SA 4.0 International (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Adobe Inc.. Source field: Own work using: https://firefly.adobe.com/
- Uploader: Tariq Mahmud Naim, 2023-09-17 (latest version: Tariq Mahmud Naim, 2025-03-03)
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown

**Adobe Firefly CC 2026 icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAdobe_Firefly_CC_2026_icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c2/Adobe_Firefly_CC_2026_icon.svg
- Format: image/svg+xml, 168x168 px, 1276 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Adobe Inc.. Source field: https://www.adobe.com/cc-shared/assets/img/product-icons/svg/firefly.svg
- Uploader: Hannnah, 2025-10-30

Stock photos: none found.

Icon sets: Lobe Icons (Adobe, AdobeFirefly), Tabler Icons (brand-adobe). Not in Simple Icons.

### Ideogram

Notes: only a non-free English Wikipedia logo exists.

**Ideogram logo black 2026.svg** (logo)
- Page: https://en.wikipedia.org/wiki/File%3AIdeogram_logo_black_2026.svg (English Wikipedia only (local non-free file, not on Commons)). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/en/8/84/Ideogram_logo_black_2026.svg
- Format: image/svg+xml, 512x104 px, 13497 bytes
- Licence tag(s) on page: non-free (en.wikipedia) (API: Fair use; attribution required: None)
- Licence wording on page: "This is a logo of an organization, item, or event, and is protected by ..."
- Trademark notice on page: "Certain commercial use of this image may also be trademark infringement."
- Author field: (empty). Source field: https://ideogram.ai/branding/
- Uploader: Packrat3860, 2026-12-10

Stock photos: none found.

Icon sets: Lobe Icons (Ideogram).

### Kuaishou (Kling)

Notes: the only Kling logo file is CC BY-SA 4.0, author field "Kuaishou", source logosenvector.com.

**Kling-ai-logo-png.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AKling-ai-logo-png.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/0c/Kling-ai-logo-png.png
- Format: image/png, 600x600 px, 6950 bytes
- Licence tag(s) on page: CC BY-SA 4.0 International (API: CC BY-SA 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution-Share Alike 4.0 International license."
- Trademark notice on page: none
- Author field: Kuaishou. Source field: https://logosenvector.com/en/logos/kling-ai-38206 https://kling.ai/
- Uploader: DevKinoBR, 2026-07-04
- Flags: a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown; source field names a third-party logo website, not the brand owner

**Kuaishou logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AKuaishou_logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/76/Kuaishou_logo.png
- Format: image/png, 4106x760 px, 173813 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Beijing Kuaishou Technology Co., Ltd. Source field: [1]
- Uploader: Ocean2021, 2021-12-21

Stock photos: none found.

Icon sets: Simple Icons (Kuaishou, guidelines link https://www.kuaishou.com/official/material-lib), Lobe Icons (Kling).

### ByteDance (Seedream, Seedance, CapCut)

Notes: no Seedream, Seedance or Dreamina logo file found.

**ByteDance logo English.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AByteDance_logo_English.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/07/ByteDance_logo_English.svg
- Format: image/svg+xml, 1622x280 px, 6886 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: ByteDance. Source field: ByteDance logo.png
- Uploader: TKsdik8900, 2020-10-25 (latest version: Isochrone, 2021-10-14)

**Capcut-icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ACapcut-icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/1c/Capcut-icon.svg
- Format: image/svg+xml, 512x510 px, 3451 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Usertoop. Source field: Own work
- Uploader: Usertoop, 2025-07-28

Stock photos: none found.

Icon sets: Simple Icons (ByteDance), Lobe Icons (ByteDance, Doubao, CapCut).

### Canva

Notes: the only Canva file is a JPG uploaded in 2026 as the uploader's own CC0 work.

**Canva Logo.jpg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ACanva_Logo.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/d/d8/Canva_Logo.jpg
- Format: image/jpeg, 320x108 px, 11780 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: KaiLEK54. Source field: Own work
- Uploader: KaiLEK54, 2026-07-31
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

Stock photos: none found.

Icon sets: none of the sets checked.

### Stability AI

Notes: the post says Stability AI retired its image API; listed because it is named.

**Stability Ai — wordmark.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AStability_Ai_%E2%80%94_wordmark.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/9/90/Stability_Ai_%E2%80%94_wordmark.png
- Format: image/png, 1500x497 px, 63945 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Unknown author Unknown author. Source field: https://images.squarespace-cdn.com/content/v1/6213c340453c3f502425776e/330e6487-af90-43c8-a255-63b3440d0e34/StabilityAi_Logo_White-19.png?format=1500w stability.ai
- Uploader: Aerrapc, 2023-02-12

**Homepage of STABILITY AI Website magnified on logo with magnifying glass (53146373922).jpg** (photo)
- Page: https://commons.wikimedia.org/wiki/File%3AHomepage_of_STABILITY_AI_Website_magnified_on_logo_with_magnifying_glass_%2853146373922%29.jpg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/02/Homepage_of_STABILITY_AI_Website_magnified_on_logo_with_magnifying_glass_%2853146373922%29.jpg
- Format: image/jpeg, 6720x4480 px, 6429347 bytes
- Licence tag(s) on page: CC BY 2.0 Generic (API: CC BY 2.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 2.0 Generic license."
- Trademark notice on page: none
- Author field: Jernej Furman from Slovenia. Source field: Homepage of STABILITY AI Website magnified on logo with magnifying glass
- Uploader: Yacàwotçã, 2023-09-18
- Flags: photo imported from Flickr (licence per the Flickr page as reviewed on Commons)

Stock photos: none found on the stock sites; one Flickr photo on Commons (record below).

Icon sets: Lobe Icons (Stability), Tabler Icons (brand-stability-ai).

### Runway

**Runway Logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ARunway_Logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/1a/Runway_Logo.png
- Format: image/png, 10733x2098 px, 202768 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: Runway AI, Inc.. Source field: runwayml.com
- Uploader: Juhun87621, 2023-09-15

**Runway Black Logo SVG.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ARunway_Black_Logo_SVG.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/35/Runway_Black_Logo_SVG.svg
- Format: image/svg+xml, 334x75 px, 1866 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: Juhun87621. Source field: Own work
- Uploader: Juhun87621, 2025-04-25
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

Stock photos: none found.

Icon sets: Lobe Icons (Runway).

### HeyGen

**HeyGen logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AHeyGen_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/44/HeyGen_logo.svg
- Format: image/svg+xml, 626x371 px, 5452 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: HeyGen (vectorized by Deltaspace42 ). Source field: https://www.heygen.com/
- Uploader: Deltaspace42, 2026-04-25

Stock photos: none found.

Icon sets: none of the sets checked.

### Synthesia

Notes: `Synthesia Logo.png` (2013) names userlogos.org as source; check whether it shows the current company's mark.

**Synthesia Logo 2024.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASynthesia_Logo_2024.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/e8/Synthesia_Logo_2024.png
- Format: image/png, 560x90 px, 5867 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: (empty). Source field: (empty)
- Uploader: LogosFreeUse10, 2024-10-03

**Synthesia Logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASynthesia_Logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/a/a2/Synthesia_Logo.png
- Format: image/png, 400x300 px, 11130 bytes
- Licence tag(s) on page: CC0 (API: CC0; attribution required: false)
- Licence wording on page: "The person who associated a work with this deed has dedicated the work to ..."
- Trademark notice on page: none
- Author field: jumpordie. Source field: userlogos.org
- Uploader: MiniKaabi81, 2013-12-20
- Flags: a CC licence on a brand logo with no own-work statement and no permission (VRT) ticket shown; source field names a third-party logo website, not the brand owner

Stock photos: none found.

Icon sets: none of the sets checked.

### ElevenLabs

Notes: `ElevenLabs Logo 03.svg` names the ElevenLabs "Brand guidelines and press kit" as its source. The uploader names `Ammaarreshi` and `Sam Sklar Eleven` may belong to ElevenLabs staff, but the pages do not say so.

**ElevenLabs Logo 03.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AElevenLabs_Logo_03.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c7/ElevenLabs_Logo_03.svg
- Format: image/svg+xml, 694x90 px, 3446 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: ElevenLabs. Source field: Brand guidelines and press kit | ElevenLabs
- Uploader: Ammaarreshi, 2024-10-14

**ElevenLabs logo.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AElevenLabs_logo.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/f0/ElevenLabs_logo.png
- Format: image/png, 1988x257 px, 18122 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: ElevenLabs. Source field: ElevenLabs
- Uploader: Sam Sklar Eleven, 2024-07-24

**ElevenLabs Logo 01.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AElevenLabs_Logo_01.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/45/ElevenLabs_Logo_01.svg
- Format: image/svg+xml, 694x90 px, 3446 bytes
- Licence tag(s) on page: CC BY-SA 4.0 International (API: CC BY-SA 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution-Share Alike 4.0 International license."
- Trademark notice on page: none
- Author field: Ammaarreshi. Source field: Own work
- Uploader: Ammaarreshi, 2024-10-14
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

Stock photos: none found.

Icon sets: Simple Icons (ElevenLabs, guidelines link https://elevenlabs.io/brand), Lobe Icons (ElevenLabs).

### Otter

**Otter.ai Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOtter.ai_Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/b/b8/Otter.ai_Logo.svg
- Format: image/svg+xml, 57x22 px, 1751 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: none
- Author field: Otter.ai. Source field: https://otter.ai/
- Uploader: Seven Train, 2026-11-27

Stock photos: none found.

Icon sets: none of the sets checked.

### Speechmatics

Notes: uploaded as own work, CC BY 4.0, by a user named `Speechmatics-Tom-123`; the page does not confirm a company connection.

**SM-Icon-Dark Cyan1000.png** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASM-Icon-Dark_Cyan1000.png (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/1a/SM-Icon-Dark_Cyan1000.png
- Format: image/png, 1000x1000 px, 20425 bytes
- Licence tag(s) on page: CC BY 4.0 International (API: CC BY 4.0; attribution required: true)
- Licence wording on page: "This file is licensed under the Creative Commons Attribution 4.0 International license."
- Trademark notice on page: none
- Author field: Speechmatics-Tom-123. Source field: Own work
- Uploader: Speechmatics-Tom-123, 2024-04-12
- Flags: uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

Stock photos: none found.

Icon sets: none of the sets checked.

### DeepL

**DeepL logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ADeepL_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/e/ed/DeepL_logo.svg
- Format: image/svg+xml, 1024x365 px, 6603 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: DeepL GmbH. Source field: Download Logo
- Uploader: Marsupilami, 2019-10-20

Stock photos: none found.

Icon sets: Simple Icons (DeepL), Lobe Icons (DeepL).

### Suno

**Suno AI icon.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASuno_AI_icon.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/62/Suno_AI_icon.svg
- Format: image/svg+xml, 512x512 px, 747 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Suno, Inc.. Source field: https://www.suno.ai/
- Uploader: PrincessPandaWiki, 2024-03-21

**Suno logo July 2024.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ASuno_logo_July_2024.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/c/c5/Suno_logo_July_2024.svg
- Format: image/svg+xml, 512x125 px, 3078 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Suno, Inc.. Source field: https://suno.com/about
- Uploader: PrincessPandaWiki, 2024-07-01

Stock photos: Pexels Caleb Oquendo (Suno icon among others).

Icon sets: Simple Icons (Suno), Lobe Icons (Suno).

### Midjourney (named in the brief, not in the post)

Notes: Commons has eight Midjourney emblem files (category "Logos of Midjourney"). `Midjourney Emblem — Discord.svg` is a rainbow version built partly from the Pride flag file. `Midjourney Emblem.svg` carries PD-shape and the uploader's CC0.

**Midjourney Emblem — Discord.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMidjourney_Emblem_%E2%80%94_Discord.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/10/Midjourney_Emblem_%E2%80%94_Discord.svg
- Format: image/svg+xml, 1024x1024 px, 4255 bytes
- Licence tag(s) on page: PD-shape (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Original: Unknown author Unknown author Vector: Aerra Carnicom. Source field: This vector image includes elements that have been taken or adapted from this file:
- Uploader: Aerrapc, 2024-07-21
- Flags: page also carries an LGBT-symbol legal notice (Pride-colour variant)

**Midjourney Emblem.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMidjourney_Emblem.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/2/24/Midjourney_Emblem.svg
- Format: image/svg+xml, 1024x1024 px, 919 bytes
- Licence tag(s) on page: PD-shape, CC0 (API: Public domain; attribution required: false)
- Licence wording on page: "This image of simple geometry is ineligible for copyright and therefore in the public ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Midjourney (vector version by Tohaomg ). Source field: https://cdn.discordapp.com/icons/662267976984297473/e75033be72087a87fa09e91727dac2a4.webp?size=1280
- Uploader: Tohaomg, 2023-09-28
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); uploader says on the page they are the copyright holder of this logo ("I, the copyright holder of this work")

Stock photos: Unsplash Jonathan Kemper (screen showing "mid - journey", 2023).

Icon sets: Lobe Icons (Midjourney), Tabler Icons (brand-midjourney).

### Autodesk (Wonder 3D)

Notes: no Wonder 3D logo found.

**Autodesk Logo 2021.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AAutodesk_Logo_2021.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/4/41/Autodesk_Logo_2021.svg
- Format: image/svg+xml, 100x11 px, 5392 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Autodesk. Source field: Originally from this image via Autodesk logo guidelines
- Uploader: Gpkp, 2021-09-11 (latest version: CascadeUrbanite, 2022-04-03)

Stock photos: none found.

Icon sets: Simple Icons (Autodesk, guidelines link https://brand.autodesk.com/brand-system/logo).

### Microsoft, NVIDIA, Tencent (TRELLIS.2, Teams, Hunyuan3D)

Notes: no TRELLIS or Hunyuan3D logo found; `NVIDIA logo.svg` is tagged Apache 2.0 (source: an NVIDIA GitHub repository).

**NVIDIA logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ANVIDIA_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg
- Format: image/svg+xml, 656x120 px, 3613 bytes
- Licence tag(s) on page: Apache 2.0 (API: Apache License 2.0; attribution required: true)
- Licence wording on page: "Licensed under the Apache License , Version 2.0 (the "License"); you may not use ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Nvidia. Source field: https://github.com/NVIDIA/bionemo-framework/blob/main/docs/docs/assets/images/logo-white.svg ( Archive )
- Uploader: Wdwdbot, 2016-07-26 (latest version: Great Brightstar, 2025-04-13)
- Flags: licence is the one on the code repository the file came from (source field)

**Tencent logo 2017.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ATencent_logo_2017.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/6/6a/Tencent_logo_2017.svg
- Format: image/svg+xml, 3456x464 px, 84801 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Tencent.. Source field: https://www.tencent.com/en-us/
- Uploader: Akonnchiroll, 2023-09-18 (latest version: Akonnchiroll, 2023-09-18)

**Microsoft logo (2012).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMicrosoft_logo_%282012%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg
- Format: image/svg+xml, 512x109 px, 3163 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Microsoft Corporation — Jason Wells. Source field: Flipgrid (english) . Microsoft ( June 18, 2018 ). Retrieved on May 21, 2021 . ( Direct link ).
- Uploader: AxG, 2012-08-23 (latest version: Artemk, 2023-02-21)

**Microsoft Office Teams (2025–present).svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AMicrosoft_Office_Teams_%282025%E2%80%93present%29.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/0/07/Microsoft_Office_Teams_%282025%E2%80%93present%29.svg
- Format: image/svg+xml, 512x540 px, 4855 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Microsoft. Source field: https://www.microsoft.com/microsoft-365
- Uploader: HLFan, 2025-10-29

Stock photos: none found.

Icon sets: Lobe Icons (Microsoft, Nvidia, Tencent, Hunyuan), Simple Icons (NVIDIA, Tencent Hy), Font Awesome Free (microsoft).

### Manus

Notes: only a non-free English Wikipedia logo exists.

**Manus logo.svg** (logo)
- Page: https://en.wikipedia.org/wiki/File%3AManus_logo.svg (English Wikipedia only (local non-free file, not on Commons)). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/en/f/f7/Manus_logo.svg
- Format: image/svg+xml, 207x60 px, 14732 bytes
- Licence tag(s) on page: non-free (en.wikipedia) (API: Fair use; attribution required: None)
- Licence wording on page: "This is a logo of an organization, item, or event, and is protected by ..."
- Trademark notice on page: "Certain commercial use of this image may also be trademark infringement."
- Author field: (empty). Source field: https://manus.im/brand
- Uploader: Renamed user 75307977b04fe8611f685b80ce250aa8, 2025-10-23

Stock photos: none found.

Icon sets: Lobe Icons (Manus).

### Model Context Protocol

Notes: page carries PD-textlogo and MIT (source: the MCP GitHub repository).

**Model Context Protocol logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AModel_Context_Protocol_logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/f/fe/Model_Context_Protocol_logo.svg
- Format: image/svg+xml, 180x180 px, 973 bytes
- Licence tag(s) on page: PD-textlogo, MIT (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Model Context Protocol. Source field: https://github.com/modelcontextprotocol/docs/blob/573dc60c2e7aab2605b29d0bf27194aa7b02e4fb/favicon.svg
- Uploader: QuickQuokka, 2025-11-27
- Flags: page carries both a public-domain tag and a copyright licence (mixed tags); licence is the one on the code repository the file came from (source field)

Stock photos: none found.

Icon sets: Simple Icons (Model Context Protocol), Lobe Icons (MCP).

### Other names in the post (Figma, Ollama, Replit, Zoom)

Notes: listed because the post names them; Lovable, v0/Vercel and Bolt have no Commons logo file that I found.

**Figma-logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AFigma-logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg
- Format: image/svg+xml, 1667x2500 px, 786 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Figma. Source field: figma.com
- Uploader: Alexanderposelentsev, 2019-01-22 (latest version: JohnGold6000, 2025-06-25)

**Ollama-logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AOllama-logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/3/31/Ollama-logo.svg
- Format: image/svg+xml, 17x25 px, 6915 bytes
- Licence tag(s) on page: MIT (API: MIT; attribution required: true)
- Licence wording on page: "This file is licensed under the Expat License , sometimes known as the MIT ..."
- Trademark notice on page: none
- Author field: ParthSareen on ollama. Source field: https://github.com/ollama/ollama/blob/main/docs/ollama-logo.svg
- Uploader: Shizhao, 2025-12-24
- Flags: licence is the one on the code repository the file came from (source field)

**New Replit Logo.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3ANew_Replit_Logo.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/7/78/New_Replit_Logo.svg
- Format: image/svg+xml, 32x32 px, 525 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Replit. Source field: replit.com
- Uploader: Cosmic6811, 2022-11-10

**Zoom Logo 2022.svg** (logo)
- Page: https://commons.wikimedia.org/wiki/File%3AZoom_Logo_2022.svg (Wikimedia Commons). File URL, not downloaded: https://upload.wikimedia.org/wikipedia/commons/1/11/Zoom_Logo_2022.svg
- Format: image/svg+xml, 512x116 px, 912 bytes
- Licence tag(s) on page: PD-textlogo (API: Public domain; attribution required: false)
- Licence wording on page: "It does not meet the threshold of originality needed for copyright protection, and is ..."
- Trademark notice on page: "This work includes material that may be protected as a trademark in some jurisdictions."
- Author field: Zoom Video Communications. Source field: https://support.zoom.us/hc/en-us
- Uploader: Herobrine, 2022-10-03

Stock photos: none searched.

Icon sets: Simple Icons (Figma, Ollama, Replit, v0, Vercel), Lobe Icons (Figma, Ollama, Replit, V0, Vercel, Lovable), Tabler Icons (brand-figma, brand-vercel, brand-zoom), Font Awesome Free (figma, zoom).

### Black Forest Labs (FLUX), Recraft, PixVerse, Tripo, Meshy, Rodin, Spline, Nuance Labs, TypeSafe AI, World Labs, Lovable, Bolt

No Commons or Wikipedia logo file found for these (method and limits in "No terms found" and "Could not open" below). No stock photos found.

Icon sets: Lobe Icons: Bfl, Flux, Recraft, PixVerse, Tripo, Meshy, Lovable. SVGL: TypeSafe AI (visible on svgl.app). None of the sets had Rodin, Spline, Nuance Labs, World Labs or Bolt.

## B. Free stock photo sites (Unsplash, Pexels, Pixabay)

### What each site's own licence pages say (opened 21 Dec 2026 via WebFetch; curl got bot-check pages)

| Site | Commercial use | Attribution | Trademarks, logos, brands in photos | Endorsement | URL |
|---|---|---|---|---|---|
| Unsplash | "including for commercial purposes, without permission from or attributing the photographer" | "No permission needed (though attribution is appreciated!)" | Terms: licence "does not include the right to use" ... "Trademarks, logos, or brands that appear in Images"; "you may need the permission of the brand owner" | Not addressed on the licence page | https://unsplash.com/license , https://unsplash.com/terms (section "License to Images"; no date shown) |
| Pexels | "download, use, copy, modify or adapt the Content for commercial or non-commercial purposes" (Terms s.5) | "Attribution is not required." | Terms s.5: "If Content depicts any trademarks, logos or brands" ... "you cannot use that Content for commercial purposes" (rest of the sentence was not returned to me; open the page to read it whole) | Licence: "Don't imply endorsement of your product by people or brands on the imagery." | https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ ("Last updated: October 20th, 2026") |
| Pixabay | Terms s.5: "for commercial or non-commercial purposes" | "Use Content without having to attribute the author" | Licence summary: "If Content contains any recognisable trademarks, logos or brands," / "you cannot use that Content for commercial purposes in relation to goods and services." | Terms s.5: "suggesting that any depicted person, brand, organisation ... endorses or is affiliated with you" (listed as misleading use) | https://pixabay.com/service/license-summary/ , https://pixabay.com/service/terms/ ("Last updated: 20 October, 2026") |

Other points the pages make:
- Unsplash: "Images cannot be sold without significant modification." No warranty: all content is provided on an "AS-IS" and "AS AVAILABLE" basis (Terms s.15).
- Pexels: "We do not warrant that any consents or licenses have been obtained" (Terms s.5). "Don't use the photos or videos as part of your trade-mark" (licence page)
- Pixabay: "Responsibility for determining whether permissions are needed always rests solely and exclusively with you." (Terms s.5). "you cannot print that Content on merchandise or other physical products for sale." (licence summary)
- Unclear: Pexels and Pixabay both tie the brand restriction to "commercial purposes"; Pixabay's summary narrows it to "in relation to goods and services". None of the three pages says whether an editorial illustration in a blog article on a company website counts as "commercial purposes". The Pexels sentence was cut off in what I could read; the full sentence should be read on the page before anyone relies on it.
- None of the photo pages opened shows an "editorial use only" label, a model release or a property release, and none carries a trademark notice. Each photo page shows only the site's general licence label ("Free to use under the Unsplash License" or "Free").

### Best photo candidates (photo pages opened 21 Dec 2026; details as the page shows them)

| # | Shows (per page title/description) | Photo page | Photographer (as on page) | Licence label on page | Published / taken | Camera on page |
|---|---|---|---|---|---|---|
| 1 | Phone home screen with app icons for Grok, ChatGPT, Google Gemini, Meta AI | https://unsplash.com/photos/smartphone-screen-displays-ai-app-icons-chatgpt-grok-meta-ai-gemini-tkkOCi1Wgx0 | Salvador Rios (@salvadorr) | Free to use under the Unsplash License | 8 Sep 2025 | Sony ILCE-7M4 |
| 2 | Phone with AI app icons: Muse, ChatGPT, Gemini, Siri, Flow, Suno | https://www.pexels.com/photo/close-up-of-ai-app-icons-on-smartphone-40193375/ | Caleb Oquendo | Free | 11 Oct 2026 | Canon EOS R5m2 |
| 3 | Phone showing the "Ask Claude" interface | https://www.pexels.com/photo/smartphone-display-with-ask-claude-ui-41735695/ | Tom Shutkin (@shootkin) | Free | 17 Dec 2026 | Fujifilm X100VI |
| 4 | Phone on a wooden table showing DeepSeek | https://www.pexels.com/photo/smartphone-displaying-ai-chatbot-interface-30479283/ | Airam Dato-on (@airamdphoto) | Free | 31 Jan 2025 (taken 30 Jan 2025) | DC-S9 |
| 5 | Phone showing an AI chat interface titled "DeepSeek" | https://www.pexels.com/photo/smartphone-displaying-chat-interface-30530421/ | Matheus Bertelli | Free | 2 Feb 2025 | Canon EOS R |
| 6 | Phone showing the ChatGPT interface, on a keyboard | https://unsplash.com/photos/smartphone-screen-displaying-chatgpt-interface-on-keyboard-YaBg6nBPEWI | Zulfugar Karimov (@zulfugarkarimov) | Free to use under the Unsplash License | 5 Nov 2025 | Sony ILCE-6400 |
| 7 | Gemini interface asking "where should we start?" | https://unsplash.com/photos/gemini-ai-interface-asking-where-should-we-start--watxsKZK9E | Planet Volumes (@planetvolumes) | Free to use under the Unsplash License | 6 Apr 2026 | none shown (page does not say whether it is a photo of a screen or a screenshot) |
| 8 | Grok interface on a desktop screen | https://unsplash.com/photos/grok-ai-interface-with-a-question-prompt-M2YkFuHgXAY | Salvador Rios (@salvadorr) | Free to use under the Unsplash License | 8 Sep 2025 | Sony ILCE-7M4 |
| 9 | Computer screen with the word "mid - journey" (tag: midjourney) | https://unsplash.com/photos/a-close-up-of-a-computer-screen-with-the-words-mid-journey-on-it-hpz88a0NUS8 | Jonathan Kemper (@jupp) | Free to use under the Unsplash License | 5 Feb 2023 | Sony ILCE-6500 |
| 10 | Laptop showing the Cursor website (page caption "Cursor Ai") | https://unsplash.com/photos/laptop-displays-the-ai-code-editor-website-wjFOjA2zXy8 | Aerps.com (@almoya) | Free to use under the Unsplash License | 3 May 2025 | Sony ZV-E10 |
| 11 | ChatGPT Atlas logo on a large curved screen in a hall | https://unsplash.com/photos/chatgpt-atlas-logo-displayed-on-a-large-curved-screen-JsiYMHo8f_E | BoliviaInteligente | Free to use under the Unsplash License | 23 Oct 2025 | none shown |
| 12 | OpenAI logo on a monitor | https://www.pexels.com/photo/computer-monitor-with-openai-website-loading-screen-15863000/ | Andrew Neel (@andrew) | Free | 9 Mar 2023 (taken 8 Mar 2023) | Canon EOS 5D Mark III |
| 13 | Laptop on a desk showing ChatGPT | https://www.pexels.com/photo/a-laptop-displaying-chatgpt-site-16037282/ | Hatice Baran | Free | 22 Mar 2023 | none shown |
| 14 | Pink Claude logo among glass shapes on a golden background (tags: "claude logo", "anthropic claude") | https://unsplash.com/photos/W56tWqJ0Azo | Brecht Corbeel (@brechtcorbeel) | Free to use under the Unsplash License | 13 Jun 2026 | none shown; the page does not say whether it is a photo or a render |

Seen on search pages only (photo page not opened, so treat details as unchecked):
- Unsplash, Brecht Corbeel: more Claude and Anthropic wordmark images in glass styles, e.g. https://unsplash.com/photos/metallic-rose-gold-claude-logo-on-a-reflective-surface-beNLGOHctZk and https://unsplash.com/photos/anthropic-text-with-purple-glass-structure-on-a-white-platform-WTxDzvTp6k0
- Unsplash, Levart_Photographer: ChatGPT interface on screen, https://unsplash.com/photos/chatgpt-interface-with-examples-and-capabilities-drwpcjkvxuU
- Unsplash, Brett Wharton: laptop with an OpenAI chatbot interface, https://unsplash.com/photos/a-laptop-displaying-openai-40-chatbot-interface-YmSiFKOecCU
- Unsplash, Zulfugar Karimov: ChatGPT app details on a phone, https://unsplash.com/photos/GDoqnkmuktM
- Unsplash, BoliviaInteligente: ChatGPT Atlas app icon, https://unsplash.com/photos/chatgpt-atlas-app-icon-on-abstract-background-VDi29ipxcXE
- Pexels, Markus Winkler: Scrabble tiles spelling brand names (no logos), e.g. "GEMINI" and "AI" https://www.pexels.com/photo/scrabble-tiles-spelling-gemini-and-ai-on-wooden-surface-30869085/ , "DEEPSEEK" https://www.pexels.com/photo/scrabble-tiles-spelling-deepseek-ai-concept-30839686/ , "DEEPMIND" and "GEMINI" https://www.pexels.com/photo/scrabble-tiles-forming-deepmind-and-gemini-30839680/
- Pexels, Matheus Bertelli and others: many more ChatGPT phone and laptop photos on https://www.pexels.com/search/chatgpt/ (most from 2023)

Observations, not conclusions:
- Several of the ChatGPT and OpenAI photos are from early 2023 (#9, #12, #13), so the screens show interfaces from that time, while the post is dated December 2026.
- Nothing on Unsplash or Pexels showed Qwen, Kimi, Z.ai, Mistral/Vibe, Kling, Seedance, ElevenLabs, Runway, Tripo or Meshy in the searches I ran. Search terms used: chatgpt, claude-ai, gemini-ai, deepseek, ai-apps, midjourney, anthropic, ai-app-icons (Unsplash); chatgpt, deepseek, gemini ai, ai app icons (Pexels).
- Pixabay: "chatgpt" gave 3 results, all illustrations or vectors (one titled "Ai Generated"), and page 1 of "artificial intelligence app" photos had no named AI product in its titles. I found no Pixabay photo of a real AI product screen or logo.

## C. Other free-licence sources with these logos

| Source | Licence file says | What it says about trademarks | AI brands covered (that the post names) | URL |
|---|---|---|---|---|
| Simple Icons (single-colour SVG brand icons) | Project is "CC0 1.0 Universal" (LICENSE.md) | DISCLAIMER.md: "doesn't mean to imply that all icons within the project are also CC0"; "We ask that our users seek the correct permissions to use the icons"; "Simple Icons cannot be held responsible for any legal activity raised by a brand" | Anthropic, Claude, Claude Code, Google Gemini, DeepMind, Meta, Meta AI, DeepSeek, QWen, Alibaba Cloud, Kimi, Moonshot AI, Z.ai, Mistral AI, Proton, GitHub Copilot (licence field: MIT), Cursor, ByteDance, Kuaishou, ElevenLabs, DeepL, Suno, Autodesk, NVIDIA, Tencent Hy, Model Context Protocol, Figma, Ollama, v0, Vercel, Replit. Not in the set: OpenAI/ChatGPT, Grok/xAI, Midjourney, Adobe, Canva, Runway. Note: its "Flux" icon is the CNCF Flux project, not Black Forest Labs' FLUX. | https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md , https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md , data file https://raw.githubusercontent.com/simple-icons/simple-icons/develop/data/simple-icons.json |
| Lobe Icons (LobeHub, "Every AI Brand, One Icon Set", 364 icon folders) | MIT License, "Copyright (c) 2023 LobeHub" | Nothing about trademarks in LICENSE or README, and none in the visible text of icons.lobehub.com | OpenAI, Sora, Codex, Claude, Claude Code, Anthropic, Gemini, Gemma, DeepMind, Nano Banana, Google, Meta, Meta AI, Muse, Grok, xAI, DeepSeek, Qwen, Alibaba, Alibaba Cloud, Kimi, Moonshot, Z.ai, Zhipu, ChatGLM, Mistral, GitHub Copilot, Copilot, Cursor, BFL, Flux, Adobe, Adobe Firefly, Recraft, Ideogram, Kling, ByteDance, Doubao, CapCut, PixVerse, Runway, ElevenLabs, DeepL, Suno, Midjourney, Stability, Tripo, Meshy, Hunyuan, Manus, MCP, Ollama, Lovable, v0, Replit, Vercel, Figma, NVIDIA, Microsoft, Tencent. Not found: Nuance Labs, TypeSafe AI, Spline, Rodin, HeyGen, Synthesia, Otter, Speechmatics, Lumo/Proton, Canva, Seedance, Seedream, Dreamina, Wan, Lyria, Genie, World Labs, Bolt, Stitch | https://github.com/lobehub/lobe-icons/blob/master/LICENSE , https://github.com/lobehub/lobe-icons , https://icons.lobehub.com/ |
| SVGL (svgl.app, logo library) | MIT License, "Copyright (c) 2022 Pablo Hdez" | README, to contributors: "ensure you have the right to use it" Nothing else on licence or trademarks seen on svgl.app | AI category of about 80 items; visible on the page: Codex, TypeSafe AI, among others. Claude, Gemini, DeepSeek, Qwen and Midjourney did not appear in the visible part | https://github.com/pheralb/svgl/blob/main/LICENSE , https://svgl.app/ |
| Tabler Icons (outline/filled SVG icons, 395 brand icons) | MIT License, "Copyright (c) 2020-2026 Paweł Kuna"; README: "free, MIT-licensed, high-quality SVG icons" | No statement about trademarks or brand icons found in LICENSE or README | brand-openai, brand-anthropic, brand-claude, brand-google-gemini, brand-google, brand-meta, brand-grok, brand-deepseek, brand-qwen, brand-midjourney, brand-stability-ai, brand-github-copilot, brand-adobe, brand-figma, brand-vercel, brand-zoom, brand-youtube, brand-tiktok. No Mistral, Kimi, ElevenLabs, Suno, Runway or Canva icons | https://github.com/tabler/tabler-icons/blob/main/LICENSE , https://github.com/tabler/tabler-icons (file list read through the GitHub API) |
| Font Awesome Free (brand icons) | "Icons: CC BY 4.0 License"; "Attribution is required by MIT, SIL OFL, and CC BY licenses." | "All brand icons are trademarks of their respective owners."; "Please do not use brand logos for any purpose except to represent the company" (sentence continues) | Brand icons for openai, claude, meta, google, github, figma, microsoft, unity, unreal-engine, zoom, slack, google-drive, whatsapp, instagram, facebook, youtube, chrome, tiktok. No DeepSeek, Gemini brand icon ("gemini" is a solid-style zodiac icon), Mistral, Midjourney, Canva or Adobe | https://github.com/FortAwesome/Font-Awesome/blob/7.x/LICENSE.txt , metadata https://raw.githubusercontent.com/FortAwesome/Font-Awesome/7.x/metadata/icons.json |

Unclear points:
- Lobe Icons, SVGL and Tabler Icons put an MIT licence on the repository, but the files are redrawn or copied brand logos. Neither file says who owns the marks or whether the logo owners agreed; the MIT text covers "the Software".
- Simple Icons says per-icon licence data is incomplete: "the absence of license data for a particular icon does not imply" (sentence continues) In the data file, every AI brand listed above has no licence field, except GitHub Copilot (MIT).


## No terms found / nothing found

No free-licence file found (Wikidata logo property, English Wikipedia article images and the Commons categories I could list; Commons full-text search was mostly "too busy"):
- Black Forest Labs / FLUX (Commons category "Flux (text-to-image model)" has no files, only AI-generated images in a subcategory; Simple Icons' "Flux" is a different project)
- Recraft, PixVerse, Tripo, Meshy, Rodin (Hyper3D), Spline, Nuance Labs, TypeSafe AI, World Labs, Lovable, Vercel / v0, Bolt
- Seedance, Seedream, Dreamina (only the ByteDance logo found), Wan / HappyWan (only Alibaba logos found)
- Nano Banana, Lyria, Genie, Google Stitch, Gemini Robotics, Codex logo (Commons has Codex screenshots only), ChatGPT Skydive, Claude in Chrome
- Runway, HeyGen: no Commons category of their own; files listed above came from Wikidata and English Wikipedia

Only non-free (English Wikipedia, not Commons) logo files found:
- Moonshot AI / Kimi (`Moonshot AI logo 2.svg`), Ideogram (`Ideogram logo black 2026.svg`), Manus (`Manus logo.svg`), Sora (`OpenAI Sora icon.png`), Alibaba Group (`Alibaba-Group-Logo.svg`; a Commons PD file `Alibaba en logo.svg` also exists)

Pages with images but no stated terms:
- https://icons.lobehub.com/ shows the Lobe Icons logos with no licence or trademark text in the part I could read (the GitHub repository carries the MIT licence)
- https://svgl.app/ shows logos with no licence or trademark text on the page (the GitHub repository carries the MIT licence)
- https://logosenvector.com/en/logos/kling-ai-38206 is named as the source of the Commons Kling file; I did not open it

## Could not open

- https://unsplash.com/license , https://unsplash.com/terms , https://www.pexels.com/license/ , https://www.pexels.com/terms-of-service/ , https://pixabay.com/service/license-summary/ , https://pixabay.com/service/terms/ and all Unsplash/Pexels/Pixabay search and photo pages: curl got bot-check pages (Unsplash HTTP 401 "Checking your browser", Pexels and Pixabay HTTP 403 "Just a moment..."). I read them through WebFetch instead. Worth opening in a browser: the full Pexels Terms s.5 sentence that starts "If Content depicts any trademarks, logos or brands"; WebFetch returned only its start.
- Commons full-text search (`list=search`) returned "cirrussearch-too-busy-error" for most queries on 21 Dec 2026; only "ElevenLabs logo" and "Codex OpenAI" went through. Commons search pages worth running in a browser: Canva logo, Black Forest Labs, FLUX logo, Tripo, Meshy, PixVerse, Seedance, Dreamina, Kimi logo, Lovable logo, Vercel logo, Recraft, Spline logo, Nuance Labs, Hyper3D Rodin, TypeSafe, Wan, Nano Banana, Sora logo.
- Wikidata and Wikimedia APIs rate-limited me (HTTP 429) during part of the run. Not checked for that reason: the logo files of the peripheral names in the post (Linux Foundation, Agentic AI Foundation, Unity, Unreal Engine, Blender, Three.js, Next.js, Tailwind CSS, Bambu Lab, UltiMaker Cura, Slack, Google Drive, WhatsApp, Instagram, Facebook, Warner Music Group, BMG, Believe, Universal Music Group, Sony Music, Lightspeed, Boston.com).
- Not opened: Commons deletion request pages other than the ChatGPT one; Flickr source pages of the Flickr-imported Commons photos.
