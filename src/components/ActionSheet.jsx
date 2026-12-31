import React, { useState } from 'react';
import { X, Phone, MessageCircle, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Reusable clean bottom-sheet for:
 * mode = 'price' | 'whatsapp' | 'call' | 'enquiry'
 */
export function ActionSheet({ open, mode, subject, onClose }) {
  const { buyerProfile, openOrCreateThread, showToast } = useApp();
  const [qty, setQty] = useState('');
  const [note, setNote] = useState('');
  const [phone, setPhone] = useState(buyerProfile.phone || '+91 98220 41580');
  const [submitted, setSubmitted] = useState(false);

  if (!open || !subject) return null;

  const resetAndClose = () => {
    setSubmitted(false);
    setQty('');
    setNote('');
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    openOrCreateThread({
      name: subject.sellerName,
      role: subject.sellerRole,
      context: subject.title,
      phone: subject.phone,
      initialText:
        mode === 'enquiry'
          ? `Service Enquiry for ${subject.title}. ${note || 'Please share availability and quote.'}`
          : `Requesting best price for ${subject.title}${qty ? ` (${qty})` : ''}. ${note}`,
    });
    showToast(mode === 'enquiry' ? 'Enquiry sent to provider!' : 'Best price request sent!');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[390px] sm:max-w-[360px] max-h-[85dvh] overflow-y-auto no-scrollbar rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                mode === 'whatsapp'
                  ? 'bg-[#F4EFE6] text-[#432C1E]'
                  : mode === 'call'
                  ? 'bg-[#F4EFE6] text-[#181411]'
                  : 'bg-[#F4EFE6] text-[#181411]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {mode === 'price' && 'Get Best Price'}
              {mode === 'enquiry' && 'Send Service Enquiry'}
              {mode === 'whatsapp' && 'WhatsApp Connect'}
              {mode === 'call' && 'Direct Call'}
            </span>
            <h3 className="mt-1.5 truncate text-base font-bold text-[#181411]">{subject.sellerName}</h3>
            <p className="truncate text-xs text-[#6C6056]">{subject.title}</p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="tap-scale flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-[#6C6056]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'call' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-4 text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#432C1E] text-white">
                <Phone className="h-6 w-6" />
              </div>
              <p className="text-xs font-medium text-[#6C6056]">Verified Business Number</p>
              <p className="mt-1 text-xl font-bold tracking-wide text-[#181411]">
                {subject.phone || '+91 98230 44120'}
              </p>
              <p className="mt-1 text-[11px] text-[#6C6056]">Prototype demo • No real call placed</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={resetAndClose}
                className="tap-scale rounded-2xl border border-[#E6DDD0] py-3 text-sm font-semibold text-[#181411]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast(`Calling ${subject.sellerName}...`);
                  resetAndClose();
                }}
                className="tap-scale flex items-center justify-center gap-2 rounded-2xl bg-[#432C1E] py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                Dial Now
              </button>
            </div>
          </div>
        )}

        {mode === 'whatsapp' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#432C1E]">
                <MessageCircle className="h-4 w-4" />
                Pre-filled WhatsApp Message
              </div>
              <p className="rounded-xl bg-white p-3 text-xs leading-relaxed text-[#181411] shadow-sm">
                Namaste {subject.sellerName}, I found <strong>{subject.title}</strong> on Wood Mart.
                Please share your latest wholesale rate and dispatch availability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                showToast('Opening WhatsApp chat (demo preview)');
                resetAndClose();
              }}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#432C1E] py-3.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Continue to WhatsApp
            </button>
          </div>
        )}

        {(mode === 'price' || mode === 'enquiry') && !submitted && (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'price' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#181411]">
                  Required Quantity
                </label>
                <input
                  type="text"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder={subject.unit ? `e.g. 50 ${subject.unit}` : 'e.g. 50 CFT or 20 sheets'}
                  className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5 text-sm text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#181411]">
                Your Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5 text-sm text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#181411]">
                Short Note (Optional)
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  mode === 'enquiry'
                    ? 'City, timeline or work details...'
                    : 'Delivery city or preferred grade...'
                }
                className="w-full resize-none rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5 text-sm text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#181411] py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#26201B]"
            >
              <Send className="h-4 w-4" />
              {mode === 'enquiry' ? 'Send Enquiry' : 'Get Best Price'}
            </button>
          </form>
        )}

        {(mode === 'price' || mode === 'enquiry') && submitted && (
          <div className="py-3 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4EFE6] text-[#432C1E]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="text-lg font-bold text-[#181411]">
              {mode === 'enquiry' ? 'Enquiry Sent!' : 'Request Sent!'}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6C6056]">
              {subject.sellerName} usually responds within 15 minutes. We also saved this chat in
              your Messages tab.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="tap-scale mt-5 w-full rounded-2xl bg-[#432C1E] py-3 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
