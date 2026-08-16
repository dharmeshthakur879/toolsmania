import React, { useState } from 'react';
import { Code, Sparkles, ArrowRightLeft, Check, Copy } from 'lucide-react';
import {
  processUrlEncoding,
  processHtmlEntities,
  processBase64,
  formatJsonText,
  textToMorse,
  morseToText,
  textToBinary,
  binaryToText,
  textToHex,
  hexToText,
  rot13Cipher,
} from '../../../utils/textProcessing';

interface TextEncodingControlProps {
  toolId: string;
  inputText: string;
  onInputChange: (val: string) => void;
}

export const TextEncodingControl: React.FC<TextEncodingControlProps> = ({
  toolId,
  inputText,
  onInputChange,
}) => {
  const [encodeMode, setEncodeMode] = useState<'encode' | 'decode'>('encode');
  const [jsonIndent, setJsonIndent] = useState<2 | 4 | 'minify'>(2);
  const [rotShift, setRotShift] = useState<number>(13);
  const [copied, setCopied] = useState(false);

  const getOutput = () => {
    switch (toolId) {
      case 'url-encoder-decoder':
      case 'url-encoder':
      case 'url-decoder':
        return processUrlEncoding(inputText, encodeMode);

      case 'html-entity-encoder':
      case 'html-encoder-decoder':
        return processHtmlEntities(inputText, encodeMode);

      case 'base64-encoder-decoder':
      case 'base64-text-encoder':
      case 'base64-text-decoder':
        return processBase64(inputText, encodeMode);

      case 'json-formatter':
      case 'json-validator':
        return formatJsonText(inputText, jsonIndent).result;

      case 'morse-code-converter':
        return encodeMode === 'encode' ? textToMorse(inputText) : morseToText(inputText);

      case 'binary-text-converter':
        return encodeMode === 'encode' ? textToBinary(inputText) : binaryToText(inputText);

      case 'hex-text-converter':
        return encodeMode === 'encode' ? textToHex(inputText) : hexToText(inputText);

      case 'rot13-cipher':
      case 'caesar-cipher':
        return rot13Cipher(inputText, rotShift);

      default:
        return inputText;
    }
  };

  const output = getOutput();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Configuration Header */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs flex flex-wrap items-center justify-between gap-4">
        {toolId.includes('json') ? (
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#3D5A80]">Indentation:</span>
            {[2, 4, 'minify'].map((ind) => (
              <button
                key={String(ind)}
                type="button"
                onClick={() => setJsonIndent(ind as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
                  jsonIndent === ind
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                    : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
                }`}
              >
                {ind === 'minify' ? 'Minify' : `${ind} Spaces`}
              </button>
            ))}
          </div>
        ) : toolId.includes('rot') || toolId.includes('caesar') ? (
          <div className="flex items-center space-x-3 text-xs">
            <span className="font-bold text-[#3D5A80]">Caesar Shift: ({rotShift})</span>
            <input
              type="range"
              min="1"
              max="25"
              value={rotShift}
              onChange={(e) => setRotShift(parseInt(e.target.value))}
              className="accent-[#1B3A6B]"
            />
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            {(['encode', 'decode'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setEncodeMode(m)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
                  encodeMode === m
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                    : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Converted Output'}</span>
        </button>
      </div>

      {/* Live Output Card */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Code className="w-4 h-4 mr-1.5" /> Output Result
        </h4>
        <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-mono text-xs text-[#0D1B2A] max-h-72 overflow-auto whitespace-pre-wrap select-all">
          {output || <span className="text-[#6B8CAE] italic">Output will appear here...</span>}
        </div>
      </div>
    </div>
  );
};
