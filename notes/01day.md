Q: What is an LLM?
Ans: An LLM (Large Language Model) is an AI model trained on vast amounts of text data to understand and generate human-like language. It can perform tasks such as answering questions, summarizing text, translating languages, writing code, and generating content.

Q: What is a token?
Ans: A token is the basic unit of text that an LLM processes. A token can be a word, part of a word, punctuation mark, or symbol. For example, the sentence "Hello world!" may be split into multiple tokens depending on the tokenizer used.

Q: What is inference?
Ans: Inference is the process of using a trained AI model to generate predictions or responses from new input data. When you send a prompt to an LLM and receive an answer, the model is performing inference.

Q: Why use an API route?
Ans: An API route acts as a secure backend endpoint that handles requests between the client and external services. It is used to:

Protect sensitive credentials and API keys.
Perform server-side logic and data processing.
Validate and sanitize user input.
Prevent direct exposure of third-party services to the frontend.

Q: Why are API keys secret?
Ans: API keys are secret because they authenticate access to a service and may incur costs or grant access to sensitive resources. If exposed publicly, unauthorized users can misuse them, leading to security risks, data breaches, service abuse, or unexpected charges.

Q: What is a prompt?
Ans: A prompt is the input or instruction given to an AI model to guide its response. The quality and clarity of a prompt often influence the quality of the output.

Q: What is prompt engineering?
Ans: Prompt engineering is the practice of designing and refining prompts to obtain more accurate, relevant, and useful responses from AI models.

Q: What is context window?
Ans: The context window is the maximum amount of information (measured in tokens) that an LLM can consider at one time, including both the input prompt and generated output.

Q: What is temperature in an LLM?
Ans: Temperature controls the randomness of the model's responses. Lower values produce more focused and deterministic answers, while higher values produce more creative and varied outputs.

Q: What is RAG (Retrieval-Augmented Generation)?
Ans: RAG is a technique that combines information retrieval with an LLM. Relevant documents are retrieved from a knowledge source and provided to the model, helping it generate more accurate and up-to-date answers.