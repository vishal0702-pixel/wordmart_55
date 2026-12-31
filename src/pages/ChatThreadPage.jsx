import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Send, Phone, Star, Archive } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';

const QUICK_REPLIES = ['Share rate card', 'Is delivery included?', 'Send yard photos'];

export function ChatThreadPage() {
  const { threadId } = useParams();
  const navigate = useNavigate();
  const { threads, sendMessageInThread, markThreadRead, toggleThreadFlag, showToast } = useApp();
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const thread = threads.find((t) => t.id === threadId);

  useEffect(() => {
    if (threadId) markThreadRead(threadId);
  }, [threadId, markThreadRead]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread?.messages?.length]);

  if (!thread) {
    return (
      <AppShell>
        <PageHeader title="Chat" backTo="/messages" />
        <div className="p-6 text-center">
          <p className="text-sm font-semibold">Conversation not found.</p>
          <button
            type="button"
            onClick={() => navigate('/messages')}
            className="mt-4 rounded-xl bg-[#181411] px-4 py-2 text-xs font-bold text-white"
          >
            Back to Messages
          </button>
        </div>
      </AppShell>
    );
  }

  const handleSend = (val) => {
    const clean = (val ?? text).trim();
    if (!clean) return;
    sendMessageInThread(thread.id, clean);
    setText('');
  };

  return (
    <AppShell hideNav>
      <PageHeader
        title={thread.name}
        subtitle={thread.role}
        backTo="/messages"
        right={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleThreadFlag(thread.id, 'favourite')}
              aria-label="Favourite chat"
              className="tap-scale flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4EFE6]"
            >
              <Star
                className={`h-4 w-4 ${
                  thread.favourite ? 'fill-[#181411] text-[#181411]' : 'text-[#6C6056]'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => toggleThreadFlag(thread.id, 'archived')}
              aria-label="Archive chat"
              className="tap-scale flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4EFE6]"
            >
              <Archive
                className={`h-4 w-4 ${thread.archived ? 'text-[#181411]' : 'text-[#6C6056]'}`}
              />
            </button>
            <button
              type="button"
              onClick={() => showToast(`Calling ${thread.name} (demo)`)}
              aria-label="Call supplier"
              className="tap-scale flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#432C1E]"
            >
              <Phone className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <div className="border-b border-[#E6DDD0]/70 bg-[#F4EFE6] px-4 py-2 text-[11px] font-semibold text-[#181411]">
        Regarding: {thread.context}
      </div>

      <main className="flex-1 space-y-2.5 overflow-y-auto bg-[#F4EFE6] px-4 py-4">
        {thread.messages.map((m) => {
          const isMe = m.from === 'me';
          return (
            <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                  isMe
                    ? 'rounded-br-sm bg-[#181411] text-white'
                    : 'rounded-bl-sm border border-[#E6DDD0]/80 bg-white text-[#181411]'
                }`}
              >
                <p>{m.text}</p>
                <p
                  className={`mt-1 text-right text-[9.5px] font-medium ${
                    isMe ? 'text-[#FFFFFF]' : 'text-[#6C6056]'
                  }`}
                >
                  {m.time}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </main>

      <div className="sticky bottom-0 border-t border-[#E6DDD0] bg-white px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2">
        <div className="mb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => handleSend(qr)}
              className="tap-scale shrink-0 rounded-full border border-[#E6DDD0] bg-[#F4EFE6] px-3 py-1 text-[11px] font-semibold text-[#181411]"
            >
              {qr}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-2.5 text-sm text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="tap-scale flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#432C1E] text-white"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}
