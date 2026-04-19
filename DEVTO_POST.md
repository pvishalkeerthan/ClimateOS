# I built a Climate Decision Engine that tells you what actually reduces your carbon footprint

![ClimateOS Hero](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070)

### The Hook (Earth Day Angle)
Earth Day is often celebrated with awareness, but awareness alone doesn't lower CO2 levels. We often hear generic advice like "use less plastic" or "turn off the lights," but which of these actually moves the needle for *you*? I wanted to build something that moves from awareness to **quantified decision-making**.

### Problem: The Action Gap
The gap between knowing climate change is a problem and knowing which specific actions are most effective is huge. Most carbon calculators stop at "here is your footprint." They don't tell you the most efficient way to reduce it based on your actual constraints—like a tight budget or a busy schedule.

### Solution: ClimateOS — A Decision Engine
ClimateOS is not a chatbot. It is a **constraint-aware decision system**. It takes your lifestyle inputs (commute, diet, energy) and runs them through a heuristics layer and the **Google Gemini API** to generate a ranked, quantified playbook of actions.

### How it Works
1.  **Input Form**: Capture lifestyle data and constraints (Time/Budget).
2.  **Heuristics Layer**: Instantly calculates your current baseline emissions for commute, diet, and electricity.
3.  **Gemini Decision Engine**: The heuristics and user profile are injected into Gemini 1.5 Flash. The model identifies top emission sources, filters actions by user constraints, and quantifies realistic savings.
4.  **Ranked Output**: Users receive the top 5 actions sorted by CO2 reduction impact, complete with reasoning and confidence scores.

### Tech Stack
-   **Frontend**: Next.js 14 (App Router) + TypeScript
-   **Styling**: Tailwind CSS v4 (using the latest @theme and @import syntax)
-   **Logic**: Zod for strict schema validation of AI outputs.
-   **AI**: Google Gemini API (Gemini 1.5 Flash) for structured reasoning.
-   **Data Viz**: Recharts for impact breakdown.

### Key Insight
One of the most powerful features is the **City-Scale Impact Layer**. It extrapolates your individual savings to a city level. For example, if 10,000 people in your city took the same top 5 actions, you'd see a saving of thousands of tons of CO2 per month. This shifts the perspective from "my small action doesn't matter" to "if we all did this, it would be massive."

### What’s Next?
In the future, I plan to add:
-   **Multimodal Input**: Upload a photo of your trash or energy bill for instant analysis.
-   **Auth0 Persistence**: Track your progress over time with a "Climate Identity."
-   **What-if Simulator**: Real-time sliding scales to see how changing one variable affects your entire playbook.

---

**Build for Earth Day. Act for the Future.**

[Check out the code on GitHub] (Link Placeholder)
[Live Demo] (Link Placeholder)

#nextjs #climatechange #gemini #ai #webdev #earthday
