import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Star,
  Code,
  Layers,
  Clock,
  Target,
  ExternalLink,
  ChevronRight,
  Lightbulb,
  Cpu,
  GitBranch,
  BarChart3,
  Building2,
  MapPin,
  TrendingUp,
  Users,
  Workflow,
  ArrowRightLeft,
  Activity
} from 'lucide-react'
import { CapabilityData, UseCase, VisualElement, ClinicalBenefit } from '../data/capabilityData'

interface CapabilityDetailProps {
  capability: CapabilityData
  onBack: () => void
}

function UseCaseCard({ useCase, index }: { useCase: UseCase; index: number }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold">
            {index + 1}
          </div>
          <h3 className="text-lg font-semibold text-white">{useCase.title}</h3>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1">
            <Users className="w-4 h-4 text-slate-500" />
            Patient Scenario
          </div>
          <p className="text-slate-600 text-sm">{useCase.scenario}</p>
        </div>
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-red-700 mb-1">
            <Target className="w-4 h-4 text-red-500" />
            Challenge
          </div>
          <p className="text-slate-600 text-sm">{useCase.challenge}</p>
        </div>
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-cyan-700 mb-1">
            <Lightbulb className="w-4 h-4 text-cyan-500" />
            Solution Applied
          </div>
          <p className="text-slate-600 text-sm">{useCase.solution}</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Outcome
          </div>
          <p className="text-emerald-800 text-sm font-medium">{useCase.outcome}</p>
        </div>
        {(useCase.hospital || useCase.region) && (
          <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
            {useCase.hospital && (
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Building2 className="w-3 h-3" />
                {useCase.hospital}
              </div>
            )}
            {useCase.region && (
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="w-3 h-3" />
                {useCase.region}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ClinicalBenefitCard({ benefit }: { benefit: ClinicalBenefit }) {
  return (
    <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-xl border border-emerald-200 p-5">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
          <TrendingUp className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-800">{benefit.metric}</h4>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{benefit.improvement}</p>
          {benefit.source && (
            <p className="text-xs text-slate-500 mt-2">Source: {benefit.source}</p>
          )}
        </div>
      </div>
    </div>
  )
}

function VisualElementCard({ visual }: { visual: VisualElement }) {
  const getIcon = () => {
    switch (visual.type) {
      case 'workflow':
        return <Workflow className="w-5 h-5" />
      case 'comparison':
        return <ArrowRightLeft className="w-5 h-5" />
      case 'before-after':
        return <Activity className="w-5 h-5" />
      case 'statistics':
        return <BarChart3 className="w-5 h-5" />
      default:
        return <Layers className="w-5 h-5" />
    }
  }

  const getBgColor = () => {
    switch (visual.type) {
      case 'workflow':
        return 'from-violet-500 to-purple-600'
      case 'comparison':
        return 'from-cyan-500 to-blue-600'
      case 'before-after':
        return 'from-amber-500 to-orange-600'
      case 'statistics':
        return 'from-emerald-500 to-teal-600'
      default:
        return 'from-slate-500 to-slate-600'
    }
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className={`bg-gradient-to-r ${getBgColor()} px-6 py-4`}>
        <div className="flex items-center gap-3 text-white">
          {getIcon()}
          <div>
            <h3 className="font-semibold">{visual.title}</h3>
            <p className="text-sm text-white/80">{visual.description}</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        {visual.steps && (
          <div className="space-y-3">
            {visual.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-violet-700">
                  {index + 1}
                </div>
                <p className="text-sm text-slate-600 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        )}
        {visual.items && (
          <div className="space-y-3">
            {visual.items.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <span className="font-medium text-slate-800">{item.label}</span>
                  <p className="text-sm text-slate-600">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function CapabilityDetail({ capability, onBack }: CapabilityDetailProps) {
  return (
    <div className="min-h-full bg-slate-50 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Features</span>
          </button>
          <div className="text-cyan-400 text-sm font-medium mb-2">{capability.subtitle}</div>
          <h1 className="text-4xl font-bold mb-4">{capability.title}</h1>
          <p className="text-xl text-slate-300 max-w-3xl">{capability.description}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Problem Statement */}
        <section className="mb-12">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-amber-800 mb-2">Problem Statement</h3>
                <p className="text-amber-900">{capability.problemStatement}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Benefits */}
        {capability.clinicalBenefits && capability.clinicalBenefits.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-12 bg-emerald-500 rounded"></div>
              <span className="text-emerald-600 font-medium text-sm uppercase tracking-wider">Evidence</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Clinical Benefits</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {capability.clinicalBenefits.map((benefit, index) => (
                <ClinicalBenefitCard key={index} benefit={benefit} />
              ))}
            </div>
          </section>
        )}

        {/* Real-World Use Cases */}
        {capability.useCases && capability.useCases.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-12 bg-cyan-500 rounded"></div>
              <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Case Studies</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Real-World Use Cases</h2>
            <p className="text-slate-600 mb-6">Clinical scenarios demonstrating practical application</p>
            <div className="grid lg:grid-cols-3 gap-6">
              {capability.useCases.map((useCase, index) => (
                <UseCaseCard key={index} useCase={useCase} index={index} />
              ))}
            </div>
          </section>
        )}

        {/* Visual Elements */}
        {capability.visuals && capability.visuals.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-12 bg-violet-500 rounded"></div>
              <span className="text-violet-600 font-medium text-sm uppercase tracking-wider">Visualization</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Technical Overview</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capability.visuals.map((visual, index) => (
                <VisualElementCard key={index} visual={visual} />
              ))}
            </div>
          </section>
        )}

        {/* Solutions Comparison */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Analysis</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Possible Solutions</h2>

          <div className="grid gap-6">
            {capability.solutions.map((solution, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl border p-6 ${
                  solution.name === capability.recommendedSolution.name
                    ? 'border-cyan-300 ring-2 ring-cyan-100'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-slate-800 text-lg">{solution.name}</h3>
                    {solution.name === capability.recommendedSolution.name && (
                      <span className="px-2 py-1 bg-cyan-100 text-cyan-700 text-xs font-medium rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Recommended
                      </span>
                    )}
                  </div>
                  {solution.link && (
                    <a
                      href={solution.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 hover:text-cyan-700 flex items-center gap-1 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-slate-600 mb-4">{solution.description}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-emerald-700 mb-2 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Pros
                    </h4>
                    <ul className="space-y-1">
                      {solution.pros.map((pro, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-emerald-500 mt-1">+</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-red-700 mb-2 flex items-center gap-1">
                      <XCircle className="w-4 h-4" />
                      Cons
                    </h4>
                    <ul className="space-y-1">
                      {solution.cons.map((con, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-red-500 mt-1">-</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommended Solution Box */}
          <div className="mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5" />
              <h3 className="font-semibold">Recommended Approach</h3>
            </div>
            <p className="text-lg font-medium mb-2">{capability.recommendedSolution.name}</p>
            <p className="text-cyan-100">{capability.recommendedSolution.reason}</p>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Technology</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Recommended Tech Stack</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {capability.techStack.map((category, index) => (
              <div key={index} className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-5 h-5 text-cyan-600" />
                  <h3 className="font-semibold text-slate-800">{category.category}</h3>
                </div>
                <div className="space-y-3">
                  {category.technologies.map((tech, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3 rounded-lg ${
                        tech.recommended ? 'bg-cyan-50' : 'bg-slate-50'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        tech.recommended ? 'bg-cyan-500' : 'bg-slate-300'
                      }`}></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-800">{tech.name}</span>
                          {tech.recommended && (
                            <span className="text-xs text-cyan-600 font-medium">Recommended</span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600">{tech.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Design</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">System Architecture</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Components */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-cyan-600" />
                <h3 className="font-semibold text-slate-800">Key Components</h3>
              </div>
              <div className="space-y-4">
                {capability.architecture.components.map((component, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Cpu className="w-4 h-4 text-slate-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800">{component.name}</h4>
                      <p className="text-sm text-slate-600">{component.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Flow */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitBranch className="w-5 h-5 text-cyan-600" />
                <h3 className="font-semibold text-slate-800">Data Flow</h3>
              </div>
              <div className="space-y-3">
                {capability.architecture.dataFlow.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-cyan-700">
                      {index + 1}
                    </div>
                    <p className="text-sm text-slate-600 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* POC Plan */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Roadmap</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">POC Development Plan</h2>
          <p className="text-slate-600 mb-6">Estimated effort: {capability.estimatedEffort}</p>

          <div className="space-y-6">
            {capability.pocPlan.map((phase, index) => (
              <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                        {index + 1}
                      </div>
                      <h3 className="font-semibold text-slate-800">{phase.phase}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{phase.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Tasks
                    </h4>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <ChevronRight className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {phase.deliverables.map((deliverable, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></div>
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Metrics */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Success Criteria</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Performance Metrics</h2>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="grid md:grid-cols-2 gap-4">
              {capability.keyMetrics.map((metric, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-cyan-600 flex-shrink-0" />
                  <span className="text-slate-700">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* References */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Resources</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">References & Documentation</h2>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="grid md:grid-cols-2 gap-4">
              {capability.references.map((ref, index) => (
                <a
                  key={index}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg hover:bg-cyan-50 hover:border-cyan-200 border border-transparent transition-colors group"
                >
                  <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-cyan-600 flex-shrink-0" />
                  <span className="text-slate-700 group-hover:text-cyan-700">{ref.title}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Back Button */}
        <div className="text-center pt-8">
          <button
            onClick={onBack}
            className="px-8 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Features
          </button>
        </div>
      </div>
    </div>
  )
}
