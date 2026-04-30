import { useCallback, useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export function useOpenAIChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);

  const sendMessage = useCallback(async (text: string) => {
    setLoading(true);
    const userMessage = { role: 'user' as const, text };
    setMessages((prev) => [...prev, userMessage]);
    setSecondsLeft(120); // Reset timer

    try {
      if (!API_KEY) {
        throw new Error('Missing OpenAI API key');
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are Skillo Base AI from ASAP Kerala TBB. Help students with courses, tests, events, skill coins (10 coins=Rs.10), placements, TBB modules. Keep responses concise, helpful, institutional tone. Flag complex queries for human support.'
            },
            ...messages,
            userMessage,
          ],
          max_tokens: 250,
          temperature: 0.7,
        }),
      });

      if (!response.ok) throw new Error('API error');

      const data = await response.json();
      const aiText = data.choices[0].message.content;

      setMessages((prev) => [...prev, { role: 'assistant' as const, text: aiText }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant' as const, text: 'Sorry, AI service temporarily unavailable. Escalating to TBB support.' }]);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  // Timer logic
  useEffect(() => {
    if (secondsLeft > 0) {
      const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [secondsLeft]);

  return { messages, sendMessage, loading, secondsLeft };
}

