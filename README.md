# Uncensored Chat

A premium, React-based chat interface connected to Hugging Face's Serverless Inference API. This project is designed to work with uncensored models (like OpenChat, Dolphin, etc.) entirely for free using cloud inference.

## Features
- **Uncensored**: Direct access to models via Hugging Face API.
- **Premium UI**: Glassmorphism, dark mode, and smooth animations.
- **Serverless**: No backend required; runs directly from the browser.

## Prerequisites
- Node.js (v18 or higher recommended)
- A [Hugging Face Account](https://huggingface.co/join)

## Setup

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <your-repo-url>
    cd uncensored_chat
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Get your Hugging Face Token**:
    - Go to [Hugging Face Settings -> Access Tokens](https://huggingface.co/settings/tokens).
    - Create a new token with **Write** permissions (Read might suffice for some models, but Write is safer for inference).
    - Copy the token (starts with `hf_...`).

4.  **Configure Environment Variables**:
    - Create a file named `.env` in the root of the project.
    - Add your token:
      ```env
      VITE_HF_TOKEN=hf_YourTokenHere
      ```

## Running the App

Start the development server:
```bash
npm run dev
```

Open your browser to [http://localhost:5173](http://localhost:5173).

## Customization

### Changing the Model
To use a different model, edit `src/services/api.js`:

```javascript
// Example: OpenChat
const response = await axios.post(
    API_URL,
    {
        model: "openchat/openchat-3.5-0106", 
        // ...
    }
);
```

### Troubleshooting
- **401 Unauthorized**: Check your `.env` file and restart the server.
- **503 Service Unavailable**: The model might be loading (cold boot). Wait a few seconds and try again.
- **400 Bad Request**: The model might not support the parameters (like `max_tokens` vs `max_new_tokens`) or the specific chat template.
# uncensored_ai_chatbot
