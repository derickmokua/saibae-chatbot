import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

try:
    # Configure the API key from your .env file
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY not found in your .env file. Please ensure it is set correctly.")
    genai.configure(api_key=api_key)

    print("Attempting to list available models for your API key...")
    print("=" * 50)

    # List all models and find the ones that support the 'generateContent' method we need
    found_models = False
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"[FOUND] Available model: {m.name}")
            found_models = True
    
    print("=" * 50)
    
    if not found_models:
        print("\n[ERROR] No models supporting 'generateContent' were found for your API key.")
        print("Please check the following:")
        print("1. Is your API key correct and active in the Google AI Studio?")
        print("2. Is the 'Generative Language API' (or Vertex AI API) enabled in your Google Cloud project?")
    else:
        print("\nSUCCESS! Please copy one of the model names listed above (e.g., 'models/gemini-pro')")
        print("and share it with me so we can update the main.py file.")

except Exception as e:
    print(f"\nAn unexpected error occurred: {e}")
