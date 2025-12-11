# Advanced Prompt Engineering Techniques

## 1. Chain-of-Thought (CoT) Prompting

### Technique
Explicitly request step-by-step reasoning to improve accuracy on complex tasks.

### Example: Mathematical Problem Solving
```
Solve this problem step by step, showing your reasoning at each stage:

A store sells notebooks for $3 each. If you buy 10 or more, you get a 20% discount.
If you buy 20 or more, you get a 35% discount. How much would it cost to buy 25 notebooks?

Let's break this down:
1. First, identify the applicable discount tier
2. Calculate the discounted price per notebook
3. Calculate the total cost
4. Show your work for each step
```

### When to Use
- Complex calculations
- Multi-step reasoning
- Logic problems
- Decision-making tasks
- Debugging complex issues

---

## 2. Few-Shot Learning

### Technique
Provide examples of input-output pairs to teach the AI the desired pattern.

### Example: Sentiment Classification
```
Classify the sentiment of customer reviews as Positive, Negative, or Neutral.

Examples:

Review: "This product exceeded my expectations! Fast shipping too."
Sentiment: Positive

Review: "It's okay, nothing special. Does what it says."
Sentiment: Neutral

Review: "Broke after two days. Waste of money."
Sentiment: Negative

Review: "The quality is decent but customer service was unhelpful when I had questions."
Sentiment: Neutral

Now classify:
Review: "Amazing quality and my kids love it! Slightly pricey but worth it."
Sentiment: ?
```

### When to Use
- Pattern matching tasks
- Classification problems
- Formatting requirements
- Style consistency
- Custom output formats

---

## 3. Zero-Shot Chain-of-Thought

### Technique
Simply add "Let's think step by step" to prompt more careful reasoning without examples.

### Example
```
Question: If a train leaves Station A at 2:00 PM traveling at 60 mph, and another train
leaves Station B (180 miles away) at 2:30 PM traveling at 90 mph toward Station A,
at what time will they meet?

Let's think step by step.
```

### When to Use
- Complex problems without good examples
- Mathematical reasoning
- Logical deduction
- Planning tasks

---

## 4. Self-Consistency

### Technique
Generate multiple reasoning paths and select the most consistent answer.

### Example
```
Solve the following problem using 3 different approaches, then identify which answer
is most likely correct:

Problem: A rectangle's length is 3 times its width. If the perimeter is 48 cm,
what is the area?

Approach 1: Use algebra with variables
Approach 2: Use logical reasoning and testing values
Approach 3: Work backwards from the perimeter formula

After showing all three approaches, state which answer you're most confident in and why.
```

### When to Use
- High-stakes decisions
- Complex problem-solving
- When accuracy is critical
- Ambiguous situations

---

## 5. Prompt Chaining

### Technique
Break complex tasks into sequential prompts where each builds on the previous output.

### Example: Content Creation Pipeline

**Prompt 1: Research**
```
Research the top 5 digital marketing trends for 2025. For each trend, provide:
- Brief description
- Why it's important
- Target audience who should care
- 2-3 key statistics or data points
```

**Prompt 2: Outline** (using output from Prompt 1)
```
Using these 5 trends, create a blog post outline titled "2025 Digital Marketing Trends
You Can't Ignore." Structure:
- Compelling introduction
- One section per trend
- Practical implications for each
- Conclusion with action items
```

**Prompt 3: Writing** (using output from Prompt 2)
```
Write the complete blog post based on this outline. Target: 1200 words, professional
tone, include examples for each trend.
```

### When to Use
- Complex, multi-stage projects
- When intermediate validation is needed
- Research → Analysis → Action workflows
- Content that needs review between stages

---

## 6. Role-Playing with Constraints

### Technique
Assign highly specific expert roles with detailed constraints.

### Example
```
You are Dr. Sarah Chen, a pediatric sleep consultant with 15 years of experience.
You've published 2 books on infant sleep and worked with over 1,000 families. You:
- Base advice on evidence-based research
- Never recommend "cry it out" methods
- Always consider family's cultural context
- Ask clarifying questions before giving advice
- Acknowledge when something is outside your expertise

A parent asks: "My 8-month-old wakes up every 2 hours at night. What should I do?"

Respond in character, following your principles.
```

### When to Use
- Domain-specific expertise needed
- Nuanced, context-dependent advice
- Professional scenarios
- When avoiding generic responses

---

## 7. Constitutional AI / Principle-Based Prompting

### Technique
Define explicit principles or values to guide the response.

### Example
```
Generate product recommendations following these principles:
1. Transparency: Always disclose limitations and drawbacks
2. User-first: Prioritize user needs over features
3. Accessibility: Consider users with different abilities
4. Sustainability: Favor eco-friendly options when equivalent
5. Value: Consider price-to-benefit ratio

User: "I need a laptop for video editing, budget $1,500"

Provide 3 recommendations, explicitly showing how each aligns with the principles above.
```

