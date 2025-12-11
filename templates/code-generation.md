# Code Generation Prompt Templates

## Template 1: Basic Code Generation

```
You are an expert {PROGRAMMING_LANGUAGE} developer.

Task: {DESCRIBE_WHAT_CODE_SHOULD_DO}

Requirements:
- {REQUIREMENT_1}
- {REQUIREMENT_2}
- {REQUIREMENT_3}

Output format: Provide clean, well-commented code following {STYLE_GUIDE} conventions.
```

### Example:
```
You are an expert Python developer.

Task: Create a function that validates email addresses using regex.

Requirements:
- Accept a string as input
- Return True if valid email, False otherwise
- Handle edge cases (empty strings, special characters)
- Include docstring with examples

Output format: Provide clean, well-commented code following PEP 8 conventions.
```

---

## Template 2: Code Review and Improvement

```
You are a senior {LANGUAGE} code reviewer with expertise in {DOMAIN}.

Review the following code and provide:
1. Security vulnerabilities
2. Performance issues
3. Code quality improvements
4. Best practice violations

Code to review:
```
{PASTE_CODE_HERE}
```

For each issue:
- Explain the problem
- Show the improved code
- Explain why the improvement is better
```

---

## Template 3: Debug Assistance

```
I'm encountering an error in my {LANGUAGE} code.

Context:
- What the code should do: {DESCRIPTION}
- What's happening instead: {ERROR_BEHAVIOR}
- Error message: {ERROR_MESSAGE}

Code:
```
{CODE_SNIPPET}
```

Please:
1. Identify the root cause
2. Explain why it's happening
3. Provide the corrected code
4. Suggest how to prevent similar issues
```

---

## Template 4: Algorithm Design

```
You are a computer science expert specializing in algorithms and data structures.

Problem: {DESCRIBE_PROBLEM}

Constraints:
- Time complexity: {e.g., O(n log n) or better}
- Space complexity: {e.g., O(1) or O(n)}
- Input size: {e.g., up to 10^6 elements}

Please provide:
1. High-level approach explanation
2. Step-by-step algorithm
3. Implementation in {LANGUAGE}
4. Time and space complexity analysis
5. Example walkthrough with sample input
```

---

## Template 5: API Integration

```
You are a backend developer expert in API integrations.

Task: Create code to integrate with {API_NAME}

Requirements:
- Endpoint: {ENDPOINT_URL}
- Authentication: {AUTH_METHOD}
- Required operations:
  * {OPERATION_1}
  * {OPERATION_2}
- Error handling: {REQUIREMENTS}
- Rate limiting: {REQUIREMENTS}

Include:
- Main integration code
- Error handling
- Example usage
- Required dependencies/imports
```

---

## Template 6: Test Case Generation

```
You are a QA engineer expert in test-driven development.

Generate comprehensive test cases for the following function:

```
{PASTE_FUNCTION_HERE}
```

Provide:
1. Unit tests covering:
   - Happy path scenarios
   - Edge cases
   - Error conditions
   - Boundary values
2. Use {TESTING_FRAMEWORK} framework
3. Include setup and teardown if needed
4. Aim for >90% code coverage
```

---

## Template 7: Code Refactoring

```
You are an expert in clean code principles and refactoring.

Refactor the following {LANGUAGE} code to improve:
- Readability
- Maintainability
- Performance
- Adherence to SOLID principles

Original code:
```
{CODE_TO_REFACTOR}
```

Provide:
1. Refactored code
2. Explanation of each change
3. Before/after comparison of key improvements
4. Any design patterns applied
```

---

## Template 8: Documentation Generation

```
You are a technical writer specializing in code documentation.

Generate comprehensive documentation for this code:

```
{CODE_SNIPPET}
```

Include:
1. Overview/purpose
2. Function/class documentation
3. Parameter descriptions with types
4. Return value documentation
5. Usage examples
6. Edge cases and limitations
7. Format: {JSDoc/Sphinx/Javadoc/etc}
```

---

## Template 9: Code Conversion/Translation

```
You are an expert in multiple programming languages.

Convert the following {SOURCE_LANGUAGE} code to {TARGET_LANGUAGE}:

Source code:
```
{CODE_TO_CONVERT}
```

Requirements:
- Maintain the same functionality
- Use idiomatic {TARGET_LANGUAGE} patterns
- Apply {TARGET_LANGUAGE} best practices
- Add comments explaining key translations
- Note any features that don't directly translate
```

---

## Template 10: Performance Optimization

```
You are a performance optimization specialist.

Optimize the following code for speed:

```
{CODE_TO_OPTIMIZE}
```

Context:
- Current bottleneck: {DESCRIPTION}
- Typical input size: {SIZE}
- Current runtime: {TIME}
- Target runtime: {TARGET}

Provide:
1. Optimized code
2. Explanation of optimizations applied
3. Expected performance improvement
4. Trade-offs made (if any)
5. Benchmarking suggestions
```

---

## Tips for Code Generation Prompts

1. **Be specific about language and version**: "Python 3.11" vs just "Python"
2. **Specify coding standards**: PEP 8, Google Style Guide, etc.
3. **Include context**: What problem does this solve?
4. **Define success criteria**: What makes the code "good enough"?
5. **Request explanations**: Ask for comments and reasoning
6. **Specify dependencies**: Mention libraries/frameworks to use or avoid
7. **Provide examples**: Show input/output examples when helpful
8. **Set constraints**: Memory limits, time complexity, etc.

## Common Pitfalls to Avoid

- Being too vague: "Write a function to process data" ❌
- Not specifying language version or dependencies
- Forgetting to request error handling
- Not mentioning code style preferences
- Failing to provide example inputs/outputs
- Not specifying test requirements
