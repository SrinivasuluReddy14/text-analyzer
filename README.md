# Text Analyzer CLI Tool

## Overview
This project is a simple command-line tool that converts unstructured text into structured output.

## Features
- Accepts text input from file or default text
- Generates:
  - One-line summary
  - Three key points
  - Sentiment analysis

## How to Run

1. Install dependencies:
   npm install

2. Run with default text:
   node index.js

3. Run with file input:
   node index.js sample.txt

## Approach
The system is designed to integrate with an LLM API. Due to API quota limitations, a mock response is used to demonstrate functionality.

## Output Format

{
  "summary": "...",
  "key_points": ["...", "...", "..."],
  "sentiment": "..."
}

## Improvements
- Add real API integration
- Add UI interface
- Add batch processing