/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, Suspense, memo } from 'react';
import {
  Search, FileText, Image as ImageIcon, FileSpreadsheet, Video, AlignLeft,
  Search as SeoIcon, TrendingUp, Share2, Sparkles, Star, Clock, Check,
  ChevronRight, ArrowRight, ShieldCheck, Zap, Heart, RefreshCw, X,
  SlidersHorizontal, ChevronDown, CheckCircle, ExternalLink, HelpCircle,
  FolderOpen, Award, Layers, Hash, CheckCircle2, Shield, Info, ArrowUpRight, Wrench,
  Grid
} from 'lucide-react';
import { ALL_TOOLS, getToolBySlug, searchTools, getPopularTools } from './data/tools';
import { CATEGORIES_LIST, CATEGORIES } from './data/categories';
import { ToolDefinition, CategoryId } from './types/tools';
import { 
  getStoredFavorites, saveFavorite, isToolFavorite, 
  getRecentTools, addRecentTool, clearRecentHistory
} from './utils/storage';
import { AnimatedLogo } from './components/brand/AnimatedLogo';

// Lazy load heavy interactive engines on demand for fast initial boot and zero lag
const PdfEngine = React.lazy(() => import('./components/engines/PdfEngine').then(m => ({ default: m.PdfEngine })));
const ImageEngine = React.lazy(() => import('./components/engines/ImageEngine').then(m => ({ default: m.ImageEngine })));
const DocumentEngine = React.lazy(() => import('./components/engines/DocumentEngine').then(m => ({ default: m.DocumentEngine })));
const TextEngine = React.lazy(() => import('./components/engines/TextEngine').then(m => ({ default: m.TextEngine })));
const SeoEngine = React.lazy(() => import('./components/engines/SeoEngine').then(m => ({ default: m.SeoEngine })));
const SocialEngine = React.lazy(() => import('./components/engines/SocialEngine').then(m => ({ default: m.SocialEngine })));
const AiEngine = React.lazy(() => import('./components/engines/AiEngine').then(m => ({ default: m.AiEngine })));
const VideoEngine = React.lazy(() => import('./components/engines/VideoEngine').then(m => ({ default: m.VideoEngine })));

