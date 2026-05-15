/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Bell,
  Download,
  FileText,
  HelpCircle,
  Info,
  Landmark,
  LayoutDashboard,
  Link as LinkIcon,
  MessageSquare,
  Mic,
  MoreVertical,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import React from 'react';

export default function App() {
  return (
    <div className="bg-background text-on-surface font-body-md selection:bg-secondary-fixed min-h-screen">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 h-screen flex overflow-hidden">
        <ChatPanel />
        <DocumentPreview />
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 z-50 flex flex-col py-md w-64 h-full border-r border-outline bg-surface-container-low">
      <div className="px-md mb-xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center">
          <FileText size={18} />
        </div>
        <div className="font-headline-md text-[18px] font-semibold tracking-tight text-primary">FinDoc AI</div>
      </div>
      <nav className="flex-1 space-y-1 px-sm">
        <a
          className="flex items-center gap-md px-md py-sm rounded transition-colors text-on-surface-variant font-medium hover:bg-surface-container-high"
          href="#"
        >
          <LayoutDashboard size={20} />
          <span className="font-title-sm text-title-sm">Dashboard</span>
        </a>
        <a
          className="flex items-center gap-md px-md py-sm transition-all duration-150 rounded-lg text-primary font-medium bg-surface-container-high"
          href="#"
        >
          <MessageSquare size={20} />
          <span className="font-title-sm text-title-sm">Chat Assistant</span>
        </a>
        <a
          className="flex items-center gap-md px-md py-sm rounded transition-colors text-on-surface-variant font-medium hover:bg-surface-container-high"
          href="#"
        >
          <Landmark size={20} />
          <span className="font-title-sm text-title-sm">Reconciliation</span>
        </a>
        <a
          className="flex items-center gap-md px-md py-sm rounded transition-colors text-on-surface-variant font-medium hover:bg-surface-container-high"
          href="#"
        >
          <Settings size={20} />
          <span className="font-title-sm text-title-sm">Settings</span>
        </a>
      </nav>
      <div className="mt-auto px-md">
        <button className="w-full flex items-center justify-center gap-sm bg-primary text-on-primary py-sm rounded-lg font-bold hover:opacity-90 transition-opacity">
          <Plus size={20} />
          New Analysis
        </button>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="fixed left-64 top-0 right-0 z-40 bg-surface border-b border-outline flex justify-between items-center px-lg py-sm h-16">
      <div className="flex items-center gap-md">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            className="pl-10 pr-md py-base bg-surface-container-lowest border border-outline rounded-full text-body-md focus:ring-1 focus:ring-primary focus:outline-none w-80 h-9 transition-shadow"
            placeholder="Search documents or queries..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-lg">
        <div className="flex items-center gap-md">
          <button className="p-base hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center h-8 w-8">
            <Bell size={20} className="text-on-surface-variant" />
          </button>
          <button className="p-base hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center h-8 w-8">
            <HelpCircle size={20} className="text-on-surface-variant" />
          </button>
        </div>
        <div className="h-6 w-px bg-outline-variant"></div>
        <div className="flex items-center gap-sm">
          <span className="font-body-md text-body-md text-on-surface-variant">Upload Document</span>
          <img
            alt="User Profile Avatar"
            className="w-8 h-8 rounded-full border border-outline-variant object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH2xAcXkyqa2xl61fThD9ewgcLL8KjzGorWJvtwpDV_i588bIJmNahe_xJjrohKwzEjs6Dxuf_onigQ-EDYuq41etuamNvmeihVfg0wxamWoV5M0oauyvKZPBrgjyTPAGxJgUYItoiULX-8ta-Gv470WN_2NxmZ5YJ8OK1_-yMxN9Rb8M4hmZ3JVShVBofYyL9oeZzjr2p_MS7yhY2-ewquzhOSkLZXJvt7kzRB0hgo30d6pY4Tu-IijVl9szLBlryHJS3TVq76Uc1"
          />
        </div>
      </div>
    </header>
  );
}

