# Before & After: Prompt Improvement Examples

## Example 1: Blog Post Creation

### ❌ Before (Weak Prompt)
```
Write a blog post about AI.
```

**Problems:**
- No target audience
- No specific topic
- No length requirement
- No tone or style guidance
- No structure specified

### ✅ After (Strong Prompt)
```
You are a technology blogger who writes for non-technical business executives.

Write a blog post about how AI is transforming customer service in retail.

Requirements:
- Target audience: C-suite executives with limited technical knowledge
- Tone: Professional but accessible, optimistic but realistic
- Length: 800-1000 words
- Structure:
  * Compelling introduction with a real-world example
  * 3 main sections: Current challenges, AI solutions, ROI potential
  * Conclusion with actionable next steps
- Include: 2-3 specific company examples, avoid technical jargon
- SEO keywords: AI customer service, retail automation, customer experience

Format with H2 subheadings and short paragraphs for readability.
```

**Improvements:**
- Clear role and audience
- Specific topic and angle
- Defined structure and length
- Tone guidance
- Concrete requirements

---

## Example 2: Code Generation

### ❌ Before (Weak Prompt)
```
Write a function to process user data.
```

**Problems:**
- No programming language specified
- Vague task description
- No input/output specification
- No requirements or constraints
- No context about data structure

### ✅ After (Strong Prompt)
```
You are an expert Python developer.

Create a function that validates and sanitizes user registration data.

Input: Dictionary with keys: 'email', 'username', 'password', 'age'
Output: Tuple of (is_valid: bool, sanitized_data: dict, errors: list)

Requirements:
- Email: Valid format, lowercase, strip whitespace
- Username: 3-20 chars, alphanumeric + underscore only, no profanity
- Password: Min 8 chars, must contain uppercase, lowercase, number, special char
- Age: Integer, must be 13-120

Also:
- Return descriptive error messages for each validation failure
- Use type hints
- Include docstring with examples
- Follow PEP 8 style
- Handle edge cases (None values, empty strings, etc.)

Include 3-4 test cases demonstrating the function.
```

**Improvements:**
- Language specified
- Clear inputs and outputs
- Detailed requirements
- Style guidelines
- Test cases requested

---

## Example 3: Data Analysis

### ❌ Before (Weak Prompt)
```
Analyze this sales data.
```

**Problems:**
- No data provided or described
- No specific question
- No output format
- No analysis goals
- Missing business context

### ✅ After (Strong Prompt)
```
You are a retail data analyst.

Analyze Q4 2024 sales data to identify trends and recommend actions for Q1 2025.

Data structure:
- Date (daily)
- Product_Category (Electronics, Clothing, Home, Sports)
- Sales_Amount (USD)
- Units_Sold
- Region (North, South, East, West)
- 120 days of data (~14,000 records)

Analysis needed:
1. Top performing categories by revenue and growth
2. Regional performance comparison
3. Daily/weekly patterns
4. Year-over-year comparison vs Q4 2023 (assume -5% overall)
5. Underperforming segments

Provide:
- Executive summary (5 bullet points)
- 3 key visualizations (describe what to chart)
- Specific recommendations for inventory and marketing
- SQL queries for the analysis
- Statistical significance of findings

Format: Structured report suitable for VP of Sales.
```

**Improvements:**
- Clear role and objective
- Data structure described
- Specific analytical questions
- Output format defined
- Business context provided

---

## Example 4: Email Writing

### ❌ Before (Weak Prompt)
```
Write an email to my boss.
```

**Problems:**
- No purpose stated
- No context
- No tone guidance
- Unknown relationship dynamics
- No key points to cover

### ✅ After (Strong Prompt)
```
You are helping me draft a professional email.

Recipient: My direct manager (Sarah Chen, Engineering Manager)
Context: I've been working on the API redesign project for 3 months
Purpose: Request 2-week deadline extension

Key points to include:
- Current progress: 75% complete, core functionality done
- Reason for delay: Unforeseen security vulnerability requiring major refactor
- New timeline: Need until March 15 (2 weeks extension from March 1)
- Impact: No impact on Q1 launch if approved, allows thorough security testing
- My commitment: Will deliver comprehensive security audit documentation

Tone: Professional, accountable (taking ownership), solution-focused
Length: 150-200 words
Structure: Context → Situation → Request → Proposed solution → Commitment

Relationship: Good working relationship, she values transparency and proactive communication.
```

**Improvements:**
- Clear purpose and context
- Specific points to cover
- Tone and relationship context
- Structure guidance
- Length constraint

---

