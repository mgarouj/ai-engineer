# Call Me Maybe

Make a small language model call functions reliably.

**Weeks 16–18**

## Learn in this order

### How language models work

1. Tokens and tokenization (BPE)
2. Embeddings
3. Positional encoding
4. Attention
5. Queries, keys and values
6. Multi-head attention
7. Transformer block
8. Context window
9. Pretraining and instruction tuning
10. Hallucination

### Generating text

11. Logits
12. Greedy decoding
13. Temperature, top-k, top-p
14. Stop tokens
15. Finite-state machine
16. Constrained decoding

### Using models

17. Hugging Face Transformers
18. System, user and assistant messages
19. Prompt engineering
20. Few-shot examples
21. JSON Schema
22. Pydantic
23. Function calling
24. Quantization
25. LoRA fine-tuning

## Then build it

You turn a normal sentence into a correct function call. You control the model token by token, so its answer is always valid JSON.

1. Load the small model and read its logits
2. Describe the functions with a schema
3. Block every token that breaks the JSON
4. Pick the right function for each request
5. Extract arguments with the right types
6. Test with empty, strange and wrong requests

Check the official 42 subject before you start. Its rules come first.

## Folders

- `notes/`: what you learn
- `project/`: your code
