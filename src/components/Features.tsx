import {
  Cpu,
  Eye,
  Target,
  Layers,
  Shield,
  Zap,
  Globe,
  TrendingUp,
  Monitor,
  Brain,
  Activity,
  Radio,
  Crosshair,
  Box,
  BarChart3,
  Building2,
  IndianRupee,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronRight
} from 'lucide-react'

interface FeaturesProps {
  onCapabilityClick?: (capabilityId: string) => void
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  highlight?: boolean
  capabilityId?: string
  onClick?: (id: string) => void
}

function FeatureCard({ icon, title, description, highlight, capabilityId, onClick }: FeatureCardProps) {
  const isClickable = capabilityId && onClick

  return (
    <div
      onClick={() => isClickable && onClick(capabilityId)}
      className={`p-6 rounded-xl border transition-all hover:shadow-lg ${
        highlight
          ? 'bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200'
          : 'bg-white border-slate-200 hover:border-cyan-300'
      } ${isClickable ? 'cursor-pointer group' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
          highlight ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-cyan-600'
        }`}>
          {icon}
        </div>
        {isClickable && (
          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-1 transition-all" />
        )}
      </div>
      <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      {isClickable && (
        <div className="mt-4 text-sm text-cyan-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          View Solutions & Tech Stack
          <ArrowRight className="w-4 h-4" />
        </div>
      )}
    </div>
  )
}

interface ComparisonRow {
  platform: string
  ctMri: boolean
  navigation: boolean
  robotics: boolean | 'optional'
  arMr: boolean
  price: string
}

const comparisonData: ComparisonRow[] = [
  { platform: 'Medtronic Mazor X Stealth', ctMri: true, navigation: true, robotics: true, arMr: false, price: '$1.0-1.5M' },
  { platform: 'Globus ExcelsiusGPS', ctMri: true, navigation: true, robotics: true, arMr: false, price: '$1.0-1.5M+' },
  { platform: 'Brainlab + Cirq', ctMri: true, navigation: true, robotics: 'optional', arMr: true, price: '$0.2-0.5M' },
  { platform: 'Stryker SpineMap', ctMri: true, navigation: true, robotics: false, arMr: false, price: '$0.2-0.35M' },
  { platform: 'Zimmer ROSA ONE Spine', ctMri: true, navigation: true, robotics: true, arMr: false, price: '$0.7-0.8M' },
]

const marketData = [
  { region: 'USA / North America', share: '45-50%', color: 'bg-blue-500' },
  { region: 'Europe', share: '27-30%', color: 'bg-cyan-500' },
  { region: 'APAC (incl. India)', share: '16-20%', color: 'bg-emerald-500' },
  { region: 'Rest of World', share: '5-8%', color: 'bg-amber-500' },
]

