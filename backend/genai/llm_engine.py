from transformers import pipeline
from .prompt_templates import build_prompt

# Local LLM model
generator = pipeline(
    "text-generation",
    model="distilgpt2"
)

def generate_answer(question, context=""):

    prompt = build_prompt(question, context)

    result = generator(
        prompt,
        max_length=200,
        num_return_sequences=1
    )

    answer = result[0]["generated_text"]

    return answer