function DocumentPreview() {
  return (
    <section className="flex-1 bg-surface-container-low p-lg flex flex-col overflow-hidden border-l border-outline">
      <div className="bg-surface-container-lowest border border-outline rounded-2xl flex-1 relative overflow-hidden flex flex-col shadow-sm">
        {/* Preview Toolbar */}
        <div className="p-md border-b border-outline flex items-center justify-between bg-surface-container-lowest">
          <div className="flex items-center gap-sm">
            <FileText size={18} className="text-on-surface-variant" />
            <span className="font-title-sm text-[15px] font-medium text-primary">TechCorp_Invoice_03.pdf</span>
          </div>
          <div className="flex items-center gap-sm">
            <button className="p-base hover:bg-surface-container-low rounded-lg transition-colors flex justify-center items-center h-8 w-8">
              <ZoomIn size={20} className="text-on-surface-variant" />
            </button>
            <button className="p-base hover:bg-surface-container-low rounded-lg transition-colors flex justify-center items-center h-8 w-8">
              <ZoomOut size={20} className="text-on-surface-variant" />
            </button>
            <button className="p-base hover:bg-surface-container-low rounded-lg transition-colors flex justify-center items-center h-8 w-8">
              <Download size={20} className="text-on-surface-variant" />
            </button>
          </div>
        </div>

        {/* Actual Preview Area */}
        <div className="flex-1 overflow-auto p-xl bg-surface-dim/20 flex justify-center custom-scrollbar">
          <div className="w-[600px] bg-white shadow-lg border border-outline-variant p-xl min-h-[840px] relative">
            {/* Invoice Header */}
            <div className="flex justify-between border-b pb-lg mb-lg border-outline-variant">
              <div>
                <h1 className="font-display-lg text-display-lg text-primary">TECHCORP</h1>
                <p className="text-body-sm text-on-surface-variant">
                  123 Innovation Way
                  <br />
                  Silicon Valley, CA 94043
                </p>
              </div>
              <div className="text-right">
                <h2 className="font-headline-md text-headline-md">INVOICE</h2>
                <p className="font-data-mono text-data-mono text-on-surface-variant">#03-2023-TC</p>
                <p className="text-body-sm text-on-surface-variant mt-sm">Date: Oct 24, 2023</p>
              </div>
            </div>

            {/* Invoice Details */}
            <div className="mb-xl">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-base">
                BILL TO:
              </p>
              <p className="font-title-sm text-title-sm">Global Finance Corp</p>
              <p className="text-body-sm text-on-surface-variant">
                450 Wall St, New York, NY 10005
              </p>
            </div>

            {/* Data Table */}
            <table className="w-full text-left mb-xl">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr>
                  <th className="p-sm font-label-caps text-label-caps">DESCRIPTION</th>
                  <th className="p-sm font-label-caps text-label-caps text-right">QTY</th>
                  <th className="p-sm font-label-caps text-label-caps text-right">UNIT PRICE</th>
                  <th className="p-sm font-label-caps text-label-caps text-right">AMOUNT</th>
                </tr>
              </thead>
              <tbody className="text-body-md">
                <tr className="border-b border-outline-variant">
                  <td className="p-sm">Enterprise License (Yearly)</td>
                  <td className="p-sm text-right">1</td>
                  <td className="p-sm text-right font-data-mono">1,200.00€</td>
                  <td className="p-sm text-right font-data-mono">1,200.00€</td>
                </tr>
                <tr className="border-b border-outline-variant">
                  <td className="p-sm">Cloud Maintenance</td>
                  <td className="p-sm text-right">5</td>
                  <td className="p-sm text-right font-data-mono">50.00€</td>
                  <td className="p-sm text-right font-data-mono">250.00€</td>
                </tr>
              </tbody>
            </table>

            {/* Totals Section with AI Evidence */}
            <div className="flex justify-end">
              <div className="w-48 space-y-sm">
                <div className="flex justify-between text-body-sm text-on-surface-variant">
                  <span>Subtotal:</span>
                  <span className="font-data-mono">1,450.00€</span>
                </div>
                <div className="flex justify-between text-body-sm text-on-surface-variant">
                  <span>Tax (0%):</span>
                  <span className="font-data-mono">0.00€</span>
                </div>
                <div className="relative mt-sm">
                  {/* Intelligence Blue Bounding Box */}
                  <div className="absolute -inset-1 bg-secondary-container/10 border border-secondary-container rounded intelligence-glow pointer-events-none"></div>
                  <div className="flex justify-between font-title-sm text-title-sm pt-sm border-t border-outline-variant relative z-10">
                    <span>Total:</span>
                    <span className="font-data-mono">1,450.00€</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-xl pt-xl border-t border-outline-variant text-center opacity-40">
              <p className="text-body-sm italic">Thank you for your business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatPanel() {
  return (
    <section className="w-[450px] bg-surface flex flex-col overflow-hidden">
      <div className="p-md border-b border-outline flex items-center justify-between">
        <div className="flex items-center gap-sm">
          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
            <Sparkles size={16} />
          </div>
          <div>
            <p className="font-title-sm text-[15px] font-semibold text-primary">Analysis Assistant</p>
            <p className="text-body-sm text-on-surface-variant flex items-center gap-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Online
            </p>
          </div>
        </div>
        <button className="p-base hover:bg-surface-container-low rounded-full transition-colors h-8 w-8 flex items-center justify-center">
          <MoreVertical size={18} className="text-on-surface-variant" />
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-lg space-y-lg custom-scrollbar bg-background">
        {/* User Message */}
        <div className="flex flex-col items-end">
          <div className="bg-primary text-on-primary p-4 rounded-2xl rounded-tr-sm max-w-[85%] shadow-sm">
            <p className="font-body-md text-sm">What is the total amount?</p>
          </div>
          <span className="text-label-caps text-on-surface-variant mt-xs mr-xs font-medium">
            10:42 AM
          </span>
        </div>

        {/* AI Message */}
        <div className="flex flex-col items-start">
          <div className="flex items-start gap-sm max-w-[90%]">
            <div className="w-7 h-7 rounded-full border border-outline bg-surface-container-lowest flex items-center justify-center shrink-0 mt-sm shadow-sm">
              <Sparkles size={14} className="text-primary" />
            </div>
            <div className="bg-surface-container-lowest border border-outline p-4 rounded-2xl rounded-tl-sm intelligence-glow shadow-sm">
              <p className="text-on-surface mb-3 text-sm leading-relaxed">
                The total amount is <span className="font-semibold text-primary">1,450.00€</span>.
              </p>
              {/* Reference chip */}
              <div className="inline-flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline hover:bg-surface-container-high transition-colors cursor-pointer group mt-1">
                <FileText
                  size={14}
                  className="text-on-surface-variant group-hover:text-primary transition-colors"
                />
                <span className="font-data-mono text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">
                  TechCorp_Invoice_03.pdf
                </span>
                <LinkIcon size={12} className="text-on-surface-variant opacity-80" />
              </div>
            </div>
          </div>
          <span className="text-label-caps text-on-surface-variant mt-xs ml-10 font-medium tracking-wide">
            AI Assistant • Just now
          </span>
        </div>

        {/* Intelligence Blue Outer Glow Example (Status) */}
        <div className="flex items-center gap-3 p-3 bg-surface-container-lowest border border-outline rounded-xl mt-md shadow-sm">
          <div className="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
             <Info size={14} className="text-primary" />
          </div>
          <p className="text-body-sm text-on-surface-variant leading-snug">
            AI has verified the totals match the line item calculations.
          </p>
        </div>
      </div>

      {/* Message Input Area */}
      <div className="p-lg border-t border-outline bg-surface">
        <div className="relative bg-surface-container-lowest border border-outline rounded-2xl p-base focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all shadow-sm">
          <textarea
            className="w-full bg-transparent border-none focus:ring-0 resize-none min-h-[80px] p-sm text-body-md placeholder:text-on-surface-variant outline-none"
            placeholder="Ask anything about the document..."
            defaultValue=""
          />
          <div className="flex justify-between items-center px-sm pb-sm">
            <div className="flex gap-sm">
              <button className="p-xs text-on-surface-variant hover:text-secondary transition-colors rounded-md hover:bg-surface-container-low">
                <Paperclip size={20} />
              </button>
              <button className="p-xs text-on-surface-variant hover:text-secondary transition-colors rounded-md hover:bg-surface-container-low">
                <Mic size={20} />
              </button>
            </div>
            <button className="bg-primary text-on-primary px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors text-sm shadow-sm ring-1 ring-inset ring-primary/20">
              Send
              <Send size={14} />
            </button>
          </div>
        </div>
        <p className="text-label-caps text-on-surface-variant text-center mt-md font-semibold">
          AI analysis can make mistakes. Verify important information.
        </p>
      </div>
    </section>
  );
}
