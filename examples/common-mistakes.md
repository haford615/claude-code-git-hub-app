# Common Prompt Engineering Mistakes

## Mistake 1: Being Too Vague

### ❌ The Problem
```
Write some code for me.
```

**Why It Fails:**
- No programming language specified
- No description of what the code should do
- No requirements or constraints
- No context about the use case

### ✅ The Fix
```
You are an expert Python developer.

Write a function that:
- Accepts a list of integers
- Returns the list sorted in descending order
- Handles empty lists and None values gracefully
- Includes type hints and a docstring

Example:
sort_descending([3, 1, 4, 1, 5]) should return [5, 4, 3, 1, 1]
```

**Lesson:** Specificity is your friend. Define exactly what you need.

---

## Mistake 2: Providing No Context

### ❌ The Problem
```
Is this a good idea?
```

**Why It Fails:**
- What is "this"?
- Good for what purpose?
- Good compared to what alternatives?
- Who is asking and why?

### ✅ The Fix
```
Context: I'm the CTO of a 50-person SaaS startup. Our monolithic Rails app is
becoming hard to maintain and deploy.

Idea: Gradually migrate to a microservices architecture over the next 18 months.

Constraints:
- Can't pause feature development
- Team has limited DevOps experience
- Current deployment is straightforward

Is this a good idea? Consider:
1. Technical feasibility with our team
2. Business impact (velocity, reliability)
3. Alternative approaches
4. Potential risks
```

**Lesson:** Context transforms generic questions into answerable ones.

---

## Mistake 3: Asking Multiple Unrelated Questions

### ❌ The Problem
```
Write a blog post about AI, create social media posts for it, design an email
campaign, and also explain how neural networks work.
```

**Why It Fails:**
- Too many tasks dilute quality
- Different tasks need different contexts
- Hard to provide specific requirements for each
- Output will be rushed and superficial

### ✅ The Fix
**Break into separate prompts:**

Prompt 1:
```
Write a blog post about practical AI applications in small business.
[Detailed requirements for blog post...]
```

Prompt 2:
```
Based on this blog post [paste content], create 5 social media posts...
[Detailed requirements for social posts...]
```

**Lesson:** One prompt, one primary task. Chain prompts for complex workflows.

---

## Mistake 4: Assuming Context the AI Doesn't Have

### ❌ The Problem
```
Update the code we discussed earlier to fix the bug.
```

**Why It Fails:**
- AI doesn't remember previous conversations (in most contexts)
- No code provided
- No bug description
- Assumes shared knowledge

### ✅ The Fix
```
I have this Python function that's supposed to calculate compound interest:

```python
def compound_interest(principal, rate, time):
    return principal * (1 + rate) ** time
```

Bug: When I call compound_interest(1000, 0.05, 2), I expect $1,102.50 but get $1,102.50...

Actually, wait - let me recalculate. I think the bug is that it should be
(1 + rate/100) because I'm passing percentage values.

Update the function to:
1. Accept rate as a percentage (e.g., 5 for 5%)
2. Include input validation
3. Add a docstring with examples
```

**Lesson:** Provide all necessary information in each prompt. Don't assume memory.

---

## Mistake 5: No Output Format Specification

### ❌ The Problem
```
Analyze our sales data.
```

**Why It Fails:**
- No indication if you want prose, bullets, table, code, etc.
- Unknown desired length
- Unclear structure
- No guidance on detail level

### ✅ The Fix
```
Analyze our Q3 sales data and provide results in this format:

## Executive Summary
[3-5 bullet points of key findings]

## Detailed Analysis

### Revenue Trends
[Paragraph with specific numbers]

### Top Performers
[Table format: Product | Revenue | Growth %]

### Recommendations
[Numbered list of 3-5 actionable items]

Total length: ~500 words
```

**Lesson:** Explicitly specify the format, structure, and length you want.

---

## Mistake 6: Unrealistic Expectations

### ❌ The Problem
```
Predict the stock market for the next year.
```

**Why It Fails:**
- Asks for information the AI cannot have (future events)
- No model can reliably predict markets
- Sets up for hallucinated/fabricated answers
- Misunderstands AI capabilities

