import { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { aiService } from '../services/aiService.js';
import { formatMonthLabel } from '../utils/formatters.js';

const SUGGESTED_QUESTIONS = [
  'Tháng này tôi đã chi bao nhiêu?',
  'Danh mục nào tốn tiền nhất?',
  'Tôi có đang vượt ngân sách không?',
  'So với tháng trước thì sao?',
  'Gợi ý giúp tôi cách tiết kiệm',
];

const MAX_INPUT_LENGTH = 2000;

/** Render **bold** segments and turn "* " bullets into "• " — the assistant replies in light markdown. */
function FormattedText({ text }) {
  return text.split('\n').map((line, lineIdx) => {
    const normalized = line.replace(/^(\s*)[*-]\s+/, '$1• ');
    const parts = normalized.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1em]">
        {parts.map((part, i) =>
          part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
            <strong key={i} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export function ChatWidget({ selectedMonth }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, error, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const data = await aiService.chat({ messages: nextMessages, month: selectedMonth });
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Trợ lý tạm thời không khả dụng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    // Enter sends, Shift+Enter adds a new line
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setError('');
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="fixed z-40 inset-x-3 bottom-24 sm:inset-x-auto sm:right-5 sm:w-[400px] h-[min(600px,calc(100vh-8rem))] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-emerald-600 text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Bot className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Trợ lý tài chính</p>
                <p className="text-xs text-emerald-100">
                  Dữ liệu {formatMonthLabel(selectedMonth).toLowerCase()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  className="p-1.5 rounded-lg hover:bg-white/15 disabled:opacity-50"
                  title="Cuộc trò chuyện mới"
                  aria-label="Cuộc trò chuyện mới"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15"
                aria-label="Đóng trợ lý"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl rounded-tl-md bg-white border border-slate-200 text-sm text-slate-700 max-w-[85%]">
                  Xin chào! Mình có thể trả lời câu hỏi về thu chi, ngân sách và gợi ý cách tiết
                  kiệm dựa trên dữ liệu của bạn. Bạn muốn hỏi gì?
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, idx) =>
              msg.role === 'user' ? (
                <div key={idx} className="flex justify-end">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-tr-md bg-emerald-600 text-white text-sm max-w-[85%] whitespace-pre-wrap break-words">
                    {msg.content}
                  </div>
                </div>
              ) : (
                <div key={idx} className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-md bg-white border border-slate-200 text-sm text-slate-800 max-w-[85%] break-words">
                    <FormattedText text={msg.content} />
                  </div>
                </div>
              )
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl rounded-tl-md bg-white border border-slate-200 text-sm text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang suy nghĩ...
                </div>
              </div>
            )}

            {error && (
              <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                {error}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-100 bg-white">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_INPUT_LENGTH}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Hỏi về chi tiêu của bạn..."
                className="flex-1 resize-none max-h-28 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40"
                aria-label="Gửi"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400 text-center">
              Trợ lý AI có thể nhầm lẫn — hãy kiểm tra lại số liệu quan trọng.
            </p>
          </form>
        </div>
      )}

      {/* Floating toggle button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed z-40 bottom-5 right-5 w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition-colors"
        aria-label={open ? 'Đóng trợ lý tài chính' : 'Mở trợ lý tài chính'}
        title="Trợ lý tài chính"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  );
}
