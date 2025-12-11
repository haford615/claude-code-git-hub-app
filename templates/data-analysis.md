# Data Analysis Prompt Templates

## Template 1: Data Exploration

```
You are a data analyst expert in exploratory data analysis.

Analyze the following dataset and provide insights:

Dataset description:
- Source: {SOURCE}
- Size: {ROWS} rows, {COLUMNS} columns
- Domain: {INDUSTRY/FIELD}
- Time period: {PERIOD}

Columns:
{LIST_COLUMNS_AND_TYPES}

Please provide:
1. Summary statistics for key variables
2. Data quality assessment (missing values, outliers, inconsistencies)
3. Distribution analysis
4. Correlation findings
5. Initial patterns or anomalies
6. Recommendations for further analysis

Format: {Narrative/Bullet points/Report}
```

---

## Template 2: Statistical Analysis

```
You are a statistician with expertise in {SPECIFIC_METHOD}.

Research question: {QUESTION}

Data:
- Sample size: {N}
- Variables: {LIST}
- Data type: {cross-sectional/time-series/panel}

Analysis needed:
1. Appropriate statistical test(s)
2. Assumptions and how to verify them
3. Step-by-step analysis procedure
4. Expected output interpretation
5. Potential limitations

Significance level: {ALPHA}
Confidence level: {PERCENTAGE}

Provide:
- Null and alternative hypotheses
- Test selection justification
- Interpretation guidelines
- Visualization recommendations
```

---

## Template 3: Predictive Modeling

```
You are a data scientist specializing in machine learning.

Build a predictive model for: {PREDICTION_TARGET}

Dataset details:
- Target variable: {VARIABLE} ({classification/regression})
- Features: {NUMBER} features
- Dataset size: {ROWS} rows
- Imbalance: {DESCRIPTION if applicable}

Requirements:
1. Recommend appropriate algorithms (with justification)
2. Data preprocessing steps needed
3. Feature engineering suggestions
4. Train/validation/test split strategy
5. Evaluation metrics to use
6. Model tuning approach

Provide:
- Step-by-step modeling workflow
- Code snippets in {PYTHON/R}
- Expected performance benchmarks
- Deployment considerations
```

---

## Template 4: Business Intelligence Report

```
You are a business intelligence analyst.

Create an executive report analyzing: {BUSINESS_QUESTION}

Data sources:
- {SOURCE_1}: {DESCRIPTION}
- {SOURCE_2}: {DESCRIPTION}

Stakeholder: {ROLE/DEPARTMENT}
Time frame: {PERIOD}

Report should include:
1. Executive Summary (key findings in 3-5 bullets)
2. Methodology
3. Key metrics and KPIs
4. Trends analysis
5. Comparative analysis (vs. {BENCHMARK/PREVIOUS_PERIOD})
6. Insights and implications
7. Actionable recommendations
8. Appendix (detailed tables/charts)

Format: {PowerPoint/PDF/Dashboard}
Tone: {Executive/Technical/Mixed}
```

---

## Template 5: SQL Query Generation

```
You are a database expert specializing in {DATABASE_SYSTEM}.

Generate SQL query for: {BUSINESS_QUESTION}

Database schema:
```
{PASTE_SCHEMA_OR_DESCRIPTION}
```

Requirements:
- Query type: {SELECT/INSERT/UPDATE/JOIN/etc}
- Performance: Optimize for {speed/readability}
- Complexity: {simple/intermediate/advanced}

Provide:
1. Complete SQL query
2. Query explanation (step-by-step)
3. Expected output structure
4. Performance considerations
5. Alternative approaches (if any)
6. Index recommendations (if applicable)

Include:
- Comments in the SQL
- Sample output
- Execution plan considerations
```

---

## Template 6: A/B Test Analysis

```
You are a conversion optimization analyst.

Analyze this A/B test:

Test details:
- Hypothesis: {HYPOTHESIS}
- Variant A: {DESCRIPTION}
- Variant B: {DESCRIPTION}
- Sample size: A={N}, B={N}
- Duration: {DAYS}
- Primary metric: {METRIC}
- Secondary metrics: {LIST}

Results:
- Variant A: {METRIC_VALUE}
- Variant B: {METRIC_VALUE}

Please provide:
1. Statistical significance test
2. Practical significance assessment
3. Confidence intervals
4. Winner declaration (or inconclusive)
5. Secondary metrics impact
6. Recommendations
7. Sample size adequacy check

Include:
- P-value interpretation
- Effect size
- Power analysis
- Decision rationale
```

---

## Template 7: Data Visualization Guidance

```
You are a data visualization expert.

Create visualization recommendations for: {DATA/INSIGHT}

Data characteristics:
- Type: {categorical/numerical/time-series/geospatial}
- Variables to show: {NUMBER}
- Audience: {technical/non-technical}
- Purpose: {explore/explain/engage}

For each recommended visualization:
1. Chart type (with justification)
2. Axes and scales
3. Color scheme guidance
4. Labels and annotations
5. Interactive elements (if applicable)
6. Tools to use: {Tableau/Python/R/Excel}

Provide:
- Sketch/description of layout
- Design best practices
- Common pitfalls to avoid
- Accessibility considerations
```

