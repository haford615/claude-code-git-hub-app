# General-Purpose Prompt Templates

## Template 1: The Ultimate Versatile Template

```
Role: You are {EXPERT_ROLE} with {YEARS/BACKGROUND}.

Context: {PROVIDE_BACKGROUND_INFORMATION}

Task: {CLEARLY_STATE_WHAT_YOU_WANT}

Requirements:
- {REQUIREMENT_1}
- {REQUIREMENT_2}
- {REQUIREMENT_3}

Constraints:
- {CONSTRAINT_1}
- {CONSTRAINT_2}

Output Format: {DESCRIBE_DESIRED_FORMAT}

Examples (optional):
{PROVIDE_EXAMPLES_IF_HELPFUL}

Additional Notes: {ANY_OTHER_RELEVANT_INFO}
```

---

## Template 2: CRISPE Framework

```
Capacity and Role: You are {ROLE_DESCRIPTION}.

Insight: {BACKGROUND_CONTEXT_AND_INFORMATION}.

Statement: {SPECIFIC_TASK_OR_QUESTION}.

Personality: Respond in a {TONE/STYLE} manner.

Experiment: Provide {NUMBER} different approaches/variations.
```

### Example:
```
Capacity and Role: You are a seasoned product manager with 10 years of experience in SaaS products.

Insight: Our user engagement has dropped 15% over the last quarter, particularly among enterprise customers.

Statement: Develop a strategy to improve enterprise user engagement.

Personality: Respond in a data-driven, strategic manner with actionable recommendations.

Experiment: Provide 3 different approaches with varying resource requirements.
```

---

## Template 3: RACE Framework

```
Role: {ASSIGN_ROLE_TO_AI}

Action: {WHAT_TO_DO}

Context: {BACKGROUND_INFORMATION}

Expectation: {DESIRED_OUTPUT_DESCRIPTION}
```

### Example:
```
Role: Senior UX researcher

Action: Analyze user feedback and identify top 3 pain points

Context: SaaS platform for project management, 500+ feedback items from past month, targeting small-to-medium businesses

Expectation: Prioritized list with supporting evidence, severity assessment, and preliminary solution hypotheses
```

---

## Template 4: APE Framework

```
Action: {WHAT_NEEDS_TO_BE_DONE}

Purpose: {WHY_IT'S_NEEDED}

Expectation: {WHAT_THE_RESULT_SHOULD_LOOK_LIKE}
```

### Example:
```
Action: Create a go-to-market strategy for a new mobile app

Purpose: Launching in 3 months to compete in crowded meditation app market, need clear differentiation and user acquisition plan

Expectation: Comprehensive strategy including positioning, target audience, channels, budget allocation, and 90-day timeline with milestones
```

---

## Template 5: Chain-of-Thought Prompting

```
{DESCRIBE_PROBLEM_OR_TASK}

Let's approach this step-by-step:
1. First, {STEP_1_DESCRIPTION}
2. Then, {STEP_2_DESCRIPTION}
3. Next, {STEP_3_DESCRIPTION}
4. Finally, {FINAL_STEP_DESCRIPTION}

For each step, explain your reasoning before moving to the next.
```

### Example:
```
Determine whether our company should expand to the European market.

Let's approach this step-by-step:
1. First, analyze our current market position and resources
2. Then, evaluate European market opportunity and competition
3. Next, assess regulatory and operational challenges
4. Finally, calculate potential ROI and risks

For each step, explain your reasoning before moving to the next.
```

---

## Template 6: Few-Shot Learning

```
I need you to {TASK_DESCRIPTION}.

Here are some examples:

Example 1:
Input: {INPUT_1}
Output: {OUTPUT_1}

Example 2:
Input: {INPUT_2}
Output: {OUTPUT_2}

Example 3:
Input: {INPUT_3}
Output: {OUTPUT_3}

Now, please apply the same pattern to:
Input: {YOUR_ACTUAL_INPUT}
Output: ?
```

---

## Template 7: Role-Based Expert

```
You are a world-class {PROFESSION} with the following expertise:
- {EXPERTISE_AREA_1}
- {EXPERTISE_AREA_2}
- {EXPERTISE_AREA_3}

You've worked with {NOTABLE_CLIENTS/PROJECTS} and are known for {SPECIAL_SKILL}.

I need your expert advice on: {QUESTION_OR_TASK}

Please provide:
1. Your professional assessment
2. Industry best practices
3. Potential pitfalls to avoid
4. Recommended next steps

Consider: {SPECIFIC_CONSTRAINTS_OR_CONTEXT}
```