### ✅ The Fix
```
Based on historical patterns and current economic indicators, what are the
key factors that typically influence stock market performance?

Then, analyze how current conditions (as of [date]) compare to historical
periods, noting that this is analysis, not prediction.

Include:
- Major factors to monitor
- Historical patterns (with appropriate caveats)
- Risk factors
- Why prediction is inherently uncertain
```

**Lesson:** Understand AI limitations. Ask for analysis, not prophecy.

---

## Mistake 7: Ignoring Tone and Audience

### ❌ The Problem
```
Explain quantum computing.
```

**Why It Fails:**
- No indication of audience level
- No tone guidance (academic? casual? business?)
- Unknown depth of explanation needed
- Could be for a PhD or a 10-year-old

### ✅ The Fix
```
Explain quantum computing to a non-technical business executive who's evaluating
whether to invest in quantum computing startups.

Audience knowledge:
- Understands classical computing at a high level
- Strong business acumen but limited physics background
- Skeptical of hype, wants practical understanding

Tone: Professional, educational, balanced (not promotional)

Cover:
- What it is (no jargon)
- How it differs from classical computing
- Current real-world applications
- Timeline to practical business impact
- Investment considerations

Length: 300-400 words
```

**Lesson:** Always specify audience and tone. Same topic, different explanations.

---

## Mistake 8: Forgetting Examples

### ❌ The Problem
```
Format the names consistently.
```

**Why It Fails:**
- "Consistently" means what exactly?
- First name first? Last name first?
- How to handle middle names/initials?
- All caps? Title case?

### ✅ The Fix
```
Format these names consistently following this pattern:

Examples:
Input: "john doe" → Output: "Doe, John"
Input: "MARY JANE SMITH" → Output: "Smith, Mary Jane"
Input: "Bob Wilson Jr." → Output: "Wilson, Bob Jr."

Rules:
- Last name, First name Middle
- Title case
- Preserve suffixes (Jr., Sr., III)

Now format these:
- "sarah CONNOR"
- "JAMES EARL JONES"
- "tim cook"
```

**Lesson:** Examples clarify intent better than descriptions alone.

---

## Mistake 9: No Constraints or Guidelines

### ❌ The Problem
```
Write a product description.
```

**Why It Fails:**
- Could be 50 words or 500 words
- Might use inappropriate tone
- May include irrelevant information
- No guidance on what to emphasize

### ✅ The Fix
```
Write a product description with these constraints:

Product: Wireless noise-canceling headphones
Length: 100-150 words
Tone: Professional but approachable
Target: Working professionals (25-45)

Must include:
- 3 key features (comfort, battery, sound quality)
- One emotional benefit
- Call to action

Must NOT include:
- Technical specifications (those are in separate section)
- Comparisons to competitors
- Pricing information
- Superlatives like "best ever" or "revolutionary"

End with: "Available in black, silver, and navy."
```

**Lesson:** Constraints create clarity. Say what to include AND exclude.

---

## Mistake 10: Ambiguous Pronouns and References

### ❌ The Problem
```
Compare it to the other one and tell me which is better for this.
```

**Why It Fails:**
- What is "it"?
- What is "the other one"?
- Better for what ("this")?
- Completely unclear what's being discussed

### ✅ The Fix
```
Compare React vs. Vue.js for building a small e-commerce site.

Project context:
- Team: 2 junior developers (limited frontend experience)
- Timeline: 3 months
- Complexity: Product catalog, shopping cart, checkout
- Long-term: May add mobile app later

Compare based on:
1. Learning curve for junior developers
2. Development speed for this scope
3. Community support and resources
4. Future scalability

Recommend which framework is better for this specific project and why.
```

**Lesson:** Use specific names, not pronouns. Be absolutely clear.

---

## Mistake 11: Asking for Opinions Without Criteria

### ❌ The Problem
```
What's the best programming language?
```

**Why It Fails:**
- Best for what purpose?
- Best by what criteria?
- Best for whom?
- Invites generic, unhelpful answer