// Core capabilities with their IDs for navigation
const coreCapabilities = [
  {
    id: 'ct-mri-fusion',
    icon: <Layers className="w-6 h-6" />,
    title: 'CT & MRI Image Fusion',
    description: 'Seamlessly integrate CT and MRI datasets for comprehensive anatomical visualization and surgical planning.',
    highlight: true
  },
  {
    id: '3d-reconstruction',
    icon: <Box className="w-6 h-6" />,
    title: '3D Spinal Anatomy Reconstruction',
    description: 'Generate detailed 3D models with axial, sagittal, and coronal views for precise surgical planning.',
    highlight: false
  },
  {
    id: 'pedicle-screw-planning',
    icon: <Target className="w-6 h-6" />,
    title: 'Pedicle Screw Planning',
    description: 'AI-assisted planning for optimal screw size, angle, and trajectory with breach risk assessment.',
    highlight: true
  },
  {
    id: 'spinal-alignment',
    icon: <Activity className="w-6 h-6" />,
    title: 'Spinal Alignment Correction',
    description: 'Sagittal and coronal balance correction planning for deformity correction surgeries.',
    highlight: false
  },
  {
    id: 'realtime-navigation',
    icon: <Crosshair className="w-6 h-6" />,
    title: 'Real-time Intraoperative Navigation',
    description: 'Live instrument tracking and guidance during surgery with sub-millimeter accuracy.',
    highlight: true
  },
  {
    id: 'optical-em-tracking',
    icon: <Radio className="w-6 h-6" />,
    title: 'Optical/EM Instrument Tracking',
    description: 'Advanced optical and electromagnetic tracking systems for precise instrument localization.',
    highlight: false
  },
  {
    id: 'robotic-guidance',
    icon: <Cpu className="w-6 h-6" />,
    title: 'Robotic Trajectory Guidance',
    description: 'Optional robotic arm integration for automated trajectory execution and enhanced precision.',
    highlight: false
  },
  {
    id: 'ar-visualization',
    icon: <Eye className="w-6 h-6" />,
    title: 'AR/MR Visualization',
    description: 'Augmented and mixed reality overlays for intuitive surgical visualization.',
    highlight: false
  },
  {
    id: 'radiation-reduction',
    icon: <Shield className="w-6 h-6" />,
    title: 'Radiation Exposure Reduction',
    description: 'Significantly reduce fluoroscopy time and radiation exposure for patients and surgical staff.',
    highlight: false
  }
]