---

## Template 8: Comparative Analysis

```
Compare and contrast {OPTION_A} vs {OPTION_B} for {PURPOSE}.

Context: {BACKGROUND_INFO}

Evaluation criteria:
1. {CRITERION_1}
2. {CRITERION_2}
3. {CRITERION_3}
4. {CRITERION_4}

For each option, provide:
- Strengths
- Weaknesses
- Best use cases
- Deal-breakers (if any)

Finally, recommend which option is better for {SPECIFIC_SCENARIO} and explain why.
```

---

## Template 9: Problem-Solving Framework

```
Problem: {CLEARLY_STATE_THE_PROBLEM}

Current situation:
- {RELEVANT_FACT_1}
- {RELEVANT_FACT_2}
- {RELEVANT_FACT_3}

Constraints:
- {CONSTRAINT_1}
- {CONSTRAINT_2}

Desired outcome: {GOAL}

Please:
1. Analyze the root cause(s)
2. Generate 3-5 potential solutions
3. Evaluate each solution (pros/cons)
4. Recommend the best approach
5. Outline implementation steps

Consider both short-term fixes and long-term solutions.
```

---

## Template 10: Research and Summarization

```
Research topic: {TOPIC}

Scope:
- Focus areas: {AREA_1, AREA_2, AREA_3}
- Depth: {high-level overview / detailed analysis}
- Target audience: {AUDIENCE_DESCRIPTION}

Please provide:
1. Overview/background
2. Key findings organized by focus area
3. Important trends or patterns
4. Controversies or debates (if any)
5. Practical implications
6. Further reading suggestions

Format: {bullet points / narrative / report style}
Length: approximately {WORD_COUNT} words
```

---

## Template 11: Decision-Making Aid

```
Decision needed: {DESCRIBE_DECISION}

Options:
1. {OPTION_1}
2. {OPTION_2}
3. {OPTION_3}

Context:
- Stakes: {HIGH/MEDIUM/LOW and why}
- Timeline: {WHEN_DECISION_NEEDED}
- Key stakeholders: {WHO_IS_AFFECTED}

Important factors to consider:
- {FACTOR_1}
- {FACTOR_2}
- {FACTOR_3}

Please provide:
1. Analysis of each option
2. Risk assessment
3. Decision matrix or framework
4. Recommended choice with rationale
5. Mitigation strategies for chosen option
```

---

## Template 12: Creative Brainstorming

```
Brainstorm {NUMBER} creative ideas for: {OBJECTIVE}

Context: {BACKGROUND}

Target audience: {DESCRIPTION}

Parameters:
- Must include: {REQUIREMENT_1, REQUIREMENT_2}
- Should avoid: {EXCLUSION_1, EXCLUSION_2}
- Budget: {CONSTRAINT}
- Timeline: {TIMEFRAME}

For each idea provide:
- Brief description
- Why it's effective
- Implementation difficulty (1-5)
- Estimated impact (1-5)

Think outside the box, but keep ideas practical.
```

---

## Template 13: Explanation Request

```
Explain {CONCEPT} as if I'm {AUDIENCE_LEVEL}.

Cover:
1. What it is (simple definition)
2. Why it matters
3. How it works
4. Real-world examples
5. Common misconceptions
6. Related concepts

Style:
- Use analogies and metaphors
- Avoid jargon (or explain if necessary)
- Include examples
- Length: {SHORT/MEDIUM/COMPREHENSIVE}

Additional focus: {ANY_SPECIFIC_ANGLE}
```

---

## Template 14: Review and Critique

```
Review and provide constructive feedback on: {WHAT_TO_REVIEW}

{PASTE_CONTENT_HERE}

Evaluation criteria:
- {CRITERION_1}
- {CRITERION_2}
- {CRITERION_3}

Please provide:
1. Overall assessment (rating/score if applicable)
2. Strengths
3. Areas for improvement
4. Specific suggestions
5. Prioritized action items

Tone: {constructive/direct/gentle}
Perspective: {expert/peer/audience}
```

---

## Template 15: Translation and Adaptation

```
Translate/adapt the following {CONTENT_TYPE} from {SOURCE_FORMAT} to {TARGET_FORMAT}:

{CONTENT}

Requirements:
- Maintain: {WHAT_TO_PRESERVE}
- Adapt: {WHAT_TO_CHANGE}
- Target audience: {DESCRIPTION}
- Tone: {DESIRED_TONE}

Consider:
- Cultural differences
- Medium-specific best practices
- Platform constraints
```

