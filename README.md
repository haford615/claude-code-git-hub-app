# Prompt Engineering GPT

A comprehensive AI assistant specialized in prompt engineering for large language models (LLMs). This GPT helps users craft, analyze, and optimize prompts for ChatGPT, Claude, GPT-4, and other AI models.

## What This GPT Does

### Core Features
- **Prompt Analysis**: Reviews and critiques existing prompts
- **Prompt Creation**: Helps build effective prompts from scratch
- **Optimization**: Improves prompt quality using proven techniques
- **Framework Application**: Implements CRISPE, RACE, APE, and other frameworks
- **Best Practices**: Teaches and applies prompt engineering principles

### Use Cases
- Writing better ChatGPT/Claude prompts for specific tasks
- Optimizing prompts for code generation
- Creating effective few-shot learning examples
- Implementing chain-of-thought reasoning
- Crafting role-based personas for AI assistants
- Debugging why prompts aren't working as expected
- Learning prompt engineering fundamentals

## How to Use This GPT

### Setup Options

#### Option 1: OpenAI Custom GPT
1. Go to [chat.openai.com](https://chat.openai.com)
2. Click "Explore GPTs" → "Create a GPT"
3. Copy the contents of `gpt-config.md` into the instructions
4. Name it "Prompt Engineering Expert"
5. Save and use

#### Option 2: Claude Projects
1. Create a new Project in Claude
2. Add `gpt-config.md` as project knowledge
3. Use the custom instructions from the config
4. Reference prompt templates as needed

#### Option 3: Direct Use
Simply copy relevant sections from `gpt-config.md` into your conversations with any AI assistant.

## Quick Start Examples

### Example 1: Analyze an Existing Prompt
```
I have this prompt: "Write a blog post about AI"
Can you help me improve it?
```

### Example 2: Create a New Prompt
```
I need a prompt that will help me generate product descriptions
for an e-commerce site selling outdoor gear. The descriptions
should be SEO-friendly and engaging.
```

### Example 3: Apply a Framework
```
Help me create a prompt using the CRISPE framework for
analyzing customer feedback data.
```

## Project Structure

```
.
├── README.md                          # This file
├── gpt-config.md                      # Main GPT configuration/instructions
├── templates/                         # Prompt templates by category
│   ├── code-generation.md            # Programming prompts
│   ├── content-creation.md           # Writing and content prompts
│   ├── data-analysis.md              # Analysis and insights prompts
│   └── general-purpose.md            # Versatile templates
└── examples/                          # Real-world examples
    ├── before-after.md               # Prompt improvement examples
    ├── advanced-techniques.md        # Complex prompting examples
    └── common-mistakes.md            # What to avoid
```

## Prompt Engineering Principles

### The 5 Key Elements
1. **Clear Role**: Who should the AI be?
2. **Specific Task**: What exactly should it do?
3. **Relevant Context**: What background info is needed?
4. **Desired Format**: How should the output look?
5. **Constraints**: What are the limitations?

### Common Techniques
- **Few-Shot Learning**: Provide examples
- **Chain-of-Thought**: Request step-by-step reasoning
- **Role-Playing**: Assign expert personas
- **Prompt Chaining**: Break into sequential steps
- **Delimiters**: Use markers for complex structures

## Best Practices Checklist

- [ ] Is the task clearly defined?
- [ ] Have I provided necessary context?
- [ ] Is the desired output format specified?
- [ ] Are there examples if needed (few-shot)?
- [ ] Have I set appropriate constraints?
- [ ] Is the language unambiguous?
- [ ] Would someone else understand this prompt?

## Tips for Success

### DO:
✓ Start simple, then iterate
✓ Test multiple variations
✓ Be specific about output format
✓ Provide examples when possible
✓ Use structured formats for complex prompts

### DON'T:
✗ Overcomplicate unnecessarily
✗ Assume context the AI doesn't have
✗ Mix too many tasks in one prompt
✗ Use ambiguous language
✗ Forget to specify constraints

## Contributing

Have a great prompt template or technique? Contributions are welcome!
- Add templates to the `templates/` directory
- Share before/after examples in `examples/`
- Update best practices based on latest research

## Resources

### Further Reading
- [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [Anthropic Prompt Engineering Guide](https://docs.anthropic.com/claude/docs/prompt-engineering)
- [Prompt Engineering Guide (DAIR.AI)](https://www.promptingguide.ai/)

### Frameworks Referenced
- **CRISPE**: Capacity, Insight, Statement, Personality, Experiment
- **RACE**: Role, Action, Context, Expectation
- **APE**: Action, Purpose, Expectation
- **Chain-of-Thought (CoT)**: Step-by-step reasoning
- **Tree of Thoughts (ToT)**: Exploring multiple reasoning paths

## License

MIT License - Feel free to use, modify, and share.

## Support

For questions or issues:
- Open an issue in this repository
- Refer to the templates and examples provided
- Test prompts iteratively and refine based on results

---

**Remember**: Great prompts are crafted through iteration. Start with a solid foundation, test, refine, and optimize based on real results.
