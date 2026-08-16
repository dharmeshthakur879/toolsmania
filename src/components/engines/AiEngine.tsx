import React from 'react';
import { ToolDefinition } from '../../types/tools';
import { AiChatView } from './ai/AiChatView';
import { AiDetectorView } from './ai/AiDetectorView';
import { AiSentimentView } from './ai/AiSentimentView';
import { AiClassifierView } from './ai/AiClassifierView';
import { AiExtractorView } from './ai/AiExtractorView';
import { AiPromptBuilderView } from './ai/AiPromptBuilderView';
import { AiHumanizerView } from './ai/AiHumanizerView';
import { AiGeneratorView } from './ai/AiGeneratorView';

interface AiEngineProps {
  tool: ToolDefinition;
}

export const AiEngine: React.FC<AiEngineProps> = ({ tool }) => {
  // Specialized Multi-Turn Chat Assistant
  if (tool.id === 'ai-chat-assistant') {
    return <AiChatView tool={tool} />;
  }

  // Specialized Linguistic Stylometry & Perplexity Detector
  if (tool.id === 'ai-detector') {
    return <AiDetectorView tool={tool} />;
  }

  // Specialized Valence Sentiment & Emotion Spectrum Analyzer
  if (tool.id === 'ai-sentiment-analyzer') {
    return <AiSentimentView tool={tool} />;
  }

  // Specialized Taxonomy & Search Intent Classifier
  if (tool.id === 'ai-text-classifier') {
    return <AiClassifierView tool={tool} />;
  }

  // Specialized Entity & Data Extractor
  if (tool.id === 'ai-text-extractor') {
    return <AiExtractorView tool={tool} />;
  }

  // Specialized Prompt Engineering & Image Prompt Generators
  if (tool.id === 'ai-prompt-generator' || tool.id === 'ai-image-prompt-generator') {
    return <AiPromptBuilderView tool={tool} />;
  }

  // Specialized AI Text Humanizer & Cadence Polisher
  if (tool.id === 'ai-text-humanizer') {
    return <AiHumanizerView tool={tool} />;
  }

  // All other specialized AI generation, translation, coding, analysis, and writing tools
  return <AiGeneratorView tool={tool} />;
};
