import { useState, useRef, useEffect } from 'react'
import {
  MessageCircle, Send, Bot, User, Sparkles,
  HelpCircle, BookOpen, X
} from 'lucide-react'
import {
  searchEducationContent, vertebraeData, spineRegions
} from '../data/spineEducationData'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  suggestions?: string[]
}

// AI response generation based on knowledge base
function generateResponse(query: string): { content: string; suggestions: string[] } {
  const lowerQuery = query.toLowerCase()

  // Quick answers for common questions
  if (lowerQuery.includes('what is') || lowerQuery.includes('define') || lowerQuery.includes('meaning')) {
    // Search for definitions
    const searchResults = searchEducationContent(query.replace(/what is|define|meaning of/gi, '').trim())
    if (searchResults.length > 0) {
      return {
        content: searchResults[0],
        suggestions: ['Tell me more', 'Related conditions', 'Clinical significance']
      }
    }
  }

  // Vertebra-specific questions
  const vertebraMatch = query.match(/\b([CcTtLlSs][1-9]|[CcTtLlSs]1[0-2])\b/)
  if (vertebraMatch) {
    const vertebraId = vertebraMatch[1].toUpperCase()
    const vertebra = vertebraeData.find(v => v.id === vertebraId)
    if (vertebra) {
      return {
        content: `**${vertebra.name} (${vertebra.fullName})**\n\n${vertebra.description}\n\n**Clinical Significance:** ${vertebra.clinicalSignificance}\n\n**Common Pathologies:** ${vertebra.commonPathologies.join(', ')}`,
        suggestions: ['Adjacent vertebrae', 'Related conditions', 'Nerve root function']
      }
    }
  }

  // Region-specific questions
  const regionKeywords = {
    cervical: ['cervical', 'neck', 'c spine', 'c-spine'],
    thoracic: ['thoracic', 't spine', 't-spine', 'mid back', 'upper back'],
    lumbar: ['lumbar', 'l spine', 'l-spine', 'lower back', 'low back'],
    sacral: ['sacral', 'sacrum', 's spine', 'pelvis']
  }

  for (const [regionId, keywords] of Object.entries(regionKeywords)) {
    if (keywords.some(kw => lowerQuery.includes(kw))) {
      const region = spineRegions.find(r => r.id === regionId)
      if (region) {
        return {
          content: `**${region.name} (${region.vertebrae})**\n\n${region.description}\n\n**Function:** ${region.function}\n\n**Mobility:** ${region.mobility}\n\n**Common Conditions:**\n${region.commonConditions.map(c => `- ${c}`).join('\n')}`,
          suggestions: [`${region.name} anatomy`, 'Common injuries', 'Surgical approaches']
        }
      }
    }
  }

  // Disc-related questions
  if (lowerQuery.includes('disc') || lowerQuery.includes('disk') || lowerQuery.includes('herniat')) {
    return {
      content: `**Intervertebral Disc**\n\nThe intervertebral disc is a fibrocartilaginous structure between vertebral bodies consisting of:\n\n- **Nucleus Pulposus:** Gelatinous central core that acts as a hydraulic shock absorber\n- **Annulus Fibrosus:** Concentric collagen layers that contain the nucleus\n\n**Disc Herniation:**\nOccurs when the nucleus pulposus protrudes through a tear in the annulus fibrosus. Most common at L4-L5 and L5-S1 levels.\n\n**Types:**\n- Bulge: >50% circumference involved\n- Protrusion: Broad-based focal herniation\n- Extrusion: Narrow-necked herniation\n- Sequestration: Free fragment`,
      suggestions: ['Herniation symptoms', 'Treatment options', 'Surgical indications']
    }
  }

  // Cobb angle questions
  if (lowerQuery.includes('cobb') || (lowerQuery.includes('scoliosis') && lowerQuery.includes('measur'))) {
    return {
      content: `**Cobb Angle Measurement**\n\nThe Cobb angle is the standard measurement for scoliosis severity:\n\n**How to Measure:**\n1. Identify the most tilted vertebra at the top of the curve (upper end vertebra)\n2. Identify the most tilted vertebra at the bottom (lower end vertebra)\n3. Draw a line along the superior endplate of the upper end vertebra\n4. Draw a line along the inferior endplate of the lower end vertebra\n5. Measure the angle between these lines (or their perpendiculars)\n\n**Interpretation:**\n- <10°: Not considered scoliosis\n- 10-25°: Mild scoliosis, observation\n- 25-40°: Moderate, bracing may be indicated\n- >40°: Severe, surgical consideration`,
      suggestions: ['Scoliosis types', 'Treatment guidelines', 'Monitoring frequency']
    }
  }

  // 2D vs 3D questions
  if (lowerQuery.includes('2d') || lowerQuery.includes('3d') || lowerQuery.includes('view')) {
    return {
      content: `**2D vs 3D Analysis in SpineGuide AI**\n\n**2D View:**\n- Direct analysis of X-ray images\n- Precise measurements (Cobb angle, disc height)\n- Vertebra labeling and identification\n- Detection of alignment abnormalities\n- Familiar radiographic view\n\n**3D View:**\n- Spatial visualization of vertebral anatomy\n- Surgical approach planning\n- Understanding rotational deformities\n- Patient education\n- Interactive exploration\n\n**Best Practice:** Use 2D for measurements and detection, switch to 3D for surgical planning and patient communication.`,
      suggestions: ['How to use 2D view', 'When to use 3D', 'Measurement accuracy']
    }
  }

  // Stenosis questions
  if (lowerQuery.includes('stenosis')) {
    return {
      content: `**Spinal Stenosis**\n\nNarrowing of the spinal canal or foramina causing nerve compression.\n\n**Types:**\n- **Central Stenosis:** Narrowing of main spinal canal\n  - Causes: Neurogenic claudication, myelopathy\n- **Foraminal Stenosis:** Narrowing of neural foramen\n  - Causes: Radiculopathy\n- **Lateral Recess Stenosis:** Narrowing where nerve root travels\n\n**Causes:**\n- Degenerative changes (most common)\n- Disc bulging/herniation\n- Ligamentum flavum hypertrophy\n- Facet joint arthropathy\n- Spondylolisthesis\n\n**Symptoms:**\n- Back/leg pain\n- Neurogenic claudication (improves with sitting/flexion)\n- Weakness, numbness`,
      suggestions: ['Treatment options', 'Surgical indications', 'Conservative management']
    }
  }

  // How to use questions
  if (lowerQuery.includes('how to') || lowerQuery.includes('how do i')) {
    if (lowerQuery.includes('upload') || lowerQuery.includes('image')) {
      return {
        content: `**How to Upload and Analyze Images**\n\n1. **Go to Spine Analysis** page from the sidebar\n2. Click **"Upload Image"** button or drag-and-drop\n3. Select a spine X-ray (JPG or PNG)\n4. Click **"Auto Label"** to detect vertebrae\n5. View results in the right panel\n\n**Tips:**\n- Higher resolution images give better results\n- Lateral views work best for lumbar spine\n- AP views good for scoliosis assessment\n- Use display options to toggle labels/measurements`,
        suggestions: ['Supported formats', 'Best image quality', 'Export results']
      }
    }
    if (lowerQuery.includes('label') || lowerQuery.includes('identify')) {
      return {
        content: `**How to Identify Vertebrae**\n\n**Manual Method:**\n1. Start from a known landmark:\n   - C2 (Axis): Has odontoid process\n   - C7: Longest spinous process (vertebra prominens)\n   - T12: No rib articulation below\n   - L5-S1: Lumbosacral junction\n\n2. Count up or down from the landmark\n\n**Using Auto Label:**\n1. Upload your spine X-ray\n2. Adjust detection parameters if needed\n3. Click "Auto Label"\n4. Review and verify the labels\n\nThe AI uses edge detection and pattern recognition to identify vertebral bodies.`,
        suggestions: ['Counting vertebrae', 'Common mistakes', 'Verify accuracy']
      }
    }
  }

  // Search in knowledge base
  const searchResults = searchEducationContent(query)
  if (searchResults.length > 0) {
    return {
      content: searchResults.join('\n\n---\n\n'),
      suggestions: ['Tell me more', 'Related topics', 'Clinical applications']
    }
  }

  // Default response
  return {
    content: `I understand you're asking about "${query}". Here are some resources that might help:\n\n- Visit the **Learning Center** for comprehensive spine anatomy\n- Check the **Glossary** for medical terminology\n- Review the **FAQ** section for common questions\n\nYou can ask me about:\n- Specific vertebrae (e.g., "What is L4?")\n- Spine regions (e.g., "Tell me about lumbar spine")\n- Medical terms (e.g., "Define spondylolisthesis")\n- How to use the application\n- 2D vs 3D analysis differences`,
    suggestions: ['Spine anatomy', 'How to use this app', 'Common conditions']
  }
}