export default function Features({ onCapabilityClick }: FeaturesProps) {
  return (
    <div className="min-h-full bg-slate-50 overflow-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium mb-4">
            <Cpu className="w-4 h-4" />
            <span>AI-Enabled Spine Navigation System</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Next-Generation Surgical
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"> Guidance Platform</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mb-8">
            Integrating CT/MRI imaging with 3D planning, real-time navigation, and AI-powered trajectory optimization for precision spine surgery.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm">CDSCO Approved</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm">Make in India</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm">40-60% Lower Cost</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Core Capabilities */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Technology</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Core Capabilities</h2>
          <p className="text-slate-600 mb-8">Click on any capability to view detailed solutions, tech stack, and POC plan</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreCapabilities.map((capability) => (
              <FeatureCard
                key={capability.id}
                icon={capability.icon}
                title={capability.title}
                description={capability.description}
                highlight={capability.highlight}
                capabilityId={capability.id}
                onClick={onCapabilityClick}
              />
            ))}
          </div>
        </section>

        {/* AI & Data Features */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Artificial Intelligence</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">AI-Powered Features</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-8 text-white">
              <Brain className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Predictive Screw Planning</h3>
              <p className="text-violet-100 mb-4">
                AI-driven analysis of CT/MRI data to recommend optimal screw trajectories based on bone density, anatomy variations, and surgical objectives.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Automatic pedicle detection
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Bone density analysis
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Trajectory optimization
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
              <Shield className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Risk Alerts & Safety</h3>
              <p className="text-cyan-100 mb-4">
                Real-time alerts for potential breaches, neurovascular proximity warnings, and safety boundary violations during navigation.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Breach prediction alerts
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Neurovascular proximity warnings
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Continuous learning from outcomes
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Global Platform Comparison */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Comparison</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Global Platform Comparison</h2>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Platform</th>
                    <th className="text-center px-4 py-4 text-sm font-semibold text-slate-700">CT/MRI Planning</th>
                    <th className="text-center px-4 py-4 text-sm font-semibold text-slate-700">Navigation</th>
                    <th className="text-center px-4 py-4 text-sm font-semibold text-slate-700">Robotics</th>
                    <th className="text-center px-4 py-4 text-sm font-semibold text-slate-700">AR/MR</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Price (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonData.map((row) => (
                    <tr key={row.platform} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-800">{row.platform}</td>
                      <td className="text-center px-4 py-4">
                        {row.ctMri ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">-</span>}
                      </td>
                      <td className="text-center px-4 py-4">
                        {row.navigation ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">-</span>}
                      </td>
                      <td className="text-center px-4 py-4">
                        {row.robotics === true ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : row.robotics === 'optional' ? (
                          <span className="text-amber-500 text-sm">Optional</span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                      <td className="text-center px-4 py-4">
                        {row.arMr ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">-</span>}
                      </td>
                      <td className="text-right px-6 py-4 text-slate-600">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Market Overview */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Market</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Global Market Share</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-600" />
                Regional Distribution
              </h3>
              <div className="space-y-4">
                {marketData.map((item) => (
                  <div key={item.region}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">{item.region}</span>
                      <span className="font-medium text-slate-800">{item.share}</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: item.share.split('-')[0] }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-600" />
                Key Market Insights
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                  <p className="text-slate-600 text-sm">Robotics preferred in high-volume, complex spine centers</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                  <p className="text-slate-600 text-sm">Navigation-only systems common for cost-sensitive hospitals</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                  <p className="text-slate-600 text-sm">Fastest growth in APAC, especially China & India</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                  <p className="text-slate-600 text-sm">Strong ROI driven by accuracy, reduced revisions, and surgeon confidence</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* India Market Opportunity */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">India Focus</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">India Market Opportunity</h2>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <IndianRupee className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-slate-800">8,000+ Cr</div>
                <div className="text-sm text-slate-600">Spine Surgery Market</div>
              </div>
              <div className="text-center">
                <Building2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-slate-800">Tier-1</div>
                <div className="text-sm text-slate-600">Private Hospital Adoption</div>
              </div>
              <div className="text-center">
                <BarChart3 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-slate-800">24-30</div>
                <div className="text-sm text-slate-600">Months ROI Payback</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-600" />
                Make-in-India Advantages
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Local manufacturing & supply chain
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  PLI & MedTech incentives eligibility
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Lower forex risk for hospitals
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Aligned with Government self-reliance goals
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-cyan-600" />
                Hospital ROI Model
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  System price: Rs 3.5-5 Cr (vs imported Rs 8-12 Cr)
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Incremental 15-20 surgeries/month
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Rs 40-60k extra margin per surgery
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  Revenue from AMC & consumables
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Product Architecture */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Architecture</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Product Architecture</h2>

          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <Radio className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-800 mb-2">Tracking System</h4>
                <p className="text-xs text-slate-600">Optical / EM tracking + intra-op imaging integration</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <Brain className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-800 mb-2">AI Planning Engine</h4>
                <p className="text-xs text-slate-600">Machine learning-powered trajectory optimization</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <Monitor className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-800 mb-2">Surgeon UI</h4>
                <p className="text-xs text-slate-600">Intuitive interface with 3D visualization</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <Zap className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-800 mb-2">Modular Hardware</h4>
                <p className="text-xs text-slate-600">Upgradeable to robotic assist</p>
              </div>
            </div>
          </div>
        </section>

        {/* Regulatory */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-12 bg-cyan-500 rounded"></div>
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-wider">Compliance</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Regulatory Approvals</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">FDA</span>
              </div>
              <h3 className="font-semibold text-slate-800">FDA (USA)</h3>
              <p className="text-sm text-slate-600 mt-2">510(k) clearance pathway for Class II medical devices</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-emerald-600 font-bold">CE</span>
              </div>
              <h3 className="font-semibold text-slate-800">CE Mark (Europe)</h3>
              <p className="text-sm text-slate-600 mt-2">EU MDR compliance for European market access</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-600 font-bold text-xs">CDSCO</span>
              </div>
              <h3 className="font-semibold text-slate-800">CDSCO (India)</h3>
              <p className="text-sm text-slate-600 mt-2">Central Drugs Standard Control Organisation approval</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Spine Surgery?</h2>
          <p className="text-cyan-100 max-w-2xl mx-auto mb-8">
            Join the next generation of precision surgical guidance. Contact us for a demo or partnership opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-3 bg-white text-cyan-700 font-semibold rounded-lg hover:bg-cyan-50 transition-colors">
              Request Demo
            </button>
            <button className="px-8 py-3 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-colors">
              Download Whitepaper
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
