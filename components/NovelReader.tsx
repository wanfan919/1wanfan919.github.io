import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface NovelReaderProps {
  content: string;
  onClose: () => void;
}

export const NovelReader: React.FC<NovelReaderProps> = ({ content, onClose }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [content]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#f0e6d2] text-slate-900 w-full max-w-2xl h-[80vh] rounded shadow-2xl flex flex-col relative overflow-hidden font-serif border-4 border-[#8b4513]">
        {/* Header */}
        <div className="bg-[#8b4513] text-[#f0e6d2] p-4 flex justify-between items-center shadow-md shrink-0">
          <div>
              <h2 className="text-xl font-bold tracking-widest uppercase">The Wandering Fiction</h2>
              <p className="text-xs opacity-80 font-mono">流浪小说 / Draft_Final_v3.doc</p>
          </div>
          <button onClick={onClose} className="hover:bg-[#a0522d] p-1 rounded transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Paper Texture & Content */}
        <div className="flex-1 overflow-y-auto p-8 relative" ref={scrollRef}>
            {/* Lines texture */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(#000_1px,transparent_1px)] bg-[length:100%_2rem] mt-9"></div>
            
            <div className="prose prose-slate max-w-none">
                <p className="whitespace-pre-wrap text-lg leading-8 text-slate-800">
                    {content}
                </p>
            </div>
            
            <div className="mt-8 pt-8 border-t-2 border-dashed border-slate-400 text-center text-slate-500 italic text-sm">
                (Waiting for next contributor...)
            </div>
        </div>
      </div>
    </div>
  );
};