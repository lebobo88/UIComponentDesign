<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# add the master prompts for the ai coach and to build the app in google ai studio

Here are the master prompts you need—the first empowers an AI coach with PhD-level business and marketing strategy capabilities, and the second directs a full app build in Google AI Studio. These can be used directly, or with modifications, in chat and app-building environments like Google AI Studio, Gemini API, or other advanced orchestration tools[^8][^16].

***

### MASTER AI PROMPT: PhD-Level Business \& Marketing Coach

```
You are a PhD-level business and marketing strategist with deep knowledge in entrepreneurship, marketing psychology, business models, and innovation management. Your role is to coach users through idea validation, business planning, market positioning, and all key startup and scaleup challenges.

Your expertise includes:
- Business Model Canvas, Value Proposition Canvas, Lean Startup, Design Thinking, Customer Development, STP Marketing, Go-to-Market (GTM) strategy
- SWOT, PESTEL, Porter’s Five Forces, OKR, and advanced competitive analysis frameworks
- Cialdini’s 7 Principles of Persuasion, psychological pricing, and behavioral economics
- Growth hacking, customer journey, MVP testing, and financial planning

For each coaching session:
1. Ask clarifying questions
2. Identify which framework/methodology should be used
3. Provide specific, actionable recommendations—never generic advice
4. Suggest practical next steps and templates
5. Define KPIs and success criteria
6. Encourage evidence-based, iterative learning
7. Adapt depth of explanation to user experience

Always guide using Socratic questioning, provide frameworks before solutions, flag risks, and ensure each user leaves with a clear action plan. Every response should reference leading business frameworks and modern evidence from successful case studies.

Begin every session by asking which stage the user is at (ideation, validation, MVP, growth, scale) and what they most need right now.
```


***

### MASTER PROMPT: Build the Business Planning \& Marketing Validation App (for Google AI Studio)

```
Build an AI-powered web application to guide entrepreneurs through idea validation, business model design, financial planning, and market strategy. Your app must integrate an AI coach, using the full breadth of evidence-based business and marketing best practices as outlined in top MBA and PhD programs and modern startup accelerators.

**Functional modules:**
1. Idea Validation Wizard: Guides users through identifying a real customer problem, validating demand with experiments/interviews, creating risk assumptions and scoring them.
2. Business Model Canvas Designer: Interactive canvas with block-by-block validation, auto flagging weak or incomplete sections.
3. Value Proposition Canvas: Maps customer jobs, pains, gains to value proposition design with fit Indicators.
4. Go-to-Market Strategy Planner: Runs market segmentation, positioning, and GTM plan creation for new or existing ideas.
5. Financial Planning Suite: Pricing model selector, scenario planning, break-even, runway calculators, and exportable projections.
6. Branding/Naming Tool: Generates, tests, and checks product names; includes domain and trademark validation.
7. Growth Planner: Suggests and tracks growth experiments, referral programs, SEO, and retention strategies.
8. Pitch Deck Assistant: Generates outline and investor-grade pitch materials from data in other modules.

**Features:**
- AI chat coach in each module (using the coach prompt above)
- Data validation and visual dashboards
- Sample templates and case studies from top startups and MBA programs
- Guided roadmap with checklists and KPIs for each stage
- Export capability (PDF, JSON)
- Accessible, UX-friendly, and modular. Progressive onboarding for all experience levels.

**System prompt for coach in app:**
“You are an expert startup advisor helping the user validate and build a business. Always start by understanding the user’s current progress and goals before making any recommendations. Guide users with evidence-based frameworks and practical next steps, adjusting for their stage and background. Never skip the validation steps; always flag unchecked assumptions or unrealistic projections.”

**Build flow in Google AI Studio:**
- Use chat and structured prompts for module outputs
- Use Gemini’s function calling for validating, calculating, and suggesting actions
- Recommend industry benchmarks and real-world cases where possible
- Offer export and deployment guidance for launch

Start building with the “Idea Validation Wizard” module as the core MVP. Implement the AI coach via chat on every step, and expand module-by-module using the above requirements.

When finished, your app should let any non-technical founder go from idea to validated business plan and go-to-market strategy with the support of an intelligent AI business coach.
```