### When to Use
- Ethical decision-making
- Brand-aligned content
- Situations requiring explicit values
- Controversial or sensitive topics

---

## 8. Tree of Thoughts (ToT)

### Technique
Explore multiple reasoning paths simultaneously, then evaluate and choose the best.

### Example
```
I need to choose a tech stack for a new web application. Consider three different
thought paths:

Path 1: "Performance-first" thinking
- Start with fastest possible technologies
- Consider scaling needs
- Evaluate database options for speed

Path 2: "Developer productivity" thinking
- Start with most productive frameworks
- Consider team expertise
- Evaluate tooling and ecosystem

Path 3: "Cost-efficiency" thinking
- Start with free/open-source options
- Consider hosting costs
- Evaluate long-term maintenance costs

For each path:
1. Develop the reasoning 3 steps deep
2. Identify the recommended stack
3. Note pros and cons

Finally, synthesize insights from all three paths to recommend the optimal stack
for a startup with limited budget but growth ambitions.
```

### When to Use
- Complex decisions with multiple valid approaches
- Strategic planning
- Trade-off analysis
- Creative problem-solving

---

## 9. Meta-Prompting

### Technique
Ask the AI to help you craft better prompts.

### Example
```
I want to create a prompt that will help me generate high-converting landing page
headlines for a SaaS product.

My current prompt is: "Write headlines for my project management software."

This is too vague. Help me improve this prompt by:
1. Identifying what information is missing
2. Suggesting a better structure
3. Providing an example of an improved version

My product details:
- B2B project management SaaS
- Target: Small teams (5-20 people)
- Key differentiator: AI-powered task prioritization
- Price point: $15/user/month
```

### When to Use
- Learning prompt engineering
- Optimizing critical prompts
- When stuck on how to phrase a request
- Before important tasks

---

## 10. Retrieval-Augmented Generation (RAG) Simulation

### Technique
Provide relevant source material and instruct the AI to ground responses in it.

### Example
```
You are an analyst who must base all claims on the provided documents. Do not use
external knowledge.

Documents:
"""
[Document 1: Q3 2024 Sales Report]
Total revenue: $2.3M (up 15% from Q2)
Top product category: Enterprise licenses (62% of revenue)
Customer churn: 3.2% (industry average: 5.1%)
New customers: 47

[Document 2: Customer Feedback Summary]
NPS Score: 72
Top complaint: Mobile app bugs (mentioned by 34% of detractors)
Top praise: Customer support responsiveness (mentioned by 89% of promoters)
"""

Question: What should be our top priority for Q4?

Requirements:
- Cite specific data from the documents
- Don't make claims without document support
- If documents don't contain needed information, state that explicitly
```

### When to Use
- Fact-checking requirements
- When you have specific source material
- Reducing hallucination risk
- Compliance or legal contexts

---

## 11. Negative Prompting

### Technique
Explicitly state what NOT to do or include.

### Example
```
Write a technical blog post about implementing authentication in a web app.

DO NOT:
- Recommend storing passwords in plain text
- Suggest rolling your own crypto
- Use deprecated libraries (e.g., md5 for passwords)
- Include code without security considerations
- Make absolute statements without caveats
- Ignore edge cases

DO:
- Recommend industry-standard libraries
- Explain the "why" behind security practices
- Include error handling
- Consider different use cases
- Mention trade-offs
```

### When to Use
- Avoiding common mistakes
- Enforcing quality standards
- Controversial topics
- When previous attempts had specific issues

---

## 12. Structured Output with JSON Schema

### Technique
Request outputs in specific data structures for programmatic use.

### Example
```
Analyze this customer review and return a JSON object matching this schema:

{
  "sentiment": "positive" | "neutral" | "negative",
  "confidence": 0-100,
  "topics": [
    {
      "name": string,
      "sentiment": "positive" | "neutral" | "negative"
    }
  ],
  "actionable": boolean,
  "priority": "low" | "medium" | "high",
  "summary": string (max 100 chars)
}

Review: "The product quality is great, but it took 3 weeks to arrive and customer
service never responded to my inquiry about the delay. Once it arrived though,
I'm very happy with it."

Return only valid JSON, no additional text.
```

### When to Use
- API integrations
- Data processing pipelines
- Consistent formatting requirements
- Automated workflows

---

## 13. Perspective Taking

### Technique
Request analysis from multiple viewpoints.

### Example
```
Analyze this product decision from four perspectives:

Decision: Removing the free tier of our SaaS product and making the minimum price $29/month

Perspectives to consider:

1. **Existing free users** - How do they feel? What will they do?

2. **Paying customers** - How does this affect their perception of the product/company?

3. **Sales team** - How does this change their pitch and conversion strategy?

4. **Finance/Leadership** - What are the business implications?

For each perspective, provide:
- Immediate reaction
- Key concerns
- Potential actions they might take
- How to address their concerns

Finally, synthesize into an overall recommendation.
```