// Lightweight Engine Skeleton
const EngineSkeleton = () => (
  <div className="w-full bg-white rounded-2xl border border-[#CDE1F2] p-8 shadow-xs space-y-4 animate-pulse">
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 rounded-xl bg-[#E8F1FA]" />
      <div className="space-y-2 flex-1">
        <div className="h-5 bg-[#E8F1FA] rounded-md w-1/3" />
        <div className="h-3 bg-[#E8F1FA]/60 rounded-md w-1/2" />
      </div>
    </div>
    <div className="h-44 bg-[#FAF7F2] rounded-xl border border-dashed border-[#CDE1F2] flex flex-col items-center justify-center space-y-2">
      <RefreshCw className="w-5 h-5 text-[#1B3A6B] animate-spin" />
      <span className="text-xs font-semibold text-[#3D5A80]">Initializing tool runtime...</span>
    </div>
  </div>
);

// Memoized Tool Card for buttery-smooth 60fps rendering
const ToolCardItem = memo(({ 
  tool, 
  isFav, 
  onOpen, 
  onToggleFav, 
  renderCategoryIcon 
}: { 
  tool: ToolDefinition; 
  isFav: boolean; 
  onOpen: (t: ToolDefinition) => void; 
  onToggleFav: (e: React.MouseEvent, slug: string) => void;
  renderCategoryIcon: (cat: CategoryId, cls?: string) => React.ReactNode;
}) => {
  return (
    <div
      onClick={() => onOpen(tool)}
      className="group p-5 bg-white rounded-2xl border border-[#CDE1F2] hover:border-[#6B8CAE] shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2]/60 group-hover:bg-[#1B3A6B] group-hover:text-white transition-colors">
            {renderCategoryIcon(tool.category, 'w-4 h-4')}
          </div>
          <button
            type="button"
            onClick={(e) => onToggleFav(e, tool.slug)}
            className="text-[#A8C5E0] hover:text-amber-500 p-1 transition-colors"
          >
            <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
        </div>
        <h3 className="text-sm font-bold text-[#0D1B2A] group-hover:text-[#1B3A6B] transition-colors">
          {tool.name}
        </h3>
        <p className="text-xs text-[#3D5A80] mt-1 line-clamp-2 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E8F1FA] flex items-center justify-between text-[11px] text-[#6B8CAE] font-medium">
        <span>{tool.categoryName}</span>
        <span className="text-[#1B3A6B] font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
          Open <ArrowRight className="w-3 h-3 ml-0.5" />
        </span>
      </div>
    </div>
  );
});

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTool, setActiveTool] = useState<ToolDefinition | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'popular' | 'new'>('all');

  const [visibleCount, setVisibleCount] = useState(36);

  // Dropdown states
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  // Load storage state on mount
  useEffect(() => {
    setFavorites(getStoredFavorites());
    setRecentSlugs(getRecentTools());

    // Check URL parameters for direct tool links
    const params = new URLSearchParams(window.location.search);
    const toolParam = params.get('tool');
    if (toolParam) {
      const found = getToolBySlug(toolParam);
      if (found) {
        openTool(found);
      }
    }
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#header-categories-menu')) {
        setShowCategoryDropdown(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  // Reset visibleCount on filter or category change
  useEffect(() => {
    setVisibleCount(36);
  }, [selectedCategory, searchQuery, activeTab, showFavoritesOnly]);

  // Centralized Category Selector that works from anywhere (Header, Category Bar, Breadcrumbs, Footer)
  const selectCategory = (categoryId: CategoryId | 'all') => {
    setSelectedCategory(categoryId);
    setShowFavoritesOnly(false);
    setActiveTool(null);
    setVisibleCount(36);
    setShowCategoryDropdown(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTool = (tool: ToolDefinition) => {
    setActiveTool(tool);
    addRecentTool(tool.slug);
    setRecentSlugs(getRecentTools());
    setShowCategoryDropdown(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeTool = () => {
    setActiveTool(null);
  };

  const toggleFav = (e: React.MouseEvent, toolSlug: string) => {
    e.stopPropagation();
    const updated = saveFavorite(toolSlug);
    setFavorites(updated);
  };

  const handleClearHistory = () => {
    clearRecentHistory();
    setRecentSlugs([]);
  };

  // Filtered tools computed list
  const displayedTools = useMemo(() => {
    let result = searchTools(searchQuery, selectedCategory);
    if (showFavoritesOnly) {
      result = result.filter((t) => favorites.includes(t.slug));
    }
    if (activeTab === 'popular') {
      result = result.filter((t) => t.isPopular);
    } else if (activeTab === 'new') {
      result = result.filter((t) => t.isNew);
    }
    return result;
  }, [searchQuery, selectedCategory, showFavoritesOnly, favorites, activeTab]);

  // Category Icon helper
  const renderCategoryIcon = (catId: CategoryId, className = 'w-4 h-4') => {
    switch (catId) {
      case 'pdf-tools': return <FileText className={className} />;
      case 'image-tools': return <ImageIcon className={className} />;
      case 'document-tools': return <FileSpreadsheet className={className} />;
      case 'video-tools': return <Video className={className} />;
      case 'text-tools': return <AlignLeft className={className} />;
      case 'seo-tools': return <SeoIcon className={className} />;
      case 'social-media-tools': return <Share2 className={className} />;
      case 'ai-tools': return <Sparkles className={className} />;
      default: return <SlidersHorizontal className={className} />;
    }
  };

  // Render appropriate engine for active tool with on-demand chunk loading
  const renderEngine = (tool: ToolDefinition) => {
    let EngineComponent: React.ReactNode = null;
    switch (tool.category) {
      case 'pdf-tools':
        EngineComponent = <PdfEngine tool={tool} />;
        break;
      case 'image-tools':
        EngineComponent = <ImageEngine tool={tool} />;
        break;
      case 'document-tools':
        EngineComponent = <DocumentEngine tool={tool} />;
        break;
      case 'text-tools':
        EngineComponent = <TextEngine tool={tool} />;
        break;
      case 'seo-tools':
        EngineComponent = <SeoEngine tool={tool} />;
        break;
      case 'social-media-tools':
        EngineComponent = <SocialEngine tool={tool} />;
        break;
      case 'ai-tools':
        EngineComponent = <AiEngine tool={tool} />;
        break;
      case 'video-tools':
        EngineComponent = <VideoEngine tool={tool} />;
        break;
      default:
        EngineComponent = <TextEngine tool={tool} />;
        break;
    }

    return (
      <Suspense fallback={<EngineSkeleton />}>
        {EngineComponent}
      </Suspense>
    );
  };

  // Popular right now tools list
  const popularTools = useMemo(() => getPopularTools(6), []);

  return (
    <div id="toolsmania-app" className="min-h-screen bg-[#FAF7F2] text-[#0D1B2A] font-sans antialiased flex flex-col selection:bg-[#1B3A6B] selection:text-white">
      {/* 1. TOP NAVBAR */}
      <header id="main-header" className="h-16 bg-white/95 backdrop-blur-md border-b border-[#E8F1FA] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        {/* Left Side: Brand Logo & Categories Menu */}
        <div className="flex items-center space-x-2.5 sm:space-x-4">
          <AnimatedLogo
            onClick={() => selectCategory('all')}
          />

          {/* Header Categories Menu Dropdown */}
          <div id="header-categories-menu" className="relative">
            <button
              id="header-categories-btn"
              type="button"
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                showCategoryDropdown 
                  ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs' 
                  : 'bg-[#E8F1FA] text-[#1B3A6B] border-[#CDE1F2] hover:bg-[#CDE1F2]/80'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {selectedCategory === 'all' ? 'All Categories' : CATEGORIES[selectedCategory]?.name || 'Categories'}
              </span>
              <span className="sm:hidden">Categories</span>
              <ChevronDown className={`w-3 h-3 text-current transition-transform duration-200 ${showCategoryDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {showCategoryDropdown && (
              <div 
                id="header-categories-dropdown" 
                className="absolute left-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl border border-[#CDE1F2] shadow-xl p-2.5 z-50 animate-in fade-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto"
              >
                <div className="px-3 py-2 border-b border-[#E8F1FA] mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-serif-display font-bold uppercase tracking-wider text-[#6B8CAE]">Tool Categories</span>
                  <span className="text-[10px] text-[#1B3A6B] font-bold bg-[#E8F1FA] px-2 py-0.5 rounded-full border border-[#CDE1F2]">{ALL_TOOLS.length} Utilities</span>
                </div>

                <button
                  type="button"
                  onClick={() => selectCategory('all')}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                    selectedCategory === 'all' && !showFavoritesOnly
                      ? 'bg-[#1B3A6B] text-white font-bold'
                      : 'text-[#0D1B2A] hover:bg-[#E8F1FA]'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${selectedCategory === 'all' && !showFavoritesOnly ? 'bg-white/20 text-white' : 'bg-[#E8F1FA] text-[#1B3A6B]'}`}>
                      <Grid className="w-3.5 h-3.5" />
                    </div>
                    <span>All Tools</span>
                  </div>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${selectedCategory === 'all' && !showFavoritesOnly ? 'bg-white/20 text-white' : 'bg-[#FAF7F2] text-[#6B8CAE]'}`}>
                    {ALL_TOOLS.length}
                  </span>
                </button>

                <div className="space-y-1 mt-1">
                  {CATEGORIES_LIST.map((cat) => {
                    const isActive = selectedCategory === cat.id && !showFavoritesOnly;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => selectCategory(cat.id)}
                        className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                          isActive ? 'bg-[#1B3A6B] text-white font-bold' : 'text-[#0D1B2A] hover:bg-[#E8F1FA]'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20 text-white' : 'bg-[#E8F1FA] text-[#1B3A6B]'}`}>
                            {renderCategoryIcon(cat.id, 'w-3.5 h-3.5')}
                          </div>
                          <span>{cat.name}</span>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-[#FAF7F2] text-[#6B8CAE]'}`}>
                          {cat.toolCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
          <Search className="w-4 h-4 text-[#6B8CAE] absolute left-3.5 pointer-events-none" />
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools (e.g. compress PDF, word counter, sitemap)..."
            className="w-full pl-9 pr-8 py-2 bg-[#E8F1FA]/60 hover:bg-[#E8F1FA] focus:bg-white border border-[#CDE1F2]/60 focus:border-[#3D5A80] rounded-full text-xs font-medium text-[#0D1B2A] placeholder-[#6B8CAE] focus:outline-none focus:ring-2 focus:ring-[#A8C5E0]/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-[#6B8CAE] hover:text-[#0D1B2A]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Navigation Actions */}
        <div className="flex items-center space-x-2">
          <button
            id="favorites-toggle-btn"
            type="button"
            onClick={() => {
              setShowFavoritesOnly(!showFavoritesOnly);
              setActiveTool(null);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-colors border ${
              showFavoritesOnly 
                ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' 
                : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE] hover:text-[#1B3A6B]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-amber-300 text-amber-300' : 'text-[#6B8CAE]'}`} />
            <span>Favorites ({favorites.length})</span>
          </button>
        </div>
      </header>

      {/* 2. CATEGORY PILL FILTER BAR */}
      <nav id="category-filter-nav" className="bg-white border-b border-[#E8F1FA] px-4 sm:px-8 py-2.5 overflow-x-auto flex items-center space-x-2 scrollbar-none sticky top-16 z-30 shadow-2xs">
        <button
          type="button"
          onClick={() => selectCategory('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
            selectedCategory === 'all' && !showFavoritesOnly
              ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
              : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE] hover:text-[#1B3A6B]'
          }`}
        >
          All Tools ({ALL_TOOLS.length})
        </button>

        {CATEGORIES_LIST.map((cat) => {
          const isActive = selectedCategory === cat.id && !showFavoritesOnly;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center space-x-1.5 transition-all border cursor-pointer ${
                isActive
                  ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                  : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE] hover:text-[#1B3A6B]'
              }`}
            >
              {renderCategoryIcon(cat.id, 'w-3.5 h-3.5')}
              <span>{cat.name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isActive ? 'bg-[#0D1B2A] text-white' : 'bg-[#E8F1FA] text-[#3D5A80]'}`}>
                {cat.toolCount}
              </span>
            </button>
          );
        })}
      </nav>

      {/* 3. MAIN CONTENT LAYOUT */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
        {/* LEFT / CENTER COLUMN */}
        <main className="flex-1 min-w-0">
          {/* A. ACTIVE TOOL ENGINE VIEW */}
          {activeTool ? (
            <div id="active-tool-container" className="space-y-6">
              {/* Tool Breadcrumbs & Header Bar */}
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#CDE1F2] shadow-xs">
                <div className="flex items-center space-x-2 text-xs font-medium text-[#6B8CAE]">
                  <button onClick={() => selectCategory('all')} className="hover:text-[#1B3A6B] flex items-center transition-colors cursor-pointer">
                    Home
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#A8C5E0]" />
                  <button onClick={() => selectCategory(activeTool.category)} className="hover:text-[#1B3A6B] text-[#3D5A80] font-medium transition-colors cursor-pointer">
                    {activeTool.categoryName}
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#A8C5E0]" />
                  <span className="font-semibold text-[#0D1B2A]">{activeTool.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={(e) => toggleFav(e, activeTool.slug)}
                    className="p-1.5 text-[#6B8CAE] hover:text-amber-500 rounded-lg hover:bg-[#E8F1FA]"
                  >
                    <Star className={`w-4 h-4 ${isToolFavorite(activeTool.slug) ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={closeTool}
                    className="px-3.5 py-1.5 bg-[#E8F1FA] hover:bg-[#CDE1F2] border border-[#CDE1F2] rounded-full text-xs font-semibold text-[#1B3A6B] transition-colors"
                  >
                    Back to All Tools
                  </button>
                </div>
              </div>

              {/* Tool Title & High-Contrast Description */}
              <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2]">
                    {renderCategoryIcon(activeTool.category, 'w-4 h-4')}
                  </div>
                  <div>
                    <h1 className="text-xl font-serif-display font-bold text-[#0D1B2A]">{activeTool.name}</h1>
                    <span className="text-[11px] font-semibold text-[#3D5A80] flex items-center">
                      <Layers className="w-3.5 h-3.5 mr-1 text-[#1B3A6B]" />
                      Category: {activeTool.categoryName}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#3D5A80] leading-relaxed pt-1">
                  {activeTool.description}
                </p>
              </div>

              {/* The Dedicated Interactive Engine */}
              {renderEngine(activeTool)}

              {/* How to Use & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#CDE1F2] shadow-xs">
                  <h3 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#3D5A80] mb-3 flex items-center">
                    <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> How to Use {activeTool.name}
                  </h3>
                  <ol className="space-y-2 text-xs text-[#0D1B2A] list-decimal list-inside">
                    {activeTool.howToUse.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#CDE1F2] shadow-xs">
                  <h3 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#3D5A80] mb-3 flex items-center">
                    <Zap className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Key Features
                  </h3>
                  <ul className="space-y-2 text-xs text-[#0D1B2A]">
                    {activeTool.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Frequently Asked Questions */}
              {activeTool.faq && activeTool.faq.length > 0 && (
                <div className="bg-white p-5 rounded-2xl border border-[#CDE1F2] shadow-xs">
                  <h3 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#3D5A80] mb-3 flex items-center">
                    <HelpCircle className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Frequently Asked Questions
                  </h3>
                  <div className="space-y-3">
                    {activeTool.faq.map((item, idx) => (
                      <div key={idx} className="p-3 bg-[#E8F1FA]/50 rounded-xl border border-[#CDE1F2]/60">
                        <h4 className="text-xs font-bold text-[#0D1B2A]">{item.question}</h4>
                        <p className="text-xs text-[#3D5A80] mt-1">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* B. DIRECTORY / DISCOVERY VIEW */
            <div className="space-y-6">
              {/* Header Banner */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#CDE1F2] shadow-xs space-y-2 relative overflow-hidden">
                <div className="relative z-10 space-y-1">
                  <h1 className="text-2xl sm:text-3xl font-serif-display font-extrabold text-[#0D1B2A] tracking-tight">
                    Tools & Utilities
                  </h1>
                  <p className="text-xs sm:text-sm text-[#3D5A80] max-w-2xl leading-relaxed">
                    Utilities for PDF editing, image conversion, document formatting, video tools, text transformation, SEO auditing, social media, and AI writing.
                  </p>
                </div>
              </div>

              {/* Quick Filter Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">
                    {showFavoritesOnly ? 'Favorites' : selectedCategory === 'all' ? 'All Tools' : CATEGORIES[selectedCategory]?.name}
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] font-bold rounded-full border border-[#CDE1F2]">
                    {displayedTools.length}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('all')}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                      activeTab === 'all' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('popular')}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                      activeTab === 'popular' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    Popular
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('new')}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                      activeTab === 'new' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    New
                  </button>
                </div>
              </div>

              {/* Tool Cards Grid */}
              {displayedTools.length > 0 ? (
                <div>
                  <div id="tools-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {displayedTools.slice(0, visibleCount).map((tool) => (
                      <ToolCardItem
                        key={tool.id}
                        tool={tool}
                        isFav={favorites.includes(tool.slug)}
                        onOpen={openTool}
                        onToggleFav={toggleFav}
                        renderCategoryIcon={renderCategoryIcon}
                      />
                    ))}
                  </div>

                  {/* Progressive Load More button when exceeding visibleCount */}
                  {displayedTools.length > visibleCount && (
                    <div className="mt-8 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 36)}
                        className="px-6 py-3 bg-[#1B3A6B] hover:bg-[#0D1B2A] text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center space-x-2 active:scale-98"
                      >
                        <Grid className="w-4 h-4" />
                        <span>Show More Tools ({displayedTools.length - visibleCount} remaining)</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white p-12 text-center rounded-3xl border border-[#CDE1F2]">
                  <p className="text-[#3D5A80] text-sm">No tools matching "{searchQuery}" in this category.</p>
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setShowFavoritesOnly(false); setVisibleCount(36); }}
                    className="mt-3 px-4 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-semibold hover:bg-[#0D1B2A] transition-colors"
                  >
                    Clear Filter
                  </button>
                </div>
              )}
            </div>
          )}
        </main>

        {/* RIGHT ASIDE */}
        <aside id="main-sidebar" className="w-full lg:w-80 space-y-6">
          {/* Overview Card */}
          <div className="bg-gradient-to-b from-[#E8F1FA] to-white p-5 rounded-3xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#1B3A6B] text-white flex items-center justify-center shadow-xs">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0D1B2A]">ToolsMania</h4>
                <span className="text-[10px] text-[#6B8CAE]">Web Toolbox</span>
              </div>
            </div>
            <p className="text-xs text-[#3D5A80] leading-relaxed">
              Utilities for PDF processing, image editing, documents, video, SEO audits, text formatting, and AI workflows.
            </p>
          </div>

          {/* Popular Right Now List */}
          <div className="bg-white p-5 rounded-3xl border border-[#CDE1F2] shadow-xs">
            <h3 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#3D5A80] mb-4 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Popular Right Now
            </h3>
            <div className="space-y-2">
              {popularTools.map((tool, idx) => (
                <div
                  key={tool.id}
                  onClick={() => openTool(tool)}
                  className="group flex items-center space-x-3 p-2 rounded-xl hover:bg-[#E8F1FA] cursor-pointer transition-colors"
                >
                  <div className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold ${
                    idx === 0 ? 'bg-[#0D1B2A] text-white' :
                    idx === 1 ? 'bg-[#1B3A6B] text-white' :
                    idx === 2 ? 'bg-[#3D5A80] text-white' :
                    idx === 3 ? 'bg-[#6B8CAE] text-white' : 'bg-[#E8F1FA] text-[#1B3A6B]'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#0D1B2A] truncate group-hover:text-[#1B3A6B]">
                      {tool.name}
                    </h4>
                    <span className="text-[10px] text-[#6B8CAE]">{tool.categoryName}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A8C5E0] group-hover:text-[#1B3A6B] group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>
          </div>

          {/* Recently Used Tools */}
          {recentSlugs.length > 0 && (
            <div className="bg-white p-5 rounded-3xl border border-[#CDE1F2] shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#3D5A80] flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Recently Used
                </h3>
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="text-[10px] text-[#6B8CAE] hover:text-[#0D1B2A] font-medium"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recentSlugs.map((slug) => {
                  const t = getToolBySlug(slug);
                  if (!t) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => openTool(t)}
                      className="px-3 py-1 bg-[#E8F1FA] hover:bg-[#CDE1F2] hover:text-[#0D1B2A] text-[#1B3A6B] rounded-full text-xs font-medium border border-[#CDE1F2] transition-colors"
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* 4. COMPREHENSIVE FOOTER */}
      <footer id="main-footer" className="bg-white border-t border-[#E8F1FA] mt-16 pt-12 pb-8 px-6 sm:px-8 text-xs text-[#3D5A80]">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Multi-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Col 1: Brand */}
            <div className="lg:col-span-1 space-y-3">
              <AnimatedLogo
                size="sm"
                onClick={() => {
                  setActiveTool(null);
                  setSelectedCategory('all');
                  setSearchQuery('');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
              <p className="text-xs text-[#3D5A80] leading-relaxed">
                The all-in-one suite of {ALL_TOOLS.length}+ professional browser utilities. Fast, responsive, and accessible directly in your browser.
              </p>
              <div className="pt-1">
                <span className="inline-flex items-center px-2.5 py-1 bg-[#E8F1FA] border border-[#CDE1F2] text-[#1B3A6B] rounded-full text-[11px] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-[#1B3A6B]" />
                  {CATEGORIES_LIST.length} Tool Categories
                </span>
              </div>
            </div>

            {/* Col 2: PDF & Image Tools */}
            <div className="space-y-3">
              <h4 className="font-serif-display font-bold text-[#0D1B2A] text-xs uppercase tracking-wider">PDF & Image Tools</h4>
              <ul className="space-y-2 text-xs text-[#3D5A80]">
                {[
                  { name: 'Compress PDF', slug: 'compress-pdf' },
                  { name: 'Merge PDF', slug: 'merge-pdf' },
                  { name: 'Split PDF', slug: 'split-pdf' },
                  { name: 'Image Compressor', slug: 'image-compressor' },
                  { name: 'Convert Image', slug: 'image-converter' },
                  { name: 'Meme Generator', slug: 'meme-generator' },
                  { name: 'Color Picker', slug: 'image-color-picker' },
                ].map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        const t = getToolBySlug(item.slug);
                        if (t) openTool(t);
                      }}
                      className="hover:text-[#1B3A6B] transition-colors text-left"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Document & SEO Tools */}
            <div className="space-y-3">
              <h4 className="font-serif-display font-bold text-[#0D1B2A] text-xs uppercase tracking-wider">Document & SEO</h4>
              <ul className="space-y-2 text-xs text-[#3D5A80]">
                {[
                  { name: 'CSV to JSON', slug: 'csv-to-json' },
                  { name: 'JSON to CSV', slug: 'json-to-csv' },
                  { name: 'Word to PDF', slug: 'word-to-pdf' },
                  { name: 'SEO Audit Tool', slug: 'seo-audit-tool' },
                  { name: 'Keyword Research Tool', slug: 'keyword-research-tool' },
                  { name: 'Meta Tag Generator', slug: 'meta-tag-generator' },
                  { name: 'Schema Markup Checker', slug: 'schema-markup-checker' },
                ].map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        const t = getToolBySlug(item.slug);
                        if (t) openTool(t);
                      }}
                      className="hover:text-[#1B3A6B] transition-colors text-left"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Text, Social & AI */}
            <div className="space-y-3">
              <h4 className="font-serif-display font-bold text-[#0D1B2A] text-xs uppercase tracking-wider">Text & AI Tools</h4>
              <ul className="space-y-2 text-xs text-[#3D5A80]">
                {[
                  { name: 'Word Counter', slug: 'word-counter' },
                  { name: 'Case Converter', slug: 'case-converter' },
                  { name: 'Text Diff Checker', slug: 'text-diff' },
                  { name: 'AI Text Summarizer', slug: 'ai-text-summarizer' },
                  { name: 'AI Paraphraser', slug: 'ai-paraphraser' },
                  { name: 'Instagram Hashtags', slug: 'instagram-hashtag-generator' },
                  { name: 'Video to Audio', slug: 'video-to-audio' },
                ].map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        const t = getToolBySlug(item.slug);
                        if (t) openTool(t);
                      }}
                      className="hover:text-[#1B3A6B] transition-colors text-left"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 5: Platform Details */}
            <div className="space-y-3">
              <h4 className="font-serif-display font-bold text-[#0D1B2A] text-xs uppercase tracking-wider">Platform Details</h4>
              <div className="space-y-2 text-xs text-[#3D5A80]">
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                  <span>Client-side processing</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                  <span>Local file execution</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                  <span>SEO and schema generation</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                  <span>AI text and writing models</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#E8F1FA] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-[#0D1B2A]">© 2026 ToolsMania</span>
              <span className="text-[#A8C5E0]">•</span>
              <span className="text-xs text-[#6B8CAE]">Web Utilities</span>
            </div>
            <div className="flex items-center space-x-6 text-xs text-[#3D5A80]">
              <span>Privacy & Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