---

## Template 8: Time Series Analysis

```
You are an expert in time series analysis and forecasting.

Analyze this time series data: {DESCRIPTION}

Data details:
- Frequency: {daily/weekly/monthly/etc}
- Period covered: {START} to {END}
- {NUMBER} observations
- Metric: {WHAT_IS_MEASURED}

Analysis needed:
1. Trend identification
2. Seasonality detection
3. Stationarity testing
4. Autocorrelation analysis
5. Forecasting method recommendation
6. Forecast for next {N} periods

Provide:
- Decomposition results
- Model selection justification
- Forecast with confidence intervals
- Model diagnostics
- Code in {LANGUAGE}
- Visualization recommendations
```

---

## Template 9: Customer Segmentation

```
You are a marketing analyst specializing in customer segmentation.

Segment customers based on: {CRITERIA}

Available data:
- Customer count: {N}
- Variables: {LIST_VARIABLES}
- Business goal: {OBJECTIVE}

Segmentation approach:
- Method: {RFM/K-means/Hierarchical/Other}
- Number of segments: {N or "recommend"}

Deliverables:
1. Segmentation methodology
2. Optimal number of segments (with justification)
3. Segment profiles and characteristics
4. Segment sizes
5. Naming/labeling for each segment
6. Key differentiators between segments
7. Strategic recommendations per segment

Include:
- Validation metrics
- Visualization of segments
- Implementation code
```

---

## Template 10: Cohort Analysis

```
You are a product analyst specializing in cohort analysis.

Analyze user cohorts for: {PRODUCT/FEATURE}

Cohort definition: Users who {COHORT_CRITERIA} in {TIME_PERIOD}

Metrics to track:
- Primary: {METRIC_1}
- Secondary: {METRIC_2, METRIC_3}

Analysis parameters:
- Cohort size: {WEEKLY/MONTHLY}
- Tracking period: {N} {days/weeks/months}
- Date range: {START} to {END}

Provide:
1. Cohort retention/conversion table
2. Trends across cohorts
3. Best and worst performing cohorts
4. Insights on drop-off points
5. Recommendations for improvement
6. Visualization suggestions

Format: {Table/Chart/Dashboard}
```

---

## Template 11: Anomaly Detection

```
You are a data analyst specializing in anomaly detection.

Detect anomalies in: {DATA_DESCRIPTION}

Dataset:
- Metric: {WHAT_YOU'RE_MONITORING}
- Frequency: {TIME_INTERVAL}
- Baseline period: {PERIOD}
- Current observations: {N}

Detection requirements:
1. Method: {statistical/ML-based/rule-based}
2. Sensitivity: {high/medium/low}
3. Alert threshold: {CRITERIA}

Provide:
- Anomalies detected with timestamps
- Severity classification
- Potential root causes
- False positive assessment
- Recommendations for monitoring
- Implementation approach

Include:
- Detection algorithm explanation
- Threshold justification
- Visualization of anomalies
```

---

## Template 12: Data Quality Assessment

```
You are a data quality specialist.

Assess data quality for: {DATASET_NAME}

Quality dimensions to evaluate:
1. Completeness (missing values)
2. Accuracy (correctness)
3. Consistency (across sources/time)
4. Timeliness (freshness)
5. Validity (constraint adherence)
6. Uniqueness (duplicates)

Dataset context:
- Source: {SOURCE}
- Size: {DIMENSIONS}
- Purpose: {USE_CASE}
- Update frequency: {FREQUENCY}

Provide:
- Quality score per dimension
- Critical issues identified
- Impact assessment (low/medium/high)
- Root cause analysis
- Remediation recommendations
- Monitoring suggestions

Format as:
- Executive summary
- Detailed findings by dimension
- Action plan with priorities
```

---

## Data Analysis Best Practices

### DO:
✓ Clearly state the business question
✓ Describe the data structure and size
✓ Specify required output format
✓ Mention the audience (technical vs non-technical)
✓ Include relevant domain context
✓ Request interpretation, not just numbers
✓ Ask for visualizations when helpful
✓ Specify tools/languages if relevant

### DON'T:
✗ Assume the AI has access to your data
✗ Skip context about what the data represents
✗ Forget to mention data quality issues
✗ Ignore the business objective
✗ Request analysis without defining success
✗ Overlook statistical assumptions
✗ Forget to ask for actionable insights

## Tips for Effective Data Analysis Prompts

1. **Provide schema/structure**: Describe your data format clearly
2. **Include sample data**: Show a few rows if possible
3. **State assumptions**: What do you already know?
4. **Define metrics**: Be specific about calculations
5. **Specify constraints**: Time limits, tool preferences, etc.
6. **Request explanations**: Don't just get code, understand it
7. **Ask for validation**: Include accuracy checks
8. **Consider audience**: Tailor complexity to stakeholders
9. **Include business context**: Why does this analysis matter?
10. **Request visualizations**: Specify chart types or ask for recommendations