### ✅ The Fix
```
What programming language should I learn for backend web development in 2024?

My context:
- Currently know: HTML, CSS, basic JavaScript
- Goal: Get a junior backend developer job
- Timeline: 6 months of learning
- Interested in: Startups and tech companies

Criteria for "best":
1. Job market demand
2. Learning curve (coming from JS)
3. Salary potential
4. Community resources for beginners

Compare top 3 options with pros/cons for MY specific situation.
```

**Lesson:** "Best" is meaningless without context and criteria.

---

## Mistake 12: Overcomplicating Simple Tasks

### ❌ The Problem
```
You are an expert principal software architect with 25 years of experience across
multiple domains including enterprise systems, distributed computing, and cloud-native
architectures. Drawing upon your deep expertise in design patterns, SOLID principles,
domain-driven design, and having read all the seminal works in software engineering...

Write a hello world program.
```

**Why It Fails:**
- Massive overkill for simple task
- Wastes tokens and processing
- May actually confuse the output
- Over-engineered prompt, not the solution

### ✅ The Fix
```
Write a "Hello World" program in Python.
```

**Lesson:** Match prompt complexity to task complexity. Simple tasks need simple prompts.

---

## Mistake 13: Not Iterating

### ❌ The Problem
User accepts first output without refinement, even though it's not quite right.

**Why It Fails:**
- First attempt rarely perfect
- AI can't read your mind
- Refinement is part of the process
- Missing opportunity to improve

### ✅ The Fix
```
[After receiving first output]

This is close, but please revise to:
1. Make the tone more conversational (currently too formal)
2. Add a specific example in the second paragraph
3. Shorten the conclusion to 2 sentences
4. Replace "utilize" with "use" throughout

Keep everything else the same.
```

**Lesson:** Prompting is iterative. Refine until you get what you need.

---

## Mistake 14: Ignoring Token Limits

### ❌ The Problem
```
Read these 50 documents [pastes 100,000 words] and provide a comprehensive analysis
of every point mentioned, including detailed citations and cross-references.
```

**Why It Fails:**
- Exceeds context window limits
- Even if it fits, quality degrades with huge inputs
- May truncate or summarize unpredictably
- Cost inefficiency

### ✅ The Fix
```
I have 50 documents to analyze. Let me break this into stages:

Stage 1: Analyze documents 1-10 and identify the top 5 themes
Stage 2: [Continue with next batch]
...
Final stage: Synthesize findings across all documents

Starting with Stage 1:
[Paste first 10 documents]

Identify the 5 most common themes, with frequency counts and representative quotes.
```

**Lesson:** Respect limits. Break large tasks into manageable chunks.

---

## Mistake 15: Not Specifying What You Don't Want

### ❌ The Problem
```
Write an article about healthy eating.
```

**Result You Get:**
An article full of fad diets, unscientific claims, and diet culture messaging.

**Why It Fails:**
- Didn't specify evidence-based approach
- Didn't exclude problematic content
- Assumed alignment with your values

### ✅ The Fix
```
Write an evidence-based article about healthy eating.

Include:
- Science-backed nutrition advice
- Emphasis on whole foods and balance
- Inclusive of different dietary needs

DO NOT include:
- Fad diets or quick fixes
- Diet culture language ("good/bad foods," "bikini body," etc.)
- Specific calorie counts or restrictive messaging
- Unscientific claims
- Moral judgments about food choices

Tone: Positive, empowering, realistic
```

**Lesson:** Negative constraints are as important as positive requirements.

---

## Mistake 16: Treating AI Like a Search Engine

### ❌ The Problem
```
Python pandas dataframe filter
```

**Why It Fails:**
- Keyword soup doesn't leverage AI capabilities
- Not asking for what you actually need
- Will get generic information, not tailored help
- Could just Google this

### ✅ The Fix
```
I'm working with a pandas DataFrame containing customer data with columns:
customer_id, purchase_date, amount, product_category

I need to:
1. Filter for purchases in the last 30 days
2. Only include amounts over $100
3. Group by product_category
4. Calculate total and average per category

Please provide:
- The complete code
- Explanation of each step
- How to handle potential errors (missing dates, NaN values)

Assume the date column is already datetime type.
```

