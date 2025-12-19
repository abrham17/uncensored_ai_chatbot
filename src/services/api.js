import axios from 'axios';

const API_URL = 'https://router.huggingface.co/v1/chat/completions';

export const sendMessageToHF = async (messages, token) => {
    if (!token) {
        throw new Error('Hugging Face API Token is missing.');
    }

    try {
        const response = await axios.post(
            API_URL,
            {
                model: "openchat/openchat-3.5-0106",
                messages: messages,
                max_tokens: 512,
                temperature: 0.7,
                stream: false
            },
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        if (response.data && response.data.choices && response.data.choices.length > 0) {
            return response.data.choices[0].message.content;
        }
        return "Error: No response from model.";
    } catch (error) {
        console.error("API Error Object:", error);
        if (error.response) {
            console.error("Server Response Data:", error.response.data);
            // Return the specific error message from HF if available
            if (error.response.data.error) {
                throw new Error(`HF API Error: ${error.response.data.error}`);
            }
        }
        throw error;
    }
};
