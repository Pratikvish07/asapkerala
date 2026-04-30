import { useEffect, useState } from 'react';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { useOpenAIChat } from '../../hooks/useOpenAIChat';

export function StudentAiChatbotPage() {
  const { messages, sendMessage, loading, secondsLeft } = useOpenAIChat();
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim()) {
      sendMessage(inputText.trim());
      setInputText('');
    }
  };

  useEffect(() => {
    // Initial greeting
    sendMessage('Hi, show my profile summary and next TBB event.');
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Skillo Base AI"
        title="ASAP Kerala Student AI Assistant"
        description="Powered by OpenAI. Handles course queries, TBB events, skill coins, tests, placements. Escalates after 120s inactivity."
      />

      {secondsLeft > 0 && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 px-5 py-4 text-sm text-orange-700">
          Auto-escalate to TBB support in {secondsLeft}s if unresolved.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SurfaceSection title="Live Chat">
          <div className="h-96 overflow-y-auto space-y-4 p-4 bg-slate-50 rounded-lg border">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-2xl rounded-lg px-4 py-3 text-sm ${
                msg.role === 'user' ? 'ml-auto bg-primary text-white' : 'bg-white border border-grayBorder'
              }`}>
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="max-w-2xl rounded-lg px-4 py-3 text-sm bg-slate-100 border border-grayBorder">
                Thinking...
              </div>
            )}
          </div>
          <div className="flex gap-3 mt-4">
            <input 
              className="input-field flex-1" 
              placeholder="Ask about events, tests, coins, courses..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              className="btn-primary px-6" 
              onClick={handleSend}
              disabled={loading || !inputText.trim()}
            >
              Send
            </button>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Quick Queries">
          <div className="space-y-3 text-sm">
            <button onClick={() => sendMessage('Show my course progress and next test')} className="w-full rounded-lg border border-grayBorder p-3 text-left hover:bg-slate-50">
              Course progress & tests
            </button>
            <button onClick={() => sendMessage('My skill coins balance and redeem options')} className="w-full rounded-lg border border-grayBorder p-3 text-left hover:bg-slate-50">
              Skill coins & redeem
            </button>
            <button onClick={() => sendMessage('Upcoming TBB events and passes')} className="w-full rounded-lg border border-grayBorder p-3 text-left hover:bg-slate-50">
              TBB events
            </button>
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}