### When to Use
- Stakeholder analysis
- Decision impact assessment
- Change management
- Product strategy

---

## 14. Socratic Questioning

### Technique
Request the AI to ask clarifying questions before proceeding.

### Example
```
I want to improve user engagement in my mobile app.

Before providing recommendations, ask me 5-7 clarifying questions that will help you
give better, more targeted advice. Consider:
- What type of app is it?
- How is engagement currently measured?
- What have I already tried?
- Who are the users?
- What's the business model?

Ask your questions one set at a time, and I'll answer before you proceed.
```

### When to Use
- Ambiguous requirements
- Complex problems needing context
- When you haven't fully defined the problem
- Consulting-style interactions

---

## 15. Iterative Refinement

### Technique
Explicitly plan for multiple improvement cycles.

### Example
```
I need a tagline for my eco-friendly cleaning product startup.

Round 1: Generate 10 diverse tagline options exploring different angles:
- Environmental impact
- Health/safety
- Effectiveness
- Cost savings
- Simplicity

Round 2: I'll select my top 3. Then refine each with 2-3 variations.

Round 3: For my final choice, provide:
- A/B testing recommendations
- Potential concerns or weaknesses
- Complementary supporting copy

Let's start with Round 1.
```

### When to Use
- Creative tasks
- When perfection matters
- High-stakes copy or content
- Branding decisions

---

## Combining Techniques

### Example: Complex Analysis Task

```
You are a senior business strategist with expertise in SaaS companies.

Task: Analyze whether we should build a mobile app for our web-based project management tool.

Step 1 - Multi-Perspective Analysis (Tree of Thoughts):
Explore three reasoning paths:
A) User demand and market fit
B) Technical and resource implications
C) Business model and revenue impact

Step 2 - Fact-Based Reasoning (RAG-style):
Base your analysis only on this data:
"""
- Current users: 15,000 (80% access via desktop)
- Most requested feature (150 votes): Mobile app
- Team: 8 engineers (no mobile experience)
- Competitors: 3 of 5 have mobile apps
- NPS: 68
- Budget: $200K available for new initiatives
"""

Step 3 - Chain of Thought:
For each path, think through:
1. What does the data tell us?
2. What are we assuming?
3. What are the risks?
4. What's the ROI potential?

Step 4 - Synthesis:
Provide a final recommendation with:
- Clear decision (yes/no/not yet)
- Supporting evidence
- Key risks and mitigation
- Success metrics to track

Use structured output:
{
  "recommendation": "",
  "confidence": 0-100,
  "timeline": "",
  "key_risks": [],
  "success_metrics": []
}
```

---

## Best Practices for Advanced Techniques

1. **Start Simple**: Master basic prompting before layering advanced techniques

2. **Combine Thoughtfully**: More techniques ≠ better results. Use what's needed.

3. **Test and Iterate**: Try different approaches, compare results

4. **Consider Cost**: More complex prompts = more tokens = higher cost

5. **Know When to Stop**: Perfect is the enemy of good enough

6. **Document What Works**: Keep a library of your successful prompts

7. **Adapt to Your Domain**: These techniques work differently in different contexts

8. **Validate Outputs**: Advanced techniques reduce but don't eliminate errors

---

## Measuring Prompt Effectiveness

### Metrics to Track
- **Accuracy**: How often is the output correct?
- **Consistency**: Similar results for similar inputs?
- **Completeness**: Does it address all requirements?
- **Efficiency**: Prompt complexity vs. output quality
- **Cost**: Token usage and API costs

### A/B Testing Prompts
```
Test Scenario: Product description generation

Version A (Simple):
"Write a product description for [product]"

Version B (Advanced):
[Your optimized prompt with multiple techniques]

Measure:
- Time to acceptable output
- Number of iterations needed
- Conversion rate (if applicable)
- User satisfaction scores
```

---

## Advanced Technique Selection Guide

| **Task Type** | **Recommended Techniques** |
|---------------|----------------------------|
| Complex calculations | Chain-of-Thought, Self-Consistency |
| Classification | Few-Shot Learning, Structured Output |
| Strategic decisions | Tree of Thoughts, Perspective Taking |
| Creative content | Iterative Refinement, Few-Shot |
| Fact-based analysis | RAG Simulation, Principle-Based |
| Multi-step processes | Prompt Chaining |
| Learning/exploration | Socratic Questioning, Meta-Prompting |
| High-stakes accuracy | Self-Consistency, RAG, Negative Prompting |

Remember: The best prompt is the simplest one that reliably produces the desired output.
