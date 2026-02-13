import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileType } from 'lucide-react';

interface AssetModalProps {
  onClose: () => void;
}

export const AssetModal: React.FC<AssetModalProps> = ({ onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="w-full max-w-md bg-neutral-900 border border-neutral-800 text-white rounded-xl shadow-2xl overflow-hidden"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.2 }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-md">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500">Asset Library</span>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={14} className="text-neutral-400" />
          </button>
        </div>

        <div className="p-5 bg-[#0a0a0a]">
          <div className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-4 rounded-lg transition-all border border-neutral-800/50 hover:border-neutral-700">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-neutral-800/80 rounded-lg flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:bg-neutral-700 transition-all">
                <FileType size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-base tracking-tight">Lost Mono</span>
                    <span className="text-[9px] font-mono bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-700">.TTF</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
                    <span>124 KB</span>
                    <span className="w-0.5 h-0.5 rounded-full bg-neutral-600" />
                    <span>Personal License</span>
                </div>
              </div>
            </div>
            
            <motion.button 
              className="bg-[#ccff00] text-black p-2.5 rounded-md hover:bg-[#b3e600] transition-colors shadow-lg shadow-[#ccff00]/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} strokeWidth={2.5} />
            </motion.button>
          </div>
          
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-[9px] uppercase tracking-wider text-neutral-600">
                <span>Storage</span>
                <span>24% Used</span>
            </div>
            <div className="flex gap-1.5 h-1 w-full">
                <div className="flex-1 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-[#ccff00]"></div>
                </div>
                <div className="flex-1 bg-neutral-800 rounded-full"></div>
                <div className="flex-1 bg-neutral-800 rounded-full"></div>
                <div className="flex-1 bg-neutral-800 rounded-full"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};