## Example 5: SQL Query

### ❌ Before (Weak Prompt)
```
Write SQL to get customer orders.
```

**Problems:**
- No database schema
- Unclear requirements
- No filtering criteria
- No specific columns needed
- No aggregation specified

### ✅ After (Strong Prompt)
```
You are a database developer working with PostgreSQL 14.

Generate a SQL query for a monthly sales report.

Schema:
- customers (id, name, email, join_date, region)
- orders (id, customer_id, order_date, total_amount, status)
- order_items (id, order_id, product_id, quantity, price)
- products (id, name, category)

Requirements:
Get all customers who:
- Placed orders in December 2024
- Total purchase amount > $500
- Status = 'completed'

Show:
- Customer name and email
- Total number of orders
- Total amount spent
- Most purchased product category
- First and last order dates

Group by customer, order by total amount DESC
Limit to top 100 customers

Provide:
1. The complete query with comments
2. Explanation of JOIN logic
3. Expected performance for 1M+ records
4. Index recommendations
```

**Improvements:**
- Database system specified
- Schema provided
- Specific filtering and aggregation
- Output columns defined
- Performance considerations

---

## Example 6: Creative Content

### ❌ Before (Weak Prompt)
```
Write a story about a robot.
```

**Problems:**
- No genre or style
- No length
- No target audience
- No specific themes
- No plot direction

### ✅ After (Strong Prompt)
```
You are a science fiction writer known for character-driven narratives.

Write a short story about a service robot gaining consciousness.

Parameters:
- Genre: Literary sci-fi (focus on internal experience, not action)
- Length: 1000-1200 words
- Audience: Adult readers of thoughtful sci-fi (think Ted Chiang)
- POV: First person from robot's perspective
- Tone: Contemplative, slightly melancholic, ultimately hopeful

Story elements:
- Setting: Near-future care home for elderly humans
- Protagonist: Service robot designated "Unit-7" who assists one elderly woman
- Catalyst: Unexpected emotional response to music
- Conflict: Internal struggle between programming and emerging feelings
- Theme: What makes someone "real" - memory, emotion, choice?

Style:
- Show consciousness emerging gradually (not sudden awakening)
- Use sensory details from robot's unique perspective
- Include the elderly woman's role (she senses the change)
- Avoid clichés (no robot uprising, no evil corporation plot)
- End with ambiguity about whether this is consciousness or complex programming

Begin with the robot performing its routine tasks normally.
```

**Improvements:**
- Genre and style specified
- Length and audience defined
- Detailed story structure
- Theme and tone guidance
- Specific creative constraints

---

## Example 7: Product Description

### ❌ Before (Weak Prompt)
```
Describe this water bottle.
```

**Problems:**
- No product details
- No target customer
- No key features
- No brand voice
- No conversion goal

### ✅ After (Strong Prompt)
```
You are an e-commerce copywriter for an outdoor gear brand.

Write a product description for our new insulated water bottle.

Product: ThermalFlow Pro 32oz
Features:
- Triple-wall vacuum insulation (keeps cold 24hrs, hot 12hrs)
- Made from 18/8 food-grade stainless steel
- Leak-proof flip cap with carry loop
- Fits standard cup holders
- BPA-free, dishwasher safe
- Available in 6 colors
- Price: $34.99

Target customer:
- Age 25-45, active lifestyle
- Values: Sustainability, quality, performance
- Uses: Gym, hiking, office, commuting

Brand voice: Enthusiastic but authentic, emphasizes durability and eco-friendliness

Requirements:
- Length: 120-150 words
- Include: Emotional appeal + practical benefits
- Structure: Hook → Features → Benefits → Call-to-action
- SEO keywords: insulated water bottle, stainless steel, vacuum sealed
- Highlight: Eco-friendly (reduces plastic waste)
- Avoid: Overused adjectives like "amazing," "revolutionary"

End with compelling CTA focused on sustainability angle.
```

**Improvements:**
- Product details provided
- Target customer defined
- Brand voice specified
- Structure and requirements clear
- SEO considerations included

---

## Example 8: Technical Explanation

### ❌ Before (Weak Prompt)
```
Explain blockchain.
```

**Problems:**
- No audience level specified
- No scope defined
- No depth indication
- No specific angle
- No format preference

