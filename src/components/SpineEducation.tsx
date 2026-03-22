import { useState } from 'react'
import {
  BookOpen, Search, ChevronRight, ChevronDown,
  Bone, Activity, Camera, Ruler,
  HelpCircle, GraduationCap, Info, Monitor, Box, CheckCircle2, X
} from 'lucide-react'
import {
  spineRegions, vertebraeData, anatomicalStructures,
  medicalTerms, imagingModalities, viewExplanations, faqs,
  type VertebraInfo, type AnatomicalStructure
} from '../data/spineEducationData'

type TabType = 'anatomy' | 'regions' | 'structures' | 'glossary' | 'imaging' | 'views' | 'faq'

export default function SpineEducation() {
  const [activeTab, setActiveTab] = useState<TabType>('anatomy')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedRegion, setExpandedRegion] = useState<string | null>('lumbar')
  const [selectedVertebra, setSelectedVertebra] = useState<VertebraInfo | null>(null)
  const [selectedStructure, setSelectedStructure] = useState<AnatomicalStructure | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const tabs = [
    { id: 'anatomy', label: 'Vertebrae', icon: Bone },
    { id: 'regions', label: 'Spine Regions', icon: Activity },
    { id: 'structures', label: 'Structures', icon: Info },
    { id: 'glossary', label: 'Glossary', icon: BookOpen },
    { id: 'imaging', label: 'Imaging', icon: Camera },
    { id: 'views', label: '2D vs 3D', icon: Ruler },
    { id: 'faq', label: 'FAQ', icon: HelpCircle }
  ]

  const filteredTerms = medicalTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const filteredVertebrae = vertebraeData.filter(v =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'anatomy': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
      case 'pathology': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
      case 'imaging': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
      case 'surgery': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
      case 'measurement': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
    }
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
              <GraduationCap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Spine Learning Center</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Educational resources for spine anatomy, pathology, and imaging
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search anatomy, terms, conditions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-800 dark:text-white transition-colors"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {/* Anatomy Tab - Vertebrae */}
        {activeTab === 'anatomy' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            {/* Vertebrae List */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden transition-colors">
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
                <h3 className="font-semibold text-slate-800 dark:text-white transition-colors">Vertebrae Reference</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select a vertebra for details</p>
              </div>
              <div className="flex-1 overflow-auto custom-scrollbar">
                {spineRegions.map(region => (
                  <div key={region.id} className="border-b border-slate-100 dark:border-slate-700 last:border-0">
                    <button
                      onClick={() => setExpandedRegion(expandedRegion === region.id ? null : region.id)}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: region.color }}
                        />
                        <span className="font-medium text-slate-700 dark:text-slate-200 transition-colors">{region.name}</span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">({region.vertebrae})</span>
                      </div>
                      {expandedRegion === region.id ? (
                        <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      )}
                    </button>
                    {expandedRegion === region.id && (
                      <div className="bg-slate-50 dark:bg-slate-900/40 px-2 pb-2">
                        {filteredVertebrae
                          .filter(v => v.region === region.id)
                          .map(vertebra => (
                            <button
                              key={vertebra.id}
                              onClick={() => setSelectedVertebra(vertebra)}
                              className={`w-full px-3 py-2 text-left rounded-lg text-sm transition-all mb-0.5 ${
                                selectedVertebra?.id === vertebra.id
                                  ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400'
                                  : 'hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              <span className="font-medium">{vertebra.name}</span>
                              <span className="text-slate-400 dark:text-slate-500 ml-2 text-xs">- {vertebra.fullName}</span>
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Vertebra Details */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 transition-colors overflow-auto h-full">
              {selectedVertebra ? (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center gap-6 mb-8">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl transition-transform hover:scale-105"
                      style={{ backgroundColor: spineRegions.find(r => r.id === selectedVertebra.region)?.color }}
                    >
                      {selectedVertebra.name}
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors">{selectedVertebra.fullName}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-slate-500 dark:text-slate-400 capitalize bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {selectedVertebra.region} Spine
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                          Position {selectedVertebra.position}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h4 className="flex items-center gap-2 font-bold text-slate-800 dark:text-white mb-3 transition-colors">
                        <Info className="w-5 h-5 text-cyan-500" />
                        Description
                      </h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 transition-colors">
                        {selectedVertebra.description}
                      </p>
                    </section>

                    <section>
                      <h4 className="flex items-center gap-2 font-bold text-slate-800 dark:text-white mb-3 transition-colors">
                        <Activity className="w-5 h-5 text-purple-500" />
                        Clinical Significance
                      </h4>
                      <div className="bg-cyan-50 dark:bg-cyan-900/10 border border-cyan-100 dark:border-cyan-900/20 rounded-2xl p-6 transition-colors">
                        <p className="text-cyan-700 dark:text-cyan-300 font-medium leading-relaxed">
                          {selectedVertebra.clinicalSignificance}
                        </p>
                      </div>
                    </section>

                    <section>
                      <h4 className="flex items-center gap-2 font-bold text-slate-800 dark:text-white mb-3 transition-colors">
                        <HelpCircle className="w-5 h-5 text-red-500" />
                        Common Pathologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedVertebra.commonPathologies.map((pathology, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-700 dark:text-red-300 rounded-xl font-semibold transition-transform hover:scale-102"
                          >
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            {pathology}
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
                  <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-full mb-6">
                    <Bone className="w-16 h-16 opacity-20" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-600 dark:text-slate-400">Select a Vertebra</h4>
                  <p className="text-slate-400 mt-2">Choose any vertebra from the list to view its information</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Regions Tab */}
        {activeTab === 'regions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {spineRegions.map(region => (
              <div
                key={region.id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-all hover:shadow-md hover:-translate-y-1"
              >
                <div
                  className="h-3 shadow-inner"
                  style={{ backgroundColor: region.color }}
                />
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-black/5"
                      style={{ backgroundColor: region.color }}
                    >
                      {region.count}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-slate-800 dark:text-white transition-colors">{region.name}</h3>
                      <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{region.vertebrae}</p>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed font-medium transition-colors">{region.description}</p>

                  <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex items-start gap-3">
                      <div className="p-1 rounded bg-blue-50 dark:bg-blue-900/30 mt-0.5">
                        <Activity className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Functional Role</h4>
                        <p className="text-sm text-slate-700 dark:text-slate-200 font-semibold">{region.function}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-1 rounded bg-purple-50 dark:bg-purple-900/30 mt-0.5">
                        <Ruler className="w-4 h-4 text-purple-500" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Mobility Range</h4>
                        <p className="text-sm text-slate-700 dark:text-slate-200 font-semibold">{region.mobility}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Common Conditions</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {region.commonConditions.map((condition, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-bold transition-colors"
                          >
                            {condition}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Structures Tab */}
        {activeTab === 'structures' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full animate-in fade-in duration-500">
            {/* Structures List */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden transition-colors">
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
                <h3 className="font-semibold text-slate-800 dark:text-white transition-colors">Anatomical Structures</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Spine components and features</p>
              </div>
              <div className="flex-1 overflow-auto custom-scrollbar">
                {anatomicalStructures.map(structure => (
                  <button
                    key={structure.id}
                    onClick={() => setSelectedStructure(structure)}
                    className={`w-full px-4 py-4 text-left border-b border-slate-100 dark:border-slate-700 last:border-0 transition-all ${
                      selectedStructure?.id === structure.id
                        ? 'bg-cyan-50 dark:bg-cyan-900/20 shadow-inner'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                       <p className={`font-bold transition-colors ${selectedStructure?.id === structure.id ? 'text-cyan-700 dark:text-cyan-400' : 'text-slate-700 dark:text-slate-300'}`}>
                         {structure.name}
                       </p>
                       <ChevronRight className={`w-4 h-4 transition-transform ${selectedStructure?.id === structure.id ? 'translate-x-1 text-cyan-500' : 'text-slate-300'}`} />
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 line-clamp-1 italic">{structure.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Structure Details */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 transition-colors overflow-auto h-full">
              {selectedStructure ? (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-cyan-100 dark:bg-cyan-900/40 rounded-2xl">
                      <Info className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white transition-colors">{selectedStructure.name}</h3>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Professional Description</h4>
                      <p className="text-lg text-slate-600 dark:text-slate-200 leading-relaxed font-medium bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                        {selectedStructure.description}
                      </p>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-6 transition-colors">
                        <div className="flex items-center gap-2 mb-3">
                           <Activity className="w-5 h-5 text-blue-500" />
                           <h4 className="font-bold text-blue-800 dark:text-blue-300">Function</h4>
                        </div>
                        <p className="text-blue-700 dark:text-blue-400 font-medium leading-relaxed">{selectedStructure.function}</p>
                      </div>

                      <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-6 transition-colors">
                        <div className="flex items-center gap-2 mb-3">
                           <HelpCircle className="w-5 h-5 text-amber-500" />
                           <h4 className="font-bold text-amber-800 dark:text-amber-300">Clinical Relevance</h4>
                        </div>
                        <p className="text-amber-700 dark:text-amber-400 font-medium leading-relaxed">{selectedStructure.clinicalRelevance}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
                   <div className="p-8 bg-slate-50 dark:bg-slate-900/50 rounded-full mb-6">
                      <Info className="w-16 h-16 opacity-10" />
                   </div>
                  <h4 className="text-xl font-bold text-slate-600 dark:text-slate-400">Select a structure</h4>
                  <p className="text-slate-400 mt-2">Explore the anatomy by selecting a structure from the reference list</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Glossary Tab */}
        {activeTab === 'glossary' && (
          <div className="animate-in fade-in duration-500">
            {/* Category Filter */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
              {['all', 'anatomy', 'pathology', 'imaging', 'surgery', 'measurement'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all capitalize whitespace-nowrap border-2 ${
                    selectedCategory === cat
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-md shadow-cyan-600/20'
                      : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Terms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
              {filteredTerms.map((term, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col transition-all hover:shadow-md group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-bold text-slate-800 dark:text-white transition-colors group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                      {term.term}
                    </h4>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] uppercase font-extrabold tracking-widest ${getCategoryColor(term.category)}`}>
                      {term.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 font-medium flex-1 transition-colors">{term.definition}</p>
                  {term.relatedTerms.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-50 dark:border-slate-700/50">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mr-1 mt-0.5">Related:</span>
                      {term.relatedTerms.slice(0, 3).map((related, j) => (
                        <span key={j} className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400/80 hover:underline cursor-pointer">
                          {related}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Imaging Tab */}
        {activeTab === 'imaging' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in duration-500">
            {imagingModalities.map(modality => (
              <div
                key={modality.id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 flex flex-col transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-2xl">
                    <Camera className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white transition-colors">{modality.name}</h3>
                    <p className="text-slate-400 font-semibold text-sm">{modality.fullName}</p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-8 font-semibold leading-relaxed transition-colors flex-1 p-5 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-700">
                   {modality.description}
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Best Clinical Indications</h4>
                    <div className="flex flex-wrap gap-2">
                      {modality.bestFor.map((use, i) => (
                        <span key={i} className="px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-xl text-xs font-bold transition-colors border border-green-100/50 dark:border-green-800/30">
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Diagnostic Limitations</h4>
                    <div className="flex flex-wrap gap-2">
                      {modality.limitations.map((lim, i) => (
                        <span key={i} className="px-3 py-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded-xl text-xs font-bold transition-colors border border-amber-100/50 dark:border-amber-800/30">
                          {lim}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-900/20 -mx-8 -mb-8 px-8 py-4 rounded-b-2xl">
                     <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Radiation Profile</span>
                     <span className="text-sm font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700">{modality.radiationExposure}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2D vs 3D Views Tab */}
        {activeTab === 'views' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500 h-full">
            {/* 2D View */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col h-full transition-colors">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white">{viewExplanations['2d'].title}</h3>
                  <p className="text-blue-100/80 font-medium text-sm mt-1">{viewExplanations['2d'].description}</p>
                </div>
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                   <Monitor className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-8 space-y-8 flex-1 overflow-auto custom-scrollbar">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Clinical Utility</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {viewExplanations['2d'].clinicalUse.map((use, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-2xl transition-all hover:bg-blue-100 dark:hover:bg-blue-900/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                        <p className="text-blue-800 dark:text-blue-300 font-bold text-sm leading-relaxed">{use}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 dark:bg-green-900/10 rounded-2xl p-6 border border-green-100 dark:border-green-800/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-5 -mr-4 -mt-4">
                       <CheckCircle2 className="w-full h-full text-green-500" />
                    </div>
                    <h4 className="font-black text-green-800 dark:text-green-300 mb-3 text-sm uppercase">Key Advantages</h4>
                    <ul className="space-y-2.5">
                      {viewExplanations['2d'].advantages.map((adv, i) => (
                        <li key={i} className="text-xs text-green-700 dark:text-green-400 font-bold flex items-center gap-2">
                           <div className="w-1 h-1 rounded-full bg-green-500" />
                           {adv}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 border border-amber-100 dark:border-amber-800/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-5 -mr-4 -mt-4">
                       <X className="w-full h-full text-amber-500" />
                    </div>
                    <h4 className="font-black text-amber-800 dark:text-amber-300 mb-3 text-sm uppercase">Inherent Limitations</h4>
                    <ul className="space-y-2.5">
                      {viewExplanations['2d'].limitations.map((lim, i) => (
                        <li key={i} className="text-xs text-amber-700 dark:text-amber-400 font-bold flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-amber-500" />
                          {lim}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                  <h4 className="font-black text-slate-800 dark:text-white mb-2 text-sm uppercase">Radiologist Recommendation</h4>
                  <p className="text-slate-600 dark:text-slate-300 font-bold italic leading-relaxed text-sm">
                    "{viewExplanations['2d'].whenToUse}"
                  </p>
                </div>
              </div>
            </div>

            {/* 3D View */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col h-full transition-colors">
              <div className="bg-gradient-to-br from-cyan-600 to-teal-700 p-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white">{viewExplanations['3d'].title}</h3>
                  <p className="text-cyan-100/80 font-medium text-sm mt-1">{viewExplanations['3d'].description}</p>
                </div>
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                   <Box className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-8 space-y-8 flex-1 overflow-auto custom-scrollbar">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Surgical Planning Utility</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {viewExplanations['3d'].clinicalUse.map((use, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-cyan-50 dark:bg-cyan-900/10 border border-cyan-100 dark:border-cyan-800/30 rounded-2xl transition-all hover:bg-cyan-100 dark:hover:bg-cyan-900/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                        <p className="text-cyan-800 dark:text-cyan-300 font-bold text-sm leading-relaxed">{use}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 dark:bg-green-900/10 rounded-2xl p-6 border border-green-100 dark:border-green-800/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-5 -mr-4 -mt-4">
                       <CheckCircle2 className="w-full h-full text-green-500" />
                    </div>
                    <h4 className="font-black text-green-800 dark:text-green-300 mb-3 text-sm uppercase">Key Advantages</h4>
                    <ul className="space-y-2.5">
                      {viewExplanations['3d'].advantages.map((adv, i) => (
                        <li key={i} className="text-xs text-green-700 dark:text-green-400 font-bold flex items-center gap-2">
                           <div className="w-1 h-1 rounded-full bg-green-500" />
                           {adv}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 border border-amber-100 dark:border-amber-800/30 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-16 h-16 opacity-5 -mr-4 -mt-4">
                       <X className="w-full h-full text-amber-500" />
                    </div>
                    <h4 className="font-black text-amber-800 dark:text-amber-300 mb-3 text-sm uppercase">Complex Limitations</h4>
                    <ul className="space-y-2.5">
                      {viewExplanations['3d'].limitations.map((lim, i) => (
                        <li key={i} className="text-xs text-amber-700 dark:text-amber-400 font-bold flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-amber-500" />
                          {lim}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-cyan-50 dark:bg-cyan-900/40 p-6 rounded-2xl border-2 border-dashed border-cyan-200 dark:border-cyan-800/50">
                  <h4 className="font-black text-slate-800 dark:text-white mb-2 text-sm uppercase">Clinical Guidance</h4>
                  <p className="text-cyan-700 dark:text-cyan-200 font-bold italic leading-relaxed text-sm">
                    "{viewExplanations['3d'].whenToUse}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-500 pb-12">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-4">Frequently Asked Questions</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Detailed guidance for medical professionals using the platform</p>
            </div>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-all hover:shadow-md hover:border-cyan-200 dark:hover:border-cyan-900/50 group"
              >
                <div className="bg-slate-50 dark:bg-slate-900/60 px-8 py-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-4">
                   <div className="p-2.5 bg-cyan-50 dark:bg-cyan-900/30 rounded-2xl ring-4 ring-cyan-50/50 dark:ring-cyan-900/10">
                      <HelpCircle className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                   </div>
                  <h3 className="font-extrabold text-lg text-slate-800 dark:text-white transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-400">
                    {faq.question}
                  </h3>
                </div>
                <div className="px-8 py-8">
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-bold text-base transition-colors">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