// Quick prompts for users
const quickPrompts = [
  { label: 'How to use 2D analysis?', icon: HelpCircle },
  { label: 'What is disc herniation?', icon: BookOpen },
  { label: 'Explain Cobb angle', icon: BookOpen },
  { label: 'L4-L5 nerve root', icon: HelpCircle },
  { label: '2D vs 3D difference', icon: HelpCircle }
]

interface AIAssistantProps {
  isOpen?: boolean
  onClose?: () => void
  isFloating?: boolean
}

export default function AIAssistant({ isOpen = true, onClose, isFloating = false }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your SpineGuide AI Assistant. I can help you with:\n\n- **Spine anatomy** - vertebrae, regions, structures\n- **Medical terminology** - definitions and explanations\n- **Using this application** - features and workflows\n- **Clinical questions** - common conditions and measurements\n\nWhat would you like to know?",
      timestamp: new Date(),
      suggestions: ['Spine anatomy basics', 'How to label vertebrae', 'What is scoliosis?']
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500))

    // Generate response
    const response = generateResponse(messageText)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: response.content,
      timestamp: new Date(),
      suggestions: response.suggestions
    }
    setMessages(prev => [...prev, assistantMessage])
    setIsTyping(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const containerClass = isFloating
    ? 'fixed bottom-4 right-4 w-96 h-[600px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col z-50 transition-colors'
    : 'h-full flex flex-col bg-white dark:bg-slate-800 transition-colors'

  if (!isOpen && isFloating) return null

  return (
    <div className={containerClass}>
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-3 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">AI Assistant</h3>
            <p className="text-xs text-cyan-100">Spine knowledge at your fingertips</p>
          </div>
        </div>
        {isFloating && onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                message.type === 'user'
                  ? 'bg-cyan-600 dark:bg-cyan-700 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {message.type === 'user' ? (
                <User className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 transition-colors ${
                message.type === 'user'
                  ? 'bg-cyan-600 dark:bg-cyan-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-600/30'
              }`}
            >
              <div
                className="text-sm whitespace-pre-wrap"
                dangerouslySetInnerHTML={{
                  __html: message.content
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\n/g, '<br>')
                }}
              />
              {message.suggestions && message.type === 'assistant' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.suggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(suggestion)}
                      className="text-xs px-3 py-1 bg-white dark:bg-slate-900 rounded-full text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center transition-colors">
              <Bot className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-700/50 rounded-2xl px-4 py-3 transition-colors">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt.label)}
                className="flex items-center gap-1 text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-full text-slate-600 dark:text-slate-300 transition-colors"
              >
                <prompt.icon className="w-3 h-3" />
                {prompt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about spine anatomy, conditions, or how to use the app..."
            className="flex-1 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm text-slate-800 dark:text-white transition-colors"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-2 bg-cyan-600 dark:bg-cyan-700 hover:bg-cyan-700 dark:hover:bg-cyan-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-full transition-colors shadow-lg active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

// Floating Chat Button Component
export function AIAssistantButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Window */}
      <AIAssistant isOpen={isOpen} onClose={() => setIsOpen(false)} isFloating={true} />
    </>
  )
}