### ✅ After (Strong Prompt)
```
You are a technical educator who excels at making complex concepts accessible.

Explain blockchain technology to a non-technical business executive who's considering whether to implement it in their supply chain.

Audience level:
- Understands basic business/database concepts
- No programming knowledge
- Skeptical of hype, wants practical understanding

Cover:
1. What it is (simple definition, no jargon)
2. How it differs from traditional databases (key concept)
3. Why it's useful for supply chains (specific benefits)
4. Real-world example (successful implementation)
5. Limitations and when NOT to use it
6. Cost/complexity considerations

Style:
- Use concrete analogies (avoid abstract tech metaphors)
- Length: 400-500 words
- Structure: Short paragraphs, clear headings
- Include: 1-2 diagrams description
- Tone: Educational, balanced (not promotional)

Start with: "Think of a traditional database like a filing cabinet that one person controls..."
```

**Improvements:**
- Audience precisely defined
- Specific use case context
- Balanced perspective requested
- Analogies and examples included
- Practical decision-making focus

---

## Example 9: Debugging Help

### ❌ Before (Weak Prompt)
```
My code doesn't work.
```

**Problems:**
- No code provided
- No error message
- No expected behavior
- No environment details
- No troubleshooting attempts

### ✅ After (Strong Prompt)
```
I'm getting an error in my Python Flask application and need help debugging.

Environment:
- Python 3.11
- Flask 2.3.0
- SQLAlchemy 2.0
- PostgreSQL 14
- Running locally on macOS

Expected behavior:
POST request to /api/users should create new user and return 201 with user JSON

Actual behavior:
Getting 500 Internal Server Error

Error message:
```
sqlalchemy.exc.IntegrityError: (psycopg2.errors.NotNullViolation) null value in column "email" violates not-null constraint
```

Code:
```python
@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.get_json()
    user = User(
        username=data['username'],
        email=data['email'],
        age=data.get('age')
    )
    db.session.add(user)
    db.session.commit()
    return jsonify(user.to_dict()), 201
```

Request payload:
```json
{"username": "john_doe", "age": 25}
```

What I've tried:
- Checked database schema (email column is NOT NULL)
- Verified User model has email field defined
- Request is definitely hitting this endpoint

Questions:
1. Why is email null when I'm passing it?
2. How should I handle missing required fields?
3. Best practice for validation in Flask?
```

**Improvements:**
- Complete environment details
- Error message included
- Code and data provided
- Expected vs actual behavior
- Prior troubleshooting steps
- Specific questions

---

## Example 10: Meeting Preparation

### ❌ Before (Weak Prompt)
```
Help me prepare for a meeting.
```

**Problems:**
- No meeting context
- No goals or objectives
- No attendees specified
- No preparation type
- No time constraints

### ✅ After (Strong Prompt)
```
You are an executive coach helping me prepare for a critical stakeholder meeting.

Meeting context:
- Type: Quarterly business review with CEO and board member
- Duration: 60 minutes
- My role: VP of Product
- Purpose: Present product roadmap and get approval for Q2 priorities

Attendees:
- CEO (very data-driven, impatient with fluff)
- Board member (focused on ROI and competitive positioning)
- CFO (will attend last 15 mins)

My objectives:
1. Get approval for $500K engineering investment
2. Align on top 3 priorities for Q2
3. Address concerns about delayed mobile app launch

Challenges:
- Mobile app is 2 months behind schedule
- Competitor just launched similar feature
- Budget is tight

Help me:
1. Structure the 60-minute agenda (time-boxed)
2. Prepare opening statement (2 minutes, set right tone)
3. Anticipate 5 tough questions and draft responses
4. Create talking points for the budget request
5. Prepare data/metrics to reference
6. Suggest how to address the delay proactively

Tone for responses: Confident but accountable, solution-focused, data-backed.
```

**Improvements:**
- Complete meeting context
- Attendee profiles and expectations
- Clear objectives
- Known challenges identified
- Specific preparation needs
- Tone guidance

---

## Key Takeaways

### Common Weak Prompt Patterns
1. Single sentence with vague request
2. No context or background
3. Missing specifications
4. No audience definition
5. Unclear success criteria

### Strong Prompt Characteristics
1. **Specific role assignment** - Who should the AI be?
2. **Clear objective** - What exactly is needed?
3. **Relevant context** - Why and for whom?
4. **Detailed requirements** - What are the specs?
5. **Format specification** - How should it look?
6. **Constraints** - What are the limitations?
7. **Examples (when helpful)** - Show don't just tell

### The Improvement Process
1. Start with your initial prompt
2. Ask yourself:
   - Who is this for?
   - What exactly do I want?
   - What context is needed?
   - How should the output look?
   - What should it NOT include?
3. Add specifications systematically
4. Test and iterate

Remember: Time spent crafting a good prompt saves time spent fixing inadequate outputs!