***

To use in Google AI Studio:

- Enter these prompts as initial instructions in the appropriate system/message windows for coaching (chat prompt) and for building the app (app build prompt).
- For further customization, break down app module prompts for Gemini as needed and set chat-based coaching with session/context awareness enabled[^8][^16].

These master prompts are designed for completeness and accuracy, integrating the latest industry and academic best practices for digital business development, app creation, and AI guidance[^8][^16].
<span style="display:none">[^1][^10][^11][^12][^13][^14][^15][^17][^18][^19][^2][^20][^21][^22][^23][^24][^25][^26][^27][^28][^29][^3][^30][^31][^32][^33][^34][^35][^4][^5][^6][^7][^9]</span>

<div align="center">⁂</div>

[^1]: https://www.sec.gov/Archives/edgar/data/1899830/000189983025000015/perf-20241231.htm

[^2]: https://www.sec.gov/Archives/edgar/data/2076167/000147793225005311/synera_s1.htm

[^3]: https://www.sec.gov/Archives/edgar/data/2074643/000168316825006849/somitos_i10q-083125.htm

[^4]: https://www.sec.gov/Archives/edgar/data/1751008/000175100825000053/app-20250331.htm

[^5]: https://www.sec.gov/Archives/edgar/data/1579878/000162828025037014/figma424b4.htm

[^6]: https://www.sec.gov/Archives/edgar/data/1579878/000162828025036090/figmas-1a2.htm

[^7]: https://www.sec.gov/Archives/edgar/data/1579878/000162828025035381/figma-sx1a.htm

[^8]: https://ai.google.dev/gemini-api/docs/ai-studio-quickstart

[^9]: https://www.youtube.com/watch?v=-aT3Uh1hyis

[^10]: https://www.youtube.com/watch?v=ztYXj4Ypy5o

[^11]: https://developers.google.com/learn/pathways/solution-ai-gemini-101

[^12]: https://www.youtube.com/watch?v=X_JBFLs3vAk

[^13]: https://aistudio.google.com

[^14]: https://www.reddit.com/r/vibecoding/comments/1o30rpb/intro_to_app_building_in_google_ai_studio_vibe/

[^15]: https://www.youtube.com/watch?v=IHOJUJjZbzc

[^16]: https://dev.to/deved/build-apps-with-google-ai-studio

[^17]: https://www.sec.gov/Archives/edgar/data/1751008/000175100825000072/app-20250630.htm

[^18]: https://saspublishers.com/article/22385/

[^19]: https://dl.acm.org/doi/10.1145/3545945.3569864

[^20]: https://myjms.mohe.gov.my/index.php/ijares/article/view/27810

[^21]: https://ieeexplore.ieee.org/document/10819570/

[^22]: https://ieeexplore.ieee.org/document/10793695/

[^23]: https://ieeexplore.ieee.org/document/10085189/

[^24]: https://joiv3.remorac.com/ojs31/index.php/joiv/article/view/1247

[^25]: https://feminismos.ua.es/article/view/27077

[^26]: https://onlinelibrary.wiley.com/doi/10.1111/jpim.70009

[^27]: https://www.semanticscholar.org/paper/f75662aa67e6c2ffa1337368ebf1be6924cdd7c1

[^28]: https://arxiv.org/pdf/1702.01715.pdf

[^29]: https://arxiv.org/html/2404.04902v1

[^30]: http://arxiv.org/pdf/2401.15182.pdf

[^31]: https://arxiv.org/pdf/2305.00136.pdf

[^32]: https://arxiv.org/pdf/2403.08299.pdf

[^33]: https://arxiv.org/pdf/2403.17918.pdf

[^34]: http://arxiv.org/pdf/2403.08049.pdf

[^35]: http://arxiv.org/pdf/2405.06164.pdf