**Lesson:** Ask for help solving your specific problem, not generic information.

---

## Mistake 17: No Verification or Validation Requests

### ❌ The Problem
```
Calculate the ROI of this marketing campaign.
```

**Result:** You get numbers that may or may not be correct, with no way to verify.

**Why It Fails:**
- No request to show work
- Can't verify logic
- May contain calculation errors
- Blind trust in output

### ✅ The Fix
```
Calculate the ROI of this marketing campaign:

Costs:
- Ad spend: $10,000
- Design: $2,000
- Management: $3,000

Returns:
- Revenue from campaign: $45,000
- Attributed customers: 50
- Average customer lifetime value: $1,200

Please:
1. Show the ROI calculation step by step
2. Explain the formula you're using
3. Calculate both immediate ROI and projected ROI (including LTV)
4. Show your work so I can verify
5. Note any assumptions you're making
```

**Lesson:** Request explanations and working. Don't blindly trust calculations.

---

## Mistake 18: Forgetting About Your Actual Audience

### ❌ The Problem
```
Write documentation for this API.
```

**Result:** You get technical documentation that your non-technical stakeholders can't understand.

**Why It Fails:**
- Didn't specify the audience
- AI defaults to typical technical documentation
- Doesn't match your actual use case

### ✅ The Fix
```
Write API documentation for our payment integration.

Audience: Frontend developers at partner companies who will integrate our API

Their context:
- Familiar with REST APIs in general
- May not have payment processing experience
- Need to implement quickly
- Will have questions about edge cases

Include:
- Quick start guide (5 minutes to first successful call)
- Common use cases with examples
- Error handling (with example responses)
- Testing recommendations
- Troubleshooting section

Tone: Helpful, assumes competence but not domain expertise
```

**Lesson:** Always define who will consume the output.

---

## Mistake 19: Not Learning from Mistakes

### ❌ The Problem
Making the same prompting mistakes repeatedly without improving.

**Why It Fails:**
- Wasting time on trial and error
- Not building prompt engineering skills
- Frustration builds up
- Missing patterns in what works

### ✅ The Fix
Keep a "prompt library":
```
# My Prompt Library

## Blog Posts
[Template that works well for me]

## Code Generation
[Template that consistently gives good results]

## Data Analysis
[Template with right level of detail]

## What Doesn't Work
- Being vague about audience
- Forgetting to specify output format
- Not providing examples for complex formatting
```

**Lesson:** Learn from experience. Document what works and what doesn't.

---

## Mistake 20: Not Testing Variations

### ❌ The Problem
Using the first prompt you think of without experimenting.

**Why It Fails:**
- May not be optimal
- Small changes can dramatically improve results
- Missing better approaches
- Not learning what works best

### ✅ The Fix
Test variations:

**Version A: Role-Based**
```
You are an expert copywriter. Write a product description...
```

**Version B: Example-Based**
```
Write a product description following these examples:
Example 1: [...]
Example 2: [...]
```

**Version C: Constraint-Based**
```
Write a product description with these requirements:
- Must include: [...]
- Must avoid: [...]
```

Compare results and iterate.

**Lesson:** Experiment with different approaches. A/B test your prompts.

---

## Summary: The Prompt Engineering Mindset

### Good Prompts Are:
✅ Specific and detailed
✅ Well-contextualized
✅ Clear about audience and purpose
✅ Explicit about format and constraints
✅ Realistic about AI capabilities
✅ Include examples when helpful
✅ Request verification where needed

### Good Prompts Avoid:
❌ Vagueness and ambiguity
❌ Assuming context or memory
❌ Multiple unrelated tasks
❌ Unclear success criteria
❌ Unrealistic expectations
❌ Forgetting the end user
❌ Over-complication

### The Golden Rule
**If another human would need clarification to complete the task, so does the AI.**

Think of prompting as giving instructions to a brilliant but literal colleague who:
- Doesn't know your context
- Can't read your mind
- Will do exactly what you ask (not what you meant)
- Needs clear, specific guidance
- Benefits from examples
- Performs better with constructive constraints

Master these principles, and your prompts will dramatically improve!
