import { useState } from 'react'
import {
  ClipboardList, Database, Brain, BarChart3, GitBranch,
  ChevronDown, ChevronRight, CheckSquare, Square, AlertCircle,
  Stethoscope, Network, Layers3, HelpCircle,
  FileText, Server, Monitor, Code2, Bug, Rocket, Wrench, Shield,
  Cpu, FlaskConical, Activity, ShieldAlert
} from 'lucide-react'

interface Question {
  id: string
  text: string
  why?: string
  priority: 'critical' | 'high' | 'medium' | 'low'
}

interface Section {
  id: string
  title: string
  subtitle: string
  icon: typeof ClipboardList
  color: string
  bgColor: string
  borderColor: string
  questions: Question[]
}

const sections: Section[] = [
  {
    id: 'business',
    title: 'Business & Clinical Problems',
    subtitle: 'Understand the clinical workflow and pain points driving this project',
    icon: Stethoscope,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    questions: [
      {
        id: 'b1',
        text: 'What is the primary clinical bottleneck today — is it the speed of vertebra labelling, accuracy, or radiologist availability?',
        why: 'Determines whether we optimise for throughput, precision, or workflow integration.',
        priority: 'high',
      },
      {
        id: 'b2',
        text: 'Which spine regions are most commonly imaged — cervical, thoracic, lumbar, or full-spine? Are all required or only a subset?',
        why: 'Directly shapes model scope and training data strategy.',
        priority: 'high',
      },
      {
        id: 'b3',
        text: 'What imaging modalities are in scope — CT only, MRI only, or both? Are multi-modal cases common?',
        why: 'CT vs MRI requires entirely different model architectures and pre-processing pipelines.',
        priority: 'high',
      },
      {
        id: 'b4',
        text: 'Who are the end users — radiologists, surgeons, or both? What is their tolerance for AI errors (false positives vs missed labels)?',
        why: 'Sets the acceptable recall/precision trade-off and drives QA workflow design.',
        priority: 'high',
      },
      {
        id: 'b5',
        text: 'What does "automated segment selection" mean clinically — level identification, vertebral body segmentation, or full landmark detection?',
        why: 'Scopes the AI Auto-Selection feature precisely; these are very different engineering tasks.',
        priority: 'high',
      },
      {
        id: 'b6',
        text: 'Are there regulatory constraints — CE marking, FDA clearance, or MDR compliance — that affect how AI outputs are presented and acted upon?',
        why: 'Determines whether AI output is advisory-only or can be used directly in clinical decisions.',
        priority: 'medium',
      },
      {
        id: 'b7',
        text: 'What is the expected case volume per day / per site? Is this a single-hospital pilot or multi-site rollout?',
        why: 'Drives infrastructure sizing, SLA requirements, and batch vs real-time inference decisions.',
        priority: 'medium',
      },
      {
        id: 'b8',
        text: 'What does success look like in 6 months and 12 months for this integration?',
        why: 'Helps define a realistic MVP vs full-product roadmap with the partner.',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data & Labelling Strategy',
    subtitle: 'De-risk the training pipeline before a single line of model code is written',
    icon: Database,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    questions: [
      {
        id: 'd1',
        text: 'How many labelled studies exist today? What is the split across spine regions and modalities?',
        why: 'Determines whether transfer learning, synthetic augmentation, or external datasets are needed.',
        priority: 'high',
      },
      {
        id: 'd2',
        text: 'Who performed the existing labels — radiologists, residents, or technicians? Has inter-annotator agreement been measured?',
        why: 'Label quality is the single biggest driver of model quality; low IAA = noisy ground truth.',
        priority: 'high',
      },
      {
        id: 'd3',
        text: 'What label format is currently used — DICOM SEG, NIfTI masks, bounding boxes, landmark coordinates, or JSON annotations?',
        why: 'Conversion overhead and format compatibility affect pipeline design and tooling choices.',
        priority: 'high',
      },
      {
        id: 'd4',
        text: 'Is there a labelling tool already in use (e.g. 3D Slicer, ITK-SNAP, proprietary)? Can it export in standard formats?',
        why: 'Avoids duplicating tooling investment; we can build on what exists.',
        priority: 'high',
      },
      {
        id: 'd5',
        text: 'Who owns the data infrastructure — will the internal team provide a data lake / PACS export pipeline, or does our team need to build ingestion?',
        why: 'This is the open ownership question from Priority 3 that must be resolved before sprint planning.',
        priority: 'high',
      },
      {
        id: 'd6',
        text: 'What DICOM tags are reliably populated — patient age, sex, scanner manufacturer, slice thickness, field strength? Are there missing or inconsistent tags?',
        why: 'Tag completeness affects data stratification, train/test splits, and metadata-driven model conditioning.',
        priority: 'medium',
      },
      {
        id: 'd7',
        text: 'Are there data privacy or sovereignty constraints — HIPAA, GDPR, local hospital policy — that restrict where data can be stored or processed?',
        why: 'Determines on-premise vs cloud training environment and shapes the MLOps architecture.',
        priority: 'high',
      },
      {
        id: 'd8',
        text: 'What is the plan for ongoing data collection — will new cases be labelled continuously? Is there a budget for annotation?',
        why: 'Continuous learning and model versioning require a sustained data pipeline, not a one-time batch.',
        priority: 'medium',
      },
      {
        id: 'd9',
        text: 'Are there pathological cases in the dataset — scoliosis, post-surgical hardware, fractures, tumors? What percentage?',
        why: 'Pathological variation dramatically increases model complexity; needs explicit handling in training.',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'ai-autoselect',
    title: 'AI Auto-Selection & API Handshake',
    subtitle: 'Define the contract between the main app and your AI inference service',
    icon: Brain,
    color: 'text-violet-600',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
    questions: [
      {
        id: 'a1',
        text: 'What is the expected input to the AI service — a full DICOM series UID, a pre-processed volume, or individual slices?',
        why: 'Defines the API request payload and determines pre-processing ownership.',
        priority: 'high',
      },
      {
        id: 'a2',
        text: 'What should the AI return — vertebra labels with confidence scores, segmentation masks, landmark coordinates, or all three?',
        why: 'API response schema must be agreed before any integration work begins.',
        priority: 'high',
      },
      {
        id: 'a3',
        text: 'What latency is acceptable for inference — sub-second interactive, under 30 seconds per series, or background batch?',
        why: 'Drives the choice of GPU tier, model compression strategy, and async vs sync API design.',
        priority: 'high',
      },
      {
        id: 'a4',
        text: 'Should the AI model run on-premise (hospital server/GPU), on a private cloud, or as a SaaS endpoint?',
        why: 'Deployment topology affects security, latency, cost, and compliance posture.',
        priority: 'high',
      },
      {
        id: 'a5',
        text: 'How will the main app authenticate with the AI service — API key, OAuth2, mTLS? Who manages secrets rotation?',
        why: 'Security design must be agreed upfront; retrofitting auth is expensive.',
        priority: 'medium',
      },
      {
        id: 'a6',
        text: 'What happens when the AI is unavailable or returns low-confidence results — fallback to manual, show warning, block workflow?',
        why: 'Graceful degradation strategy is critical for clinical safety and user trust.',
        priority: 'high',
      },
      {
        id: 'a7',
        text: 'Will there be a human-in-the-loop correction step? If so, will corrections be fed back to retrain the model?',
        why: 'Determines whether the API needs a feedback endpoint and whether an active-learning loop is in scope.',
        priority: 'medium',
      },
      {
        id: 'a8',
        text: 'What versioning strategy is expected for the AI model — should the app pin to a specific model version or always use latest?',
        why: 'Model versioning affects reproducibility of clinical decisions and auditability.',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'model-training',
    title: '3D Reconstruction & Model Training Lifecycle',
    subtitle: 'Resolve ownership boundaries before the project kicks off',
    icon: GitBranch,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    questions: [
      {
        id: 'm1',
        text: 'Who owns the full training pipeline — our external team end-to-end, internal team with us as consultants, or a shared responsibility model?',
        why: 'This is the explicit open question from Priority 3. Must be resolved to define scope of work and billing.',
        priority: 'high',
      },
      {
        id: 'm2',
        text: 'Does the internal team have GPU infrastructure available for training? If yes, what GPU types and memory per node?',
        why: 'Determines whether we provision cloud compute (cost to whom?) or use existing hardware.',
        priority: 'high',
      },
      {
        id: 'm3',
        text: 'What MLOps tooling is in place or preferred — MLflow, Weights & Biases, Kubeflow, SageMaker, or none?',
        why: 'Aligning on MLOps tooling early avoids rework during handover.',
        priority: 'medium',
      },
      {
        id: 'm4',
        text: 'How often should the model be retrained — on a fixed schedule, when new data reaches a threshold, or on demand?',
        why: 'Continuous retraining requires CI/CD for ML, which is a non-trivial infrastructure investment.',
        priority: 'medium',
      },
      {
        id: 'm5',
        text: 'What is the 3D reconstruction output — a surface mesh (STL/OBJ), volumetric segmentation, or an interactive 3D viewer artefact?',
        why: 'Output format determines the downstream rendering and storage strategy.',
        priority: 'high',
      },
      {
        id: 'm6',
        text: 'Is the 3D reconstruction generated from CT only, or does it need to fuse CT and MRI for the same patient?',
        why: 'Multi-modal reconstruction adds significant complexity to the training pipeline.',
        priority: 'medium',
      },
      {
        id: 'm7',
        text: 'What model architecture is being considered or already in use — nnU-Net, TotalSegmentator, custom CNN/Transformer?',
        why: 'Avoids reinventing the wheel if validated architectures already exist in the team.',
        priority: 'medium',
      },
      {
        id: 'm8',
        text: 'What evaluation metrics define a "good enough" model — Dice score, Hausdorff distance, vertebra-level accuracy? What are the thresholds?',
        why: 'Without agreed acceptance criteria, there is no definition of done for model training.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Statistics & Analytics Dashboard',
    subtitle: 'Scope the lightweight visualization dashboard precisely',
    icon: BarChart3,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    questions: [
      {
        id: 's1',
        text: 'Who are the primary users of the statistics dashboard — radiologists reviewing their own throughput, hospital administrators, or clinical researchers?',
        why: 'User persona drives the metrics shown, granularity, and access control.',
        priority: 'high',
      },
      {
        id: 's2',
        text: 'What are the top 5 KPIs the dashboard must show on day one? (e.g. cases per day, AI confidence distribution, labelling time saved)',
        why: 'Forces prioritisation so the dashboard MVP is deliverable, not a scope-creep trap.',
        priority: 'high',
      },
      {
        id: 's3',
        text: 'What time granularity is needed — real-time, daily, weekly, monthly aggregates?',
        why: 'Real-time requires streaming infrastructure; periodic aggregates can use simpler batch jobs.',
        priority: 'medium',
      },
      {
        id: 's4',
        text: 'Where does the analytics data live — same database as the application, a separate data warehouse, or does it need to be extracted from PACS?',
        why: 'Data source defines ETL/ELT complexity and tool choice.',
        priority: 'high',
      },
      {
        id: 's5',
        text: 'Is export (CSV, PDF report) required from the dashboard, or is on-screen visualisation sufficient?',
        why: 'Export adds engineering effort and must be accounted for in the MVP scope.',
        priority: 'medium',
      },
      {
        id: 's6',
        text: 'Are there multi-tenancy requirements — should each hospital/site see only their own data, or is cross-site benchmarking needed?',
        why: 'Multi-tenancy changes the data model and row-level security design significantly.',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'integration',
    title: 'Integration & Infrastructure',
    subtitle: 'Ensure the technical environment is understood before architecture is locked in',
    icon: Network,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    questions: [
      {
        id: 'i1',
        text: 'What is the existing tech stack of the main application — React/Node, .NET, Java Spring? What is the target deployment environment?',
        why: 'The AI API must integrate cleanly; knowing the host stack avoids protocol or runtime mismatches.',
        priority: 'high',
      },
      {
        id: 'i2',
        text: 'Is there an existing DICOM server (Orthanc, dcm4chee, cloud PACS) we can query, or will images be pushed to us by the application?',
        why: 'Determines whether we build a DICOMweb client or a passive receiver.',
        priority: 'high',
      },
      {
        id: 'i3',
        text: 'What is the network topology — is the AI service inside the hospital network, in a DMZ, or fully cloud-hosted?',
        why: 'Firewall rules and network latency can make or break a real-time AI integration.',
        priority: 'medium',
      },
      {
        id: 'i4',
        text: 'Is there a staging / QA environment where we can test the API integration end-to-end before production?',
        why: 'Without a staging environment, every integration defect risks disrupting production.',
        priority: 'medium',
      },
      {
        id: 'i5',
        text: 'What monitoring and alerting is expected for the AI service — uptime SLA, error rate thresholds, latency dashboards?',
        why: 'Operational requirements must be agreed upfront to size the DevOps effort correctly.',
        priority: 'medium',
      },
    ],
  },
  // ── SDLC PHASES (from spine_sdlc_questions.html) ──────────────────────────
  {
    id: 'sdlc-requirements',
    title: 'SDLC · Requirements Gathering',
    subtitle: 'Scope, users, use cases, priorities, and constraints before a single line of code',
    icon: FileText,
    color: 'text-sky-600',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200',
    questions: [
      {
        id: 'R-01',
        text: 'What is the exact MVP scope — which features are in, which are deferred to Phase 2/3?',
        why: 'Without a frozen MVP scope, development will have no clear finish line. The document describes MVP features broadly but does not mark a hard boundary between MVP and post-MVP.',
        priority: 'critical',
      },
      {
        id: 'R-02',
        text: 'Who are the 5 user roles, and what does each one do on the platform? (Surgeon, OR Staff, Admin, Hospital Management, Platform Admin)',
        why: 'Every screen, permission, notification, and workflow depends on user role definition. You need detailed role-capability matrices before building any auth system.',
        priority: 'critical',
      },
      {
        id: 'R-03',
        text: 'Walk me through the end-to-end workflow for a single spine surgery case — from DICOM upload to post-op report. What are all the steps, decision points, and handoffs?',
        why: 'This is the core happy path. Every feature in the document maps to this journey. You need it documented as a process flow before sprint planning.',
        priority: 'critical',
      },
      {
        id: 'R-04',
        text: 'What are the must-have non-functional requirements — latency, uptime SLA, concurrent users, data retention period?',
        why: 'These drive infrastructure sizing, database design, and cloud architecture decisions. If the system must respond in under 2 seconds intraoperatively, that shapes everything.',
        priority: 'critical',
      },
      {
        id: 'R-05',
        text: 'Is there an existing system or tool that hospitals currently use that this platform must replace or integrate with?',
        why: 'If hospitals use a specific PACS or scheduling tool, your integration list expands significantly. You need to know this before designing the data model.',
        priority: 'high',
      },
      {
        id: 'R-06',
        text: 'What is the priority order of the three geographies for the first build — are all three needed simultaneously or USA first?',
        why: 'Multi-geography from Day 1 means multi-currency, multi-language, multi-regulatory compliance from Day 1. If USA-first, you can defer that complexity.',
        priority: 'high',
      },
      {
        id: 'R-07',
        text: 'Are there any hard regulatory constraints that must be baked into the software from day one — e.g., FDA audit logging, HIPAA data handling, specific consent flows?',
        why: 'Retrofitting compliance into an existing codebase is extremely expensive. You need these requirements before any data model or API design.',
        priority: 'critical',
      },
      {
        id: 'R-08',
        text: 'What are the acceptance criteria for the MVP pilot — how will the business and the KOL hospital define "success" for the first deployment?',
        why: 'Without agreed acceptance criteria, you will be building to a moving target. This also defines your QA test coverage goals.',
        priority: 'high',
      },
      {
        id: 'R-09',
        text: 'Is there a reference system or competitor (Medtronic Stealth, Brainlab) whose UX/workflow the business wants to replicate, improve upon, or deliberately avoid?',
        why: 'This dramatically shortcuts UX research. If surgeons already know Brainlab\'s workflow, deviating too far creates adoption friction.',
        priority: 'high',
      },
      {
        id: 'R-10',
        text: 'What is the expected number of concurrent users per hospital, and what is the peak load scenario (e.g., 3 ORs running simultaneously)?',
        why: 'This directly drives your backend concurrency model, database connection pooling, and cloud auto-scaling configuration.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'sdlc-architecture',
    title: 'SDLC · System Architecture & Technology',
    subtitle: 'Stack decisions, integrations, data model, cloud, and AI/ML infrastructure',
    icon: Server,
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-300',
    questions: [
      {
        id: 'A-01',
        text: 'Is there a preferred or mandated technology stack — frontend framework, backend language, cloud provider?',
        why: 'If the business has existing infrastructure (AWS contracts, Azure enterprise agreements), your stack choice is constrained. Don\'t design in a vacuum.',
        priority: 'critical',
      },
      {
        id: 'A-02',
        text: 'Where will DICOM imaging data be stored — on-premise at each hospital, in a central cloud data lake, or hybrid?',
        why: 'DICOM files are large (500MB–2GB per case). Storage location impacts network architecture, latency, and HIPAA/GDPR compliance. This is a foundational data architecture decision.',
        priority: 'critical',
      },
      {
        id: 'A-03',
        text: 'What hospital IT systems must the platform integrate with at MVP — PACS, EMR (Epic/Cerner), scheduling, or billing systems?',
        why: 'Each integration requires dedicated API work, usually via HL7 FHIR or DICOM protocols. Knowing this upfront prevents costly scope additions mid-sprint.',
        priority: 'critical',
      },
      {
        id: 'A-04',
        text: 'Does the AI planning engine need to run in real time during surgery, or is it a pre-operative batch process?',
        why: 'Real-time intraoperative AI requires edge computing or very low-latency cloud inference. Pre-operative batch processing is significantly simpler to architect.',
        priority: 'critical',
      },
      {
        id: 'A-05',
        text: 'Is there an existing AI/ML model for vertebra detection and trajectory planning, or does the team need to build and train it from scratch?',
        why: 'This single answer can change your Year 1 engineering budget by 2–3x. Training a medical imaging AI model from scratch requires data, GPU infrastructure, and months of validation.',
        priority: 'critical',
      },
      {
        id: 'A-06',
        text: 'What are the data residency requirements per geography — must India data stay in India, Middle East data stay in-region?',
        why: 'Data residency laws (India\'s DPDP Act, Saudi NDMO) require separate cloud regions per geography. This multiplies your infrastructure footprint and operational cost.',
        priority: 'high',
      },
      {
        id: 'A-07',
        text: 'Will the platform be multi-tenant (all hospitals on one instance) or single-tenant (separate deployment per hospital)?',
        why: 'Multi-tenant is more cost-efficient to operate but requires strict data isolation. Single-tenant is easier to secure but harder to maintain at 100-hospital scale.',
        priority: 'high',
      },
      {
        id: 'A-08',
        text: 'What is the offline / degraded mode requirement — if the internet goes down mid-surgery, what must the system still be able to do?',
        why: 'This is a patient safety question masquerading as an architecture question. An offline fallback mode requires local caching, sync logic, and conflict resolution — significant engineering effort.',
        priority: 'critical',
      },
      {
        id: 'A-09',
        text: 'What third-party hardware does the platform need to interface with at launch — navigation trackers, C-arm imaging, OR display systems?',
        why: 'Hardware integrations often require vendor SDKs, specific OS dependencies, and real-device testing environments. These need to be procured early in development.',
        priority: 'high',
      },
    ],
  },
  // ── AI DEEP-DIVE SECTIONS (from spine_sdlc_questions (2).html) ────────────
  {
    id: 'ai-model-design',
    title: 'AI · Model Design & Architecture',
    subtitle: 'Architecture choices for segmentation, trajectory AI, and real-time inference',
    icon: Cpu,
    color: 'text-violet-600',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
    questions: [
      {
        id: 'AI-01',
        text: 'Is there an existing AI/ML model for vertebra detection and trajectory planning, or does the team build from scratch?',
        why: 'This single answer can change your Year 1 engineering budget by 2–3x. Training a medical imaging segmentation model from scratch requires curated data, GPU infrastructure, annotation pipelines, and months of validation.',
        priority: 'critical',
      },
      {
        id: 'AI-02',
        text: 'What model architecture is planned for vertebra segmentation — U-Net, nnU-Net, Transformer-based (SwinUNETR), or a proprietary approach?',
        why: 'The segmentation architecture determines GPU memory requirements, inference latency, and generalization across different CT scanner protocols. nnU-Net is the current gold standard but requires significant compute and data.',
        priority: 'critical',
      },
      {
        id: 'AI-03',
        text: 'Will separate AI models be built for each task (segmentation, trajectory optimization, risk scoring) or one unified multi-task model?',
        why: 'Multi-task models are harder to debug and retrain selectively. Separate models give modularity — you can update risk scoring without revalidating segmentation — but add inference orchestration complexity and independent validation overhead.',
        priority: 'critical',
      },
      {
        id: 'AI-04',
        text: 'Does the AI planning engine need to run in real time during surgery, or is it a pre-operative batch process? What is the maximum acceptable latency for each context?',
        why: 'Pre-op planning at 30–120 seconds is acceptable. Intraoperative guidance must respond in under 500ms. These two requirements demand fundamentally different infrastructure — batch GPU clusters vs. low-latency edge inference.',
        priority: 'critical',
      },
      {
        id: 'AI-05',
        text: 'What is the AI model\'s output format — a 3D segmentation mask, a set of screw entry/exit coordinates, a risk probability score, or all three?',
        why: 'Model outputs directly define the downstream API contract between the AI service and the guidance/visualization layer. Misalignment here causes expensive integration rework mid-development.',
        priority: 'critical',
      },
      {
        id: 'AI-06',
        text: 'How should the model handle anatomical anomalies — spinal deformity, previous fusion hardware, osteoporosis, or obesity? Is there a defined fallback behavior?',
        why: 'A model that silently fails on edge cases in a surgical setting is a patient safety risk. You need defined confidence thresholds below which the system must surface a warning and require manual surgeon override rather than displaying a potentially incorrect plan.',
        priority: 'critical',
      },
      {
        id: 'AI-07',
        text: 'Should AI recommendations be explainable to the surgeon — e.g., heatmaps showing why a trajectory was chosen, confidence interval visualization, anatomy uncertainty overlays?',
        why: 'Explainability via GradCAM, attention maps, or uncertainty estimation requires additional model design and frontend work. It is increasingly required by regulators (EU AI Act, FDA AI guidance) for high-risk clinical AI systems.',
        priority: 'high',
      },
      {
        id: 'AI-08',
        text: 'Will the system use a deterministic model (same input always gives same output) or a probabilistic/Bayesian model that quantifies prediction uncertainty?',
        why: 'Bayesian deep learning models can output confidence intervals (e.g., "trajectory corridor is 95% safe") which is clinically more useful but harder to train, validate, and explain to FDA reviewers. The choice must be made consciously, not by default.',
        priority: 'high',
      },
      {
        id: 'AI-09',
        text: 'Is there a plan to use foundation models or pretrained medical imaging models (e.g., MedSAM, TotalSegmentator, MONAI) as a base, or train entirely from domain-specific data?',
        why: 'Pretrained foundation models can dramatically reduce training data requirements and time-to-accuracy. However, they come with licensing constraints and may require fine-tuning validation documentation under FDA SaMD guidance.',
        priority: 'high',
      },
      {
        id: 'AI-10',
        text: 'For the intraoperative deviation detection module, what is the algorithm — rule-based threshold, a learned model, or a hybrid?',
        why: 'Rule-based thresholds (e.g., alert if >2mm deviation) are simple and auditable. Learned deviation models are adaptive but require clinical validation data and add regulatory complexity. The choice must be agreed during architecture, not discovered during implementation.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'ai-training-data',
    title: 'AI · Training Data, Annotation & Pipeline',
    subtitle: 'Data sourcing, labelling quality, DICOM preprocessing, and versioning for reproducible training',
    icon: FlaskConical,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    questions: [
      {
        id: 'AI-11',
        text: 'What is the source, size, and diversity of training data — how many CT/MRI scans, from how many hospitals, covering which patient demographics?',
        why: 'Medical AI models require hundreds to thousands of annotated cases to generalize well. A model trained on 200 cases from one US hospital will likely fail on Indian or Middle Eastern patient anatomy profiles due to demographic and equipment differences.',
        priority: 'critical',
      },
      {
        id: 'AI-12',
        text: 'Who will annotate the training data — in-house clinical team, a medical annotation vendor (Scale AI, Ango Hub), or outsourced radiologists? What is the annotation protocol and inter-annotator agreement target?',
        why: 'Annotation quality directly determines model quality. Inter-annotator agreement (Cohen\'s Kappa >0.85 is typical for medical imaging) and annotation guidelines must be defined before labelling begins. Poor annotation = poor model, regardless of architecture.',
        priority: 'critical',
      },
      {
        id: 'AI-13',
        text: 'Is there an existing de-identified dataset available, or must data collection agreements with hospitals be signed first? What is the realistic timeline to have sufficient training data?',
        why: 'Data collection and IRB de-identification can take 3–6 months. If no annotated data exists today, your MVP AI timeline must account for this — it is the single most common reason medical AI projects run late.',
        priority: 'critical',
      },
      {
        id: 'AI-14',
        text: 'What is the data augmentation strategy for handling class imbalance — e.g., rare anatomical variants, pediatric cases, post-surgical anatomy with implants?',
        why: 'Without augmentation for rare cases, the model performs poorly on them without any warning. Augmentation strategies (rotation, elastic deformation, synthetic deformity generation) should be agreed during architecture design, not discovered during training.',
        priority: 'high',
      },
      {
        id: 'AI-15',
        text: 'Will synthetic data generation (using generative models or physics-based simulation) be used to supplement limited real-world training data?',
        why: 'Synthetic data can accelerate training timelines significantly, but FDA has evolving guidance on how synthetically augmented training datasets affect regulatory submissions. The clinical and regulatory team needs a formal position on this before implementation.',
        priority: 'high',
      },
      {
        id: 'AI-16',
        text: 'What is the DICOM preprocessing pipeline — how will images from GE, Siemens, and Philips scanners be normalised to a consistent format before feeding the model?',
        why: 'Different CT scanners produce different Hounsfield unit ranges, slice thicknesses, and voxel spacings. A robust preprocessing pipeline (resampling, windowing, orientation correction) is essential and is consistently underestimated in development effort estimates.',
        priority: 'high',
      },
      {
        id: 'AI-17',
        text: 'How will the training data pipeline be versioned — is there a data versioning strategy (DVC, Delta Lake) so that model training is reproducible and auditable?',
        why: 'FDA requires that training datasets be traceable and reproducible. If the training data changes between model versions without version control, you cannot demonstrate what a specific model version was trained on — a major regulatory and audit gap.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'ai-mlops',
    title: 'AI · MLOps, Model Lifecycle & Continuous Learning',
    subtitle: 'Experiment tracking, retraining triggers, drift detection, deployment, and GPU infrastructure',
    icon: Activity,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    questions: [
      {
        id: 'AI-18',
        text: 'What MLOps platform will be used — MLflow, AWS SageMaker, Azure ML, Kubeflow, or a custom pipeline?',
        why: 'MLOps tooling determines how experiments are tracked, models versioned, deployments managed, and performance monitored in production. Choosing this late means retrofitting governance onto an undisciplined pipeline — technically expensive and regulatorily problematic.',
        priority: 'critical',
      },
      {
        id: 'AI-19',
        text: 'What is the model retraining trigger — time-based (monthly), performance drift-based (when accuracy drops below threshold), or data volume-based (every N new cases)?',
        why: 'The document claims "continuous learning" but does not define the mechanism. Automated retraining without human review is dangerous in a regulated clinical context — every retrain may require re-validation and potentially FDA notification under PCCP rules.',
        priority: 'critical',
      },
      {
        id: 'AI-20',
        text: 'How will model performance drift be detected in production — is there a monitoring pipeline that tracks inference accuracy against ground-truth surgical outcomes post-case?',
        why: 'A model that was 97% accurate at launch may degrade silently as it encounters new scanner types or anatomical profiles. Without a post-market AI monitoring system, you won\'t know the model is degrading until a clinical incident triggers a review.',
        priority: 'critical',
      },
      {
        id: 'AI-21',
        text: 'What is the shadow deployment strategy for new model versions — will a new model run in parallel with the live model (outputs logged but not shown) before full rollout?',
        why: 'Shadow mode deployment is the safest way to validate a new model version in production before it affects real cases. It requires the inference pipeline to support multi-model routing and a comparison reporting mechanism.',
        priority: 'high',
      },
      {
        id: 'AI-22',
        text: 'How will the model versioning strategy align with FDA\'s Predetermined Change Control Plan (PCCP) — which types of model changes require re-submission vs. internal validation only?',
        why: 'FDA\'s AI/ML SaMD guidance distinguishes between locked algorithms (no re-submission) and adaptive algorithms (may trigger reporting obligations). The business and regulatory team must define this boundary before the first model is deployed in clinical use.',
        priority: 'critical',
      },
      {
        id: 'AI-23',
        text: 'Will the continuous learning loop use federated learning (models trained locally at each hospital, aggregated centrally) or centralised learning (all data pulled to a central server for retraining)?',
        why: 'Federated learning keeps patient data on-premise (better for privacy and data residency laws) but is significantly more complex to implement and orchestrate. Centralised learning is simpler but may conflict with hospital data-sharing agreements and local regulations.',
        priority: 'high',
      },
      {
        id: 'AI-24',
        text: 'What is the GPU infrastructure plan for training vs. inference — cloud GPU instances (AWS p4/p5, Azure NDv4) for training, and what for real-time inference at each hospital?',
        why: 'Training large 3D medical segmentation models requires significant GPU compute (8–32 A100s for days to weeks). Inference during a case needs sub-second response. The cost model for both training bursts and steady-state inference must be planned before infrastructure decisions are made.',
        priority: 'high',
      },
      {
        id: 'AI-25',
        text: 'Will model inference be served via a dedicated AI inference server (NVIDIA Triton, TorchServe, BentoML) or embedded directly in the application backend?',
        why: 'A dedicated inference server enables independent scaling of the AI layer, model hot-swapping without application downtime, and request batching for throughput. Embedded inference is simpler but creates tight coupling that makes model updates risky and deployment complex.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'ai-safety-ethics',
    title: 'AI · Safety, Bias & Ethics',
    subtitle: 'Subgroup performance, override logging, anchoring bias prevention, and adverse event reconstruction',
    icon: ShieldAlert,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    questions: [
      {
        id: 'AI-26',
        text: 'Has the business defined minimum acceptable performance thresholds per patient subgroup — e.g., the model must achieve ≥95% accuracy for BMI >35, pediatric patients, and post-fusion anatomy?',
        why: 'A model that achieves 98% overall accuracy but only 85% on obese patients has embedded algorithmic bias that could cause clinical harm. Subgroup performance requirements must be defined before training begins, not discovered after deployment.',
        priority: 'critical',
      },
      {
        id: 'AI-27',
        text: 'What is the fallback protocol when the AI model output is rejected or overridden by the surgeon — is there a manual planning mode, and how is the override event logged for quality review?',
        why: 'Tracking how often surgeons override AI recommendations is a critical quality metric and an FDA post-market surveillance data point. The system must capture this as a structured event with reason coding, not a free-text note.',
        priority: 'critical',
      },
      {
        id: 'AI-28',
        text: 'How will the platform prevent AI recommendation anchoring bias — where surgeons stop thinking critically because the AI plan appears correct?',
        why: 'This is a human factors and UI design question with AI roots. Some clinical systems require surgeons to confirm independent anatomy review before accepting AI output. The business needs a clinical protocol, and the dev team must enforce it technically through the UX flow.',
        priority: 'high',
      },
      {
        id: 'AI-29',
        text: 'Will the AI system be validated separately for each geography\'s patient population before deployment in that market?',
        why: 'A model validated on US patient data may not generalise to Indian or Middle Eastern cohorts due to differences in anatomy, body composition, prevalent pathologies, and CT scanner makes. Separate validation cohorts per geography should be a hard gate for each market launch.',
        priority: 'high',
      },
      {
        id: 'AI-30',
        text: 'Is there a defined process for investigating and reconstructing AI-related adverse events — including model version, input data snapshot, preprocessing parameters, and output at time of the case?',
        why: 'If an adverse surgical outcome is linked to an AI plan, you must reproduce exactly what the model was shown and what it output. Immutable case snapshots and model versioning must be built into the data architecture from day one — this cannot be added retroactively.',
        priority: 'critical',
      },
    ],
  },
  {
    id: 'sdlc-uxdesign',
    title: 'SDLC · UI/UX Design',
    subtitle: 'User experience, device targets, accessibility, and OR-specific design constraints',
    icon: Monitor,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    questions: [
      {
        id: 'U-01',
        text: 'What devices will surgeons use in the OR — a dedicated workstation, a tablet, a touchscreen monitor, or a sterile touchpad?',
        why: 'Surgeons wear sterile gloves and cannot touch conventional keyboards/mice. The input mechanism (foot pedal, voice command, large-button touch) completely changes your UI design.',
        priority: 'critical',
      },
      {
        id: 'U-02',
        text: 'Will there be a separate pre-op planning interface and an intra-op guidance interface, or one unified screen?',
        why: 'Pre-op planning is done in a comfortable office setting. Intra-op is in a high-stress OR with a surgeon focused on the patient. These require very different UX paradigms.',
        priority: 'critical',
      },
      {
        id: 'U-03',
        text: 'What are the display specifications in the OR — screen size, resolution, ambient lighting conditions, distance from surgeon to screen?',
        why: 'OR displays are typically large (32"–55"), viewed from 2–3 metres. Text size, contrast ratios, and colour choices must be optimised for this environment, not a desktop monitor.',
        priority: 'high',
      },
      {
        id: 'U-04',
        text: 'Does the hospital administrator dashboard need to be a web app accessible from any browser, or is it part of the same clinical application?',
        why: 'If admins access reports from their office PC, you need a responsive web app. If it\'s part of the OR system, it\'s a different deployment model entirely.',
        priority: 'high',
      },
      {
        id: 'U-05',
        text: 'Are there any accessibility requirements — color blindness considerations for deviation alerts, text size minimums for clinical settings?',
        why: 'Color-only deviation alerts (red/green) are inaccessible to color-blind users. Clinical UI has specific standards (IEC 62366) that must be followed.',
        priority: 'medium',
      },
      {
        id: 'U-06',
        text: 'Will the business conduct usability testing with real surgeons during design/prototyping, or is that the dev team\'s responsibility?',
        why: 'Usability testing with surgeons is mandatory for FDA 510(k) submissions (IEC 62366 formative and summative testing). Someone needs to own this process and budget for it.',
        priority: 'high',
      },
      {
        id: 'U-07',
        text: 'What language(s) must the UI support at MVP — English only, or also Arabic (right-to-left) and Hindi?',
        why: 'RTL (right-to-left) support for Arabic requires a fundamentally different CSS layout approach. This cannot be added as an afterthought.',
        priority: 'high',
      },
      {
        id: 'U-08',
        text: 'What does a "post-case report" look like — is there a template the business wants to follow, or does the dev team design it from scratch?',
        why: 'Audit-ready reports likely need to follow hospital QA formats or accreditation body standards. Getting a sample report template from the business saves weeks of back-and-forth.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'sdlc-development',
    title: 'SDLC · Development & Build',
    subtitle: 'APIs, data models, AI pipeline, third-party services, and development process',
    icon: Code2,
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    questions: [
      {
        id: 'D-01',
        text: 'How will per-case billing be tracked and triggered — automatically by the platform after each completed case, or manually approved by an admin?',
        why: 'The entire services revenue model depends on accurate per-case event tracking. You need a case lifecycle state machine (planned → active → completed → billed).',
        priority: 'critical',
      },
      {
        id: 'D-02',
        text: 'What is the source and format of training data for the AI models — de-identified CT scans from partner hospitals, public datasets (like VerSe), or synthetic data?',
        why: 'Without training data, the AI layer cannot be built. Data access agreements, annotation pipelines, and GPU training infrastructure are blocking dependencies for the AI team.',
        priority: 'critical',
      },
      {
        id: 'D-03',
        text: 'Should the AI planning output include a confidence score or uncertainty range visible to the surgeon, or just a single recommended trajectory?',
        why: 'Displaying confidence scores requires probabilistic model outputs and significant frontend work. Single-recommendation is simpler but less transparent.',
        priority: 'high',
      },
      {
        id: 'D-04',
        text: 'What is the expected DICOM file handling flow — who uploads it, where, and how quickly must the 3D reconstruction be available after upload?',
        why: 'If a surgeon uploads a CT scan the night before surgery and expects the 3D plan ready by 6am, you need an async processing pipeline with notification. This shapes your backend job queue architecture.',
        priority: 'high',
      },
      {
        id: 'D-05',
        text: 'Will the platform support API access for hospital IT teams to push/pull data programmatically, or is it UI-only at MVP?',
        why: 'If hospitals want to feed scheduling data or pull outcome data into their own BI tools, you need a documented public API. This is extra scope that must be decided upfront.',
        priority: 'high',
      },
      {
        id: 'D-06',
        text: 'How should the system handle a case where the AI model has low confidence or cannot identify anatomy clearly — graceful degradation or hard stop?',
        why: 'This is a patient safety scenario. Does the system alert the surgeon and allow manual override, or block the case from proceeding? This logic must be defined before building the AI output layer.',
        priority: 'critical',
      },
      {
        id: 'D-07',
        text: 'What is the version control and release strategy for AI model updates — can a new model be deployed without revalidation, or does every update go through clinical review?',
        why: 'Under FDA\'s Predetermined Change Control Plan (PCCP), AI model updates in SaMD may require notification or re-submission. The business needs to decide this before the first model is deployed.',
        priority: 'critical',
      },
      {
        id: 'D-08',
        text: 'What development methodology does the business expect — Agile sprints, milestone-based delivery, or a hybrid? Who is the product owner for sprint reviews?',
        why: 'Without a defined product owner who can make scope decisions in real time, sprint reviews will stall and backlog grooming will be chaotic.',
        priority: 'high',
      },
      {
        id: 'D-09',
        text: 'Are there any third-party SDKs or licensed software components that must be used — e.g., a specific DICOM viewer library, 3D rendering engine (VTK, 3D Slicer), or navigation SDK?',
        why: 'Medical imaging rendering is complex. Using proven libraries like VTK or ITK can save months. Licensing costs and open-source restrictions need to be cleared by the business/legal team.',
        priority: 'high',
      },
    ],
  },
  {
    id: 'sdlc-testing',
    title: 'SDLC · Testing & Quality Assurance',
    subtitle: 'Clinical validation, test environments, AI model accuracy benchmarks, and regulatory testing',
    icon: Bug,
    color: 'text-fuchsia-600',
    bgColor: 'bg-fuchsia-50',
    borderColor: 'border-fuchsia-200',
    questions: [
      {
        id: 'Q-01',
        text: 'What are the AI model accuracy benchmarks the business considers acceptable for clinical use — e.g., vertebra detection accuracy ≥ 98%, screw trajectory deviation ≤ 1mm?',
        why: 'Without defined performance thresholds, QA has no pass/fail criteria for the AI models. These benchmarks also form the core of FDA clinical validation documentation.',
        priority: 'critical',
      },
      {
        id: 'Q-02',
        text: 'Will a simulated/phantom spine dataset be provided for testing, or must testing use real de-identified patient cases?',
        why: 'You cannot run automated regression tests on real patient data. A curated, de-identified test dataset with known ground-truth annotations is essential for CI/CD pipeline testing.',
        priority: 'critical',
      },
      {
        id: 'Q-03',
        text: 'Who is responsible for clinical usability testing with surgeons — the business team, a contracted CRO, or the dev team?',
        why: 'IEC 62366 (medical device usability) requires formative and summative evaluations with actual users. If this falls to dev, budget and access to surgeons must be arranged.',
        priority: 'high',
      },
      {
        id: 'Q-04',
        text: 'Is performance/load testing required to simulate all hospitals running simultaneously before go-live?',
        why: 'If 100 hospitals are each processing 3 simultaneous OR cases, the platform must handle 300 concurrent AI inference calls. This requires dedicated load testing infrastructure.',
        priority: 'high',
      },
      {
        id: 'Q-05',
        text: 'Does the business require a separate UAT (User Acceptance Testing) environment where hospital staff can test the system before going live?',
        why: 'Hospitals will want to validate workflows before allowing live clinical use. A UAT environment with representative data needs to be provisioned and maintained separately from production.',
        priority: 'high',
      },
      {
        id: 'Q-06',
        text: 'What is the bug severity classification for this platform — how is a "critical" bug defined, and what is the expected SLA for resolution?',
        why: 'In a clinical system, a UI glitch and an incorrect trajectory calculation are not equally severe. A clinical-grade bug severity matrix (S1–S4) must be defined and agreed with the business.',
        priority: 'high',
      },
      {
        id: 'Q-07',
        text: 'Are there specific cybersecurity penetration testing requirements before each hospital deployment?',
        why: 'Enterprise hospitals and healthcare systems typically require a third-party pentest report before approving any new software on their network. Who conducts this and who pays?',
        priority: 'high',
      },
      {
        id: 'Q-08',
        text: 'What is the regression testing strategy when AI models are updated — full re-validation of all test cases or delta testing on changed modules?',
        why: 'AI model updates could introduce regressions in previously passing cases. A clear regression policy prevents silent accuracy degradation reaching clinical users.',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'sdlc-deployment',
    title: 'SDLC · Deployment & Release',
    subtitle: 'Go-live process, hospital onboarding, rollout strategy, and environment management',
    icon: Rocket,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    questions: [
      {
        id: 'Dp-01',
        text: 'What is the expected onboarding timeline from contract signing to first live surgical case? What are the milestones in between?',
        why: 'This defines your deployment playbook. If a hospital expects go-live in 4 weeks, the PACS integration, user provisioning, staff training, and UAT must all fit within that window.',
        priority: 'critical',
      },
      {
        id: 'Dp-02',
        text: 'Will the platform be deployed as a SaaS (cloud-only), on-premise within the hospital network, or a hybrid?',
        why: 'Some hospitals (especially government-affiliated or in the Middle East) will not allow patient data to leave their network. On-premise deployment requires containerized packaging and a very different update strategy.',
        priority: 'critical',
      },
      {
        id: 'Dp-03',
        text: 'How will software updates be pushed to hospitals — automatic silent updates, admin-approved updates, or scheduled maintenance windows?',
        why: 'In a clinical environment, a surprise update at 6am before an OR schedule is unacceptable. A controlled, hospital-approved update mechanism is required.',
        priority: 'high',
      },
      {
        id: 'Dp-04',
        text: 'What is the rollback strategy if a deployment causes issues at a live hospital — how quickly must the system be restored and to which version?',
        why: 'If a broken release hits a hospital on surgery day, you need a tested, automated rollback process. The RTO (Recovery Time Objective) must be defined and agreed with the business.',
        priority: 'critical',
      },
      {
        id: 'Dp-05',
        text: 'Is there a phased rollout strategy — pilot 1 hospital, then 5, then 10 — or will all 10 Year 1 hospitals go live simultaneously?',
        why: 'Simultaneous go-live across 10 hospitals is extremely high-risk for a new platform. A phased rollout with a gate review after each phase is strongly recommended.',
        priority: 'high',
      },
      {
        id: 'Dp-06',
        text: 'What monitoring and alerting tools will be used in production — and who is on-call when a production alert fires at 2am during a surgery?',
        why: 'Clinical software used intraoperatively must have 24/7 monitoring with defined on-call rotations. This is an operational and staffing question that needs to be answered before go-live, not after.',
        priority: 'critical',
      },
    ],
  },
  {
    id: 'sdlc-maintenance',
    title: 'SDLC · Maintenance & Operations',
    subtitle: 'Support model, SLAs, data growth, AI model lifecycle, and long-term platform evolution',
    icon: Wrench,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    questions: [
      {
        id: 'M-01',
        text: 'What is the uptime SLA commitment to hospitals — 99.9% (8.7 hrs downtime/year) or 99.99% (52 min/year)? Is there a financial penalty for breach?',
        why: 'Each 9 in the SLA multiplies infrastructure cost. 99.99% requires active-active multi-region failover. The business must commit to a number before you design the architecture.',
        priority: 'critical',
      },
      {
        id: 'M-02',
        text: 'What is the data retention policy — how long must surgical case data, imaging, and audit logs be stored?',
        why: 'Medical records in the USA must be retained for 7–10 years. In India, 5 years. Storing 5 years of DICOM data for 100 hospitals at 500MB/case × 1,000 cases/year = 250TB. Storage cost planning is critical.',
        priority: 'high',
      },
      {
        id: 'M-03',
        text: 'How will the AI models be retrained as new case data accumulates — monthly, quarterly, or event-triggered? Who approves a model version for production?',
        why: 'Without a defined model lifecycle process, continuous learning becomes continuous risk. Model governance (versioning, approval, rollback) must be designed into the MLOps pipeline.',
        priority: 'high',
      },
      {
        id: 'M-04',
        text: 'What is the support model for hospitals post-deployment — a dedicated customer success manager, a shared support portal, or tiered support levels?',
        why: 'The budget for customer success in Year 1 is roughly $55K per hospital annually — about one engineer. Is this realistic for the expected support volume?',
        priority: 'high',
      },
      {
        id: 'M-05',
        text: 'How will the platform handle feature requests from hospitals — a product backlog, direct customization, or a standard release cycle?',
        why: 'Without a clear policy, hospitals will expect custom features included in their license fee. A feature request governance process protects the engineering roadmap from fragmentation.',
        priority: 'medium',
      },
      {
        id: 'M-06',
        text: 'What is the process for handling a reported adverse event where the AI planning output may have contributed to a surgical complication?',
        why: 'Audit logs, model version tracking, and case data preservation must be in place before go-live so that any adverse event can be fully reconstructed.',
        priority: 'critical',
      },
    ],
  },
  {
    id: 'sdlc-security',
    title: 'SDLC · Security & Regulatory Compliance',
    subtitle: 'HIPAA, FDA SaMD, data protection laws, access control, and audit requirements',
    icon: Shield,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    questions: [
      {
        id: 'S-01',
        text: 'Has a HIPAA Business Associate Agreement (BAA) template been prepared for USA hospital contracts? What PHI (Protected Health Information) will the platform process?',
        why: 'HIPAA compliance is not optional in the USA. Every piece of patient data the platform touches must be classified and protected. BAA must be signed before any pilot data is collected.',
        priority: 'critical',
      },
      {
        id: 'S-02',
        text: 'What authentication mechanism is required — username/password, SSO (SAML/OAuth with hospital identity providers), or MFA?',
        why: 'Hospitals use Active Directory / Azure AD. If your platform does not support SAML-based SSO, IT departments will reject it. This must be built into the auth layer from Day 1, not added later.',
        priority: 'critical',
      },
      {
        id: 'S-03',
        text: 'What is the encryption standard required for data at rest and in transit — AES-256, TLS 1.3? Are there specific key management requirements (customer-managed keys)?',
        why: 'Some enterprise hospitals require customer-managed encryption keys (CMEK) so they control their data. This adds significant complexity to the key management architecture.',
        priority: 'high',
      },
      {
        id: 'S-04',
        text: 'What security certifications must be achieved before the first hospital deployment — SOC 2 Type II, HITRUST, ISO 27001?',
        why: 'SOC 2 Type II takes 6–12 months to achieve after implementation. If the first hospital deployment is in 12 months, certification work must start immediately in parallel with development.',
        priority: 'critical',
      },
      {
        id: 'S-05',
        text: 'What are the audit log requirements — which user actions must be logged, what is the tamper-proof storage mechanism, and how long must logs be retained?',
        why: 'FDA\'s 21 CFR Part 11 requires electronic records and audit trails for regulated software. Every user action that affects clinical data must be logged with timestamp, user ID, and before/after values.',
        priority: 'high',
      },
      {
        id: 'S-06',
        text: 'How will the platform handle a scenario where a hospital staff member\'s account is compromised — forced session invalidation, IP-based restrictions, anomaly detection?',
        why: 'A compromised account with surgeon-level access could alter planned trajectories. Account compromise response procedures and technical controls need to be designed upfront.',
        priority: 'high',
      },
      {
        id: 'S-07',
        text: 'For India, what are the requirements under the Digital Personal Data Protection (DPDP) Act 2023 — consent mechanisms, data principal rights (access, erasure)?',
        why: 'India\'s new data protection law requires explicit consent for health data processing, and patients have the right to request deletion. This impacts your data model and requires a consent management module.',
        priority: 'high',
      },
      {
        id: 'S-08',
        text: 'Will there be a third-party security audit or penetration test required before each major release or just before the initial go-live?',
        why: 'Annual pentests are the minimum for healthcare software; some enterprise hospital groups require it before every major version.',
        priority: 'medium',
      },
    ],
  },
]

const priorityColors: Record<Question['priority'], string> = {
  critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  high: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  low: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
}

export default function SpineQuestions() {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<Set<string>>(new Set(sections.map(s => s.id)))
  const [whyOpen, setWhyOpen] = useState<Set<string>>(new Set())

  const toggleCheck = (id: string) => {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleSection = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleWhy = (id: string) => {
    setWhyOpen(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0)
  const checkedCount = checked.size
  const criticalTotal = sections.reduce(
    (sum, s) => sum + s.questions.filter(q => q.priority === 'critical').length, 0
  )
  const criticalChecked = sections.reduce(
    (sum, s) => sum + s.questions.filter(q => q.priority === 'critical' && checked.has(q.id)).length, 0
  )
  const highPriorityTotal = sections.reduce(
    (sum, s) => sum + s.questions.filter(q => q.priority === 'high' || q.priority === 'critical').length, 0
  )
  const highPriorityChecked = sections.reduce(
    (sum, s) => sum + s.questions.filter(q => (q.priority === 'high' || q.priority === 'critical') && checked.has(q.id)).length, 0
  )

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-900 p-6 transition-colors">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
            <ClipboardList className="w-6 h-6 text-cyan-700 dark:text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">Spine Platform — Question Bank</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">AI Integration (Priority 3) + Full SDLC Business Questions · {totalQuestions} questions across {sections.length} sections</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Questions covered</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{checkedCount} / {totalQuestions}</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-3">
            <div
              className="bg-cyan-500 h-2 rounded-full transition-all duration-300 shadow-sm shadow-cyan-500/20"
              style={{ width: `${totalQuestions ? (checkedCount / totalQuestions) * 100 : 0}%` }}
            />
          </div>
          <div className="flex gap-6 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              Critical: {criticalChecked}/{criticalTotal} covered
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />
              High/Critical: {highPriorityChecked}/{highPriorityTotal} covered
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
              Total: {checkedCount}/{totalQuestions} covered
            </span>
          </div>
        </div>

        {/* Context banner */}
        <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/30 rounded-lg flex items-start gap-2 transition-colors">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong className="dark:text-amber-100">Meeting context:</strong> Customer wants vertebra labelling with classic AI + model training.
            Open question: who owns the model training lifecycle — external team (us) or internal team provides data infrastructure?
            Resolve this before any sprint commitment. SDLC sections (Requirements → Security) cover the full platform build questionnaire.
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {sections.map(section => {
          const Icon = section.icon
          const isOpen = expanded.has(section.id)
          const sectionChecked = section.questions.filter(q => checked.has(q.id)).length
          const sectionTotal = section.questions.length

          // Derive dark mode colors from light mode classes
          const colorBase = section.color.split('-')[1] // e.g. rose
          const darkBorder = `dark:border-slate-700`
          const darkText = `dark:text-${colorBase}-400`
          const darkHeaderBg = `dark:bg-slate-900/50`

          return (
            <div key={section.id} className={`bg-white dark:bg-slate-800/50 rounded-xl border ${section.borderColor} ${darkBorder} shadow-sm overflow-hidden transition-all duration-300`}>
              {/* Section header */}
              <button
                onClick={() => toggleSection(section.id)}
                className={`w-full flex items-center gap-3 px-5 py-4 ${section.bgColor} ${darkHeaderBg} hover:bg-opacity-80 dark:hover:bg-slate-800/80 transition-all cursor-pointer`}
              >
                <Icon className={`w-5 h-5 ${section.color} ${darkText} flex-shrink-0 transition-colors`} />
                <div className="flex-1 text-left">
                  <div className="font-semibold text-slate-800 dark:text-white transition-colors">{section.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{section.subtitle}</div>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm ${
                  sectionChecked === sectionTotal 
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                    : 'bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                }`}>
                  {sectionChecked}/{sectionTotal}
                </span>
                {isOpen ? <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />}
              </button>

              {/* Questions */}
              {isOpen && (
                <ul className="divide-y divide-slate-100 dark:divide-slate-700 transition-colors">
                  {section.questions.map((q, idx) => {
                    const isChecked = checked.has(q.id)
                    const isWhyOpen = whyOpen.has(q.id)
                    return (
                      <li key={q.id} className={`px-5 py-3 transition-colors ${isChecked ? 'bg-slate-50 dark:bg-slate-900/50' : 'hover:bg-slate-50/50 dark:hover:bg-slate-700/30'}`}>
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleCheck(q.id)}
                            className="mt-0.5 flex-shrink-0 text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                            title={isChecked ? 'Mark as not covered' : 'Mark as covered'}
                          >
                            {isChecked
                              ? <CheckSquare className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                              : <Square className="w-5 h-5" />
                            }
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-2">
                              <span className="text-xs text-slate-400 dark:text-slate-500 font-mono w-5 flex-shrink-0 mt-0.5">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <p className={`text-sm leading-relaxed transition-colors ${isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}>
                                {q.text}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 mt-1.5 ml-7">
                              <span className={`text-xs px-2 py-0.5 rounded-full font-bold shadow-sm transition-colors ${priorityColors[q.priority]}`}>
                                {q.priority}
                              </span>
                              {q.why && (
                                <button
                                  onClick={() => toggleWhy(q.id)}
                                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                                >
                                  <HelpCircle className="w-3 h-3" />
                                  {isWhyOpen ? 'hide rationale' : 'why ask this?'}
                                </button>
                              )}
                            </div>

                            {q.why && isWhyOpen && (
                              <div className="ml-7 mt-2 p-3 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-100 dark:border-cyan-900/40 rounded-lg animate-in fade-in duration-300">
                                <p className="text-xs text-cyan-800 dark:text-cyan-300 leading-relaxed">
                                  <strong className="dark:text-cyan-200">Rationale:</strong> {q.why}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer reminder */}
      <div className="mt-6 p-6 bg-slate-800 dark:bg-slate-950/50 rounded-2xl text-white border border-slate-700 dark:border-slate-800 transition-colors">
        <div className="flex items-center gap-2 mb-3">
          <Layers3 className="w-5 h-5 text-cyan-400" />
          <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Key ownership decision to resolve in this meeting</span>
        </div>
        <p className="text-sm text-slate-300 dark:text-slate-400 leading-relaxed font-medium">
          <strong className="text-white dark:text-slate-200 underline decoration-cyan-500/50">Model Training Lifecycle:</strong> Will the external team (your team) handle the
          full training pipeline end-to-end, or will the internal team provide the data infrastructure and you provide
          the model architecture + training scripts? This decision blocks sprint planning for the 3D Reconstruction
          and AI Auto-Selection modules. Aim to leave the meeting with a signed-off RACI for this.
        </p>
        <div className="mt-6 grid grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-slate-700/50 dark:bg-slate-900/50 rounded-xl border border-slate-600/30 dark:border-slate-800 shadow-inner group hover:border-cyan-500/30 transition-all">
            <div className="font-black text-2xl text-cyan-400 group-hover:scale-110 transition-transform">{totalQuestions}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Total questions</div>
          </div>
          <div className="p-3 bg-slate-700/50 dark:bg-slate-900/50 rounded-xl border border-slate-600/30 dark:border-slate-800 shadow-inner group hover:border-red-500/30 transition-all">
            <div className="font-black text-2xl text-red-400 group-hover:scale-110 transition-transform">{criticalTotal}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Critical priority</div>
          </div>
          <div className="p-3 bg-slate-700/50 dark:bg-slate-900/50 rounded-xl border border-slate-600/30 dark:border-slate-800 shadow-inner group hover:border-rose-500/30 transition-all">
            <div className="font-black text-2xl text-rose-400 group-hover:scale-110 transition-transform">{highPriorityTotal}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">High/Critical</div>
          </div>
          <div className="p-3 bg-slate-700/50 dark:bg-slate-900/50 rounded-xl border border-slate-600/30 dark:border-slate-800 shadow-inner group hover:border-emerald-500/30 transition-all">
            <div className="font-black text-2xl text-emerald-400 group-hover:scale-110 transition-transform">{checkedCount}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Covered so far</div>
          </div>
        </div>
      </div>
    </div>
  )
}