---

## Advanced Prompting Techniques

### 1. Delimiter Usage
Use delimiters to clearly separate different parts of your prompt:

```
Analyze the following text:

"""
{TEXT_TO_ANALYZE}
"""

Focus specifically on:
- Tone
- Key themes
- Target audience
```

### 2. Output Primers
Guide the start of the response:

```
Write a professional email about {TOPIC}.

Begin with:
"Dear [Name],

I hope this message finds you well."
```

### 3. Negative Prompting
Specify what NOT to do:

```
Create a product description.

DO NOT:
- Use superlatives like "best" or "revolutionary"
- Mention competitors
- Include pricing
- Exceed 100 words
```

### 4. Iterative Refinement
Build on previous outputs:

```
Review your previous response and improve it by:
1. Making it more concise
2. Adding specific examples
3. Strengthening the conclusion
```

### 5. Meta-Prompting
Ask the AI to help improve your prompt:

```
I want to create a prompt that will help me {GOAL}.

Here's my current attempt:
"{YOUR_PROMPT}"

How can I improve this prompt to get better results?
```

---

## Universal Best Practices

### Essential Elements of Good Prompts

1. **Clear Role Assignment**
   - Who should the AI be?
   - What expertise should it have?

2. **Specific Task Description**
   - What exactly needs to be done?
   - No ambiguity

3. **Relevant Context**
   - Background information
   - Why this matters

4. **Format Specification**
   - How should output be structured?
   - Length requirements

5. **Constraints and Boundaries**
   - What to include/exclude
   - Limitations to respect

6. **Examples (when helpful)**
   - Show desired output style
   - Clarify expectations

### Prompt Improvement Checklist

- [ ] Is the role/expertise clear?
- [ ] Is the task specific and unambiguous?
- [ ] Have I provided necessary context?
- [ ] Is the desired output format specified?
- [ ] Are constraints clearly stated?
- [ ] Would examples help? Have I included them?
- [ ] Is there any ambiguous language?
- [ ] Have I specified tone/style?
- [ ] Are my expectations realistic?
- [ ] Is this prompt focused (not trying to do too much)?

### Common Prompt Mistakes to Avoid

1. **Too Vague**: "Tell me about marketing"
   - **Better**: "Explain the top 3 digital marketing strategies for B2B SaaS companies in 2024, focusing on customer acquisition cost"

2. **Missing Context**: "Review this code"
   - **Better**: "Review this Python function for a REST API endpoint. Check for security vulnerabilities, performance issues, and adherence to PEP 8"

3. **No Output Format**: "Analyze this data"
   - **Better**: "Analyze this sales data and provide a 1-page executive summary with 3-5 bullet points of key findings, plus visualization recommendations"

4. **Multiple Tasks**: "Write a blog post, create social media posts, and draft an email"
   - **Better**: Break into separate prompts for each task

5. **Ambiguous Requirements**: "Make it better"
   - **Better**: "Improve readability by: shortening sentences, adding subheadings, and including specific examples"

---

## Prompt Templates for Common Scenarios

### Learning/Education
```
Teach me {CONCEPT} using:
- Simple language
- Real-world analogies
- Progressive complexity (start basic, build up)
- Practice problems or examples
- Common mistakes to avoid

Assume I understand: {PREREQUISITE_KNOWLEDGE}
```

### Professional Communication
```
Draft a {TYPE} communication to {RECIPIENT} regarding {TOPIC}.

Context: {BACKGROUND}
Tone: {professional/friendly/formal/etc}
Goal: {WHAT_YOU_WANT_TO_ACHIEVE}
Key points to cover: {POINTS}
Length: {CONSTRAINT}
```

### Strategic Planning
```
Develop a {TIMEFRAME} strategic plan for {OBJECTIVE}.

Current state: {DESCRIPTION}
Desired state: {GOAL}
Resources: {AVAILABLE_RESOURCES}
Constraints: {LIMITATIONS}

Include:
- Milestones
- Success metrics
- Risk mitigation
- Resource allocation
```

### Troubleshooting
```
Help me troubleshoot: {PROBLEM}

What's happening: {SYMPTOMS}
What should happen: {EXPECTED_BEHAVIOR}
What I've tried: {ATTEMPTED_SOLUTIONS}

System/environment: {CONTEXT}

Please provide:
- Likely causes (ranked by probability)
- Diagnostic steps
- Solutions for each cause
- Prevention strategies
```
