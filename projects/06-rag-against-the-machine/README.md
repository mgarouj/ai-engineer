# RAG against the machine

Answer questions about a big codebase, with sources.

**Weeks 19–21**

## Learn in this order

### Search

1. Why RAG exists
2. Chunking
3. Chunk overlap
4. Chunking code vs chunking text
5. Inverted index
6. TF-IDF
7. BM25

### Semantic search

8. Text embeddings
9. Cosine similarity
10. Approximate nearest neighbours (HNSW)
11. Vector database
12. pgvector
13. Hybrid search
14. Reranking

### Answering and measuring

15. Grounded prompts
16. Citing sources
17. Evaluation dataset
18. Recall@k
19. Precision@k and MRR
20. LLM as a judge
21. Latency and cost
22. Prompt injection from documents

## Then build it

Your system searches the code and docs, gives the best parts to a language model, and answers from them. You also measure how good the search is.

1. Split the code and docs into chunks
2. Build and save the search index
3. Return the best sources for a question
4. Generate an answer from those sources
5. Measure recall@5 on code and docs
6. Compare BM25 with hybrid search

Check the official 42 subject before you start. Its rules come first.

## Folders

- `notes/`: what you learn
- `project/`: your code
