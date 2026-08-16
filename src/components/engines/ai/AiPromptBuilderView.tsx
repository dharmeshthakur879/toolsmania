import React, { useState } from 'react';
import { 
  Zap, Image, Copy, Check, Sparkles, RefreshCw, 
  Layers, Sliders, Shield, Terminal, ArrowRight 
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { generateStructuredPrompt, generateImagePrompt } from '../../../utils/aiDeterministicUtils';

export const AiPromptBuilderView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const isImagePrompt = tool.id === 'ai-image-prompt-generator';

  // Text Prompt State
  const [framework, setFramework] = useState<'COSTAR' | 'RTF' | 'CARE' | 'CRISPE' | 'MEGA'>('COSTAR');
  const [role, setRole] = useState('Senior Enterprise Software Architect');
  const [objective, setObjective] = useState('Design a resilient microservices event-driven architecture');
  const [context, setContext] = useState('Handling 50,000 req/sec with Apache Kafka and PostgreSQL');
  const [audience, setAudience] = useState('Principal Engineering Leadership & CTO');
  const [constraints, setConstraints] = useState('Must include idempotency guarantees, zero-data-loss, and disaster recovery SLA');
  const [format, setFormat] = useState('Structured Markdown with ASCII Architecture Diagrams & Schema Definitions');

  // Image Prompt State
  const [subject, setSubject] = useState('Cyberpunk neon street market in Tokyo during rainy twilight');
  const [artStyle, setArtStyle] = useState('Photorealistic 8k Hyperdetailed');
  const [lighting, setLighting] = useState('Volumetric neon reflections, cinematic moody lighting');
  const [camera, setCamera] = useState('35mm f/1.4 lens, depth of field');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [renderEngine, setRenderEngine] = useState<'Midjourney' | 'DALL-E 3' | 'Stable Diffusion'>('Midjourney');

  // Output
  const [generatedOutput, setGeneratedOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const handleBuildPrompt = () => {
    if (isImagePrompt) {
      const res = generateImagePrompt({
        subject,
        artStyle,
        lighting,
        camera,
        aspectRatio,
        renderEngine
      });
      setGeneratedOutput(res);
    } else {
      const res = generateStructuredPrompt({
        framework,
        role,
        objective,
        context,
        audience,
        constraints,
        outputFormat: format
      });
      setGeneratedOutput(res);
    }
  };

  const handleCopy = () => {
    if (!generatedOutput) return;
    navigator.clipboard.writeText(generatedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRefineWithAI = async () => {
    if (!generatedOutput || isRefining) return;
    setIsRefining(true);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Optimize and elevate this prompt for maximum precision, chain-of-thought instructions, and zero ambiguity:\n\n${generatedOutput}`,
          systemInstruction: 'You are an elite Prompt Engineering Specialist. Rewrite and optimize the prompt to achieve world-class AI model outputs.',
          temperature: 0.6
        })
      });
      const data = await res.json();
      if (data.result) {
        setGeneratedOutput(data.result);
      }
    } catch (err) {
      console.error('Refinement error:', err);
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div id="ai-prompt-builder-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-sm font-bold text-gray-900 flex items-center">
          {isImagePrompt ? <Image className="w-4 h-4 mr-1.5 text-blue-600" /> : <Zap className="w-4 h-4 mr-1.5 text-blue-600" />}
          {isImagePrompt ? 'Midjourney, DALL-E & SDXL Image Prompt Generator' : 'Structured Prompt Engineering Builder'}
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          {isImagePrompt
            ? 'Constructs high-fidelity visual prompts with lens, lighting, styling, and parameter flags (--ar, --v 6.0).'
            : 'Constructs structured, production-grade instructions using proven frameworks (COSTAR, RTF, CARE, CRISPE, Mega-Prompt).'}
        </p>
      </div>

      {/* Form Controls */}
      {isImagePrompt ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Image Subject / Core Concept</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Art Style & Aesthetic</label>
            <select
              value={artStyle}
              onChange={(e) => setArtStyle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="Photorealistic 8k Hyperdetailed">Photorealistic 8k Hyperdetailed</option>
              <option value="Cinematic Movie Still (35mm Anamorphic)">Cinematic Movie Still (35mm Anamorphic)</option>
              <option value="3D Octane Render / Unreal Engine 5">3D Octane Render / Unreal Engine 5</option>
              <option value="Cyberpunk Neon Concept Art">Cyberpunk Neon Concept Art</option>
              <option value="Vintage Oil Painting on Canvas">Vintage Oil Painting on Canvas</option>
              <option value="Minimalist Isometric Vector Art">Minimalist Isometric Vector Art</option>
              <option value="Studio Product Photography">Studio Product Photography</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Lighting & Atmosphere</label>
            <input
              type="text"
              value={lighting}
              onChange={(e) => setLighting(e.target.value)}
              placeholder="e.g. Golden hour, soft studio softbox, volumetric god rays"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Camera & Lens Settings</label>
            <input
              type="text"
              value={camera}
              onChange={(e) => setCamera(e.target.value)}
              placeholder="e.g. 50mm f/1.2 lens, macro close-up, wide-angle 16mm"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Aspect Ratio</label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              >
                <option value="16:9">16:9 (Landscape / Cinema)</option>
                <option value="9:16">9:16 (Stories / Reels / Mobile)</option>
                <option value="1:1">1:1 (Square)</option>
                <option value="4:5">4:5 (Instagram Portrait)</option>
                <option value="21:9">21:9 (Ultrawide)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Target AI Model</label>
              <select
                value={renderEngine}
                onChange={(e) => setRenderEngine(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              >
                <option value="Midjourney">Midjourney v6</option>
                <option value="DALL-E 3">DALL-E 3</option>
                <option value="Stable Diffusion">Stable Diffusion XL</option>
              </select>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Prompt Engineering Framework</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'COSTAR', label: 'COSTAR', desc: 'Context, Objective, Style, Tone, Audience, Response' },
                { id: 'RTF', label: 'RTF', desc: 'Role, Task, Format' },
                { id: 'CARE', label: 'CARE', desc: 'Context, Action, Result, Example' },
                { id: 'CRISPE', label: 'CRISPE', desc: 'Capacity, Role, Insight, Statement, Personality, Experiment' },
                { id: 'MEGA', label: 'Mega-Prompt', desc: 'Production-grade enterprise system prompt' }
              ].map(fw => (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setFramework(fw.id as any)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    framework === fw.id
                      ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-xs'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xs font-bold block">{fw.label}</span>
                  <span className="text-[10px] text-gray-500 line-clamp-1">{fw.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Persona / Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Objective / Primary Task</label>
            <input
              type="text"
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Context & Background</label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Target Audience</label>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Negative Constraints & Rules</label>
            <input
              type="text"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Desired Output Format</label>
            <input
              type="text"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>
        </div>
      )}

      {/* Generate Button */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={handleBuildPrompt}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>Generate Structured Prompt</span>
        </button>
      </div>

      {/* Generated Output */}
      {generatedOutput && (
        <div className="space-y-3 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-900 flex items-center">
              <Terminal className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
              Generated Production-Ready Prompt
            </h3>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleRefineWithAI}
                disabled={isRefining}
                className="px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5"
              >
                {isRefining ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>{isRefining ? 'Refining with Gemini...' : 'Refine with Gemini AI'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Prompt'}</span>
              </button>
            </div>
          </div>

          <div className="p-4 bg-gray-900 text-gray-100 rounded-xl font-mono text-xs leading-relaxed whitespace-pre-wrap select-all overflow-x-auto border border-gray-800">
            {generatedOutput}
          </div>
        </div>
      )}
    </div>
  );
};
