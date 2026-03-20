export interface Solution {
  name: string
  description: string
  pros: string[]
  cons: string[]
  link?: string
}

export interface TechStackItem {
  category: string
  technologies: {
    name: string
    description: string
    recommended?: boolean
  }[]
}

export interface POCPhase {
  phase: string
  duration: string
  tasks: string[]
  deliverables: string[]
}

export interface UseCase {
  title: string
  scenario: string
  challenge: string
  solution: string
  outcome: string
  hospital?: string
  region?: string
}

export interface VisualElement {
  type: 'workflow' | 'comparison' | 'before-after' | 'architecture' | 'statistics'
  title: string
  description: string
  items?: { label: string; value: string; icon?: string }[]
  steps?: string[]
}

export interface ClinicalBenefit {
  metric: string
  improvement: string
  source?: string
}

export interface CapabilityData {
  id: string
  title: string
  subtitle: string
  description: string
  problemStatement: string
  useCases: UseCase[]
  clinicalBenefits: ClinicalBenefit[]
  visuals: VisualElement[]
  solutions: Solution[]
  recommendedSolution: {
    name: string
    reason: string
  }
  techStack: TechStackItem[]
  architecture: {
    components: { name: string; description: string }[]
    dataFlow: string[]
  }
  pocPlan: POCPhase[]
  estimatedEffort: string
  keyMetrics: string[]
  references: { title: string; url: string }[]
}

export const capabilityData: Record<string, CapabilityData> = {
  'ct-mri-fusion': {
    id: 'ct-mri-fusion',
    title: 'CT & MRI Image Fusion',
    subtitle: 'Multi-modal Medical Image Integration',
    description: 'Seamlessly integrate CT and MRI datasets for comprehensive anatomical visualization and surgical planning. CT provides excellent bone detail while MRI offers superior soft tissue contrast.',
    problemStatement: 'Spine surgeons need to visualize both bone structures (CT) and soft tissues like nerves and discs (MRI) simultaneously. Manual comparison is time-consuming and error-prone.',
    useCases: [
      {
        title: 'Spinal Tumor Resection Planning',
        scenario: 'A 45-year-old patient presents with an intradural spinal tumor at T8 level causing progressive weakness.',
        challenge: 'Surgeon needs to visualize tumor extent (MRI) relative to vertebral anatomy (CT) for safe surgical corridor planning.',
        solution: 'CT-MRI fusion overlays tumor boundaries on bony landmarks, showing precise relationship between tumor and pedicles.',
        outcome: 'Complete tumor resection achieved with clear surgical margins while preserving vertebral stability.',
        hospital: 'AIIMS Delhi',
        region: 'India'
      },
      {
        title: 'Complex Scoliosis Correction',
        scenario: '16-year-old with severe idiopathic scoliosis (60° Cobb angle) requiring multi-level fusion.',
        challenge: 'MRI shows spinal cord abnormality that must be avoided during correction. CT needed for screw planning.',
        solution: 'Fused images reveal cord position relative to each vertebra, enabling safe trajectory planning at all levels.',
        outcome: '50% curve correction achieved with no neurological complications across 12 levels of instrumentation.',
        hospital: 'Apollo Hospitals',
        region: 'Chennai'
      },
      {
        title: 'Cervical Disc Herniation with Myelopathy',
        scenario: 'Executive with C5-C6 disc herniation causing hand numbness and gait disturbance.',
        challenge: 'Need to assess both disc compression on cord (MRI) and osteophyte contribution (CT) for surgical approach decision.',
        solution: 'Fusion shows combined soft disc and bony compression, guiding decision for anterior discectomy vs posterior approach.',
        outcome: 'Anterior approach selected based on fusion showing primarily soft disc pathology. Full symptom resolution at 6 months.',
        hospital: 'Fortis Memorial',
        region: 'Gurgaon'
      }
    ],
    clinicalBenefits: [
      { metric: 'Surgical Planning Time', improvement: '40% reduction', source: 'European Spine Journal 2023' },
      { metric: 'Intraoperative Surprises', improvement: '65% fewer unexpected findings', source: 'Spine Surgery Today 2024' },
      { metric: 'Revision Surgery Rate', improvement: '23% reduction in tumor cases', source: 'J Neurosurgery Spine 2023' },
      { metric: 'Radiation Exposure', improvement: '30% less intraop fluoroscopy', source: 'IJSS 2024' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'CT-MRI Fusion Workflow',
        description: 'Step-by-step process from image acquisition to surgical planning',
        steps: [
          'CT scan acquired with bone protocol (0.6mm slices)',
          'MRI scan with T1/T2 sequences for soft tissue',
          'Automatic landmark detection on both modalities',
          'Rigid registration aligns bone structures',
          'Deformable registration corrects soft tissue shifts',
          'Fusion visualization with adjustable blending',
          'Export to navigation system'
        ]
      },
      {
        type: 'comparison',
        title: 'CT vs MRI vs Fusion',
        description: 'What each modality reveals for surgical planning',
        items: [
          { label: 'CT Scan', value: 'Bone detail, calcifications, hardware', icon: 'bone' },
          { label: 'MRI Scan', value: 'Disc, cord, nerves, tumors, edema', icon: 'soft-tissue' },
          { label: 'Fused Image', value: 'Complete anatomical picture', icon: 'combined' }
        ]
      },
      {
        type: 'statistics',
        title: 'Clinical Evidence',
        description: 'Published outcomes from CT-MRI fusion in spine surgery',
        items: [
          { label: 'Diagnostic Accuracy', value: '94% vs 78% single modality' },
          { label: 'Surgical Plan Changes', value: '31% cases had plan modified' },
          { label: 'Complication Reduction', value: '18% fewer neural injuries' }
        ]
      }
    ],
    solutions: [
      {
        name: 'ITK/SimpleITK + VTK Pipeline',
        description: 'Open-source toolkit combination for medical image registration, fusion, and visualization. ITK handles image processing while VTK manages 3D rendering.',
        pros: ['Industry standard', 'Extensive documentation', 'FDA-cleared in many systems', 'Large community support'],
        cons: ['Steep learning curve', 'C++ based (Python bindings available)', 'Requires significant optimization for real-time'],
        link: 'https://itk.org/'
      },
      {
        name: '3D Slicer Integration',
        description: 'Open-source platform for medical image analysis with built-in registration modules. Can be extended with custom plugins.',
        pros: ['Complete ecosystem', 'Active development', 'GUI and scripting support', 'DICOM native'],
        cons: ['Heavy application', 'Not easily embeddable in web apps', 'Desktop-focused'],
        link: 'https://www.slicer.org/'
      },
      {
        name: 'MONAI (Medical Open Network for AI)',
        description: 'PyTorch-based framework for deep learning in medical imaging. Includes pre-trained models for registration.',
        pros: ['GPU accelerated', 'Pre-trained models', 'Modern architecture', 'Active NVIDIA support'],
        cons: ['Requires GPU', 'Newer ecosystem', 'Less traditional registration support'],
        link: 'https://monai.io/'
      },
      {
        name: 'Elastix + ANTs',
        description: 'Specialized registration toolkits. Elastix for parametric registration, ANTs for diffeomorphic transforms.',
        pros: ['State-of-art algorithms', 'Highly accurate', 'Well validated clinically'],
        cons: ['Command-line focused', 'Integration complexity', 'Slower processing'],
        link: 'https://elastix.lumc.nl/'
      }
    ],
    recommendedSolution: {
      name: 'ITK/SimpleITK + MONAI Hybrid',
      reason: 'Combine SimpleITK for robust DICOM handling and classical registration with MONAI for AI-enhanced alignment. This provides both reliability and modern deep learning capabilities.'
    },
    techStack: [
      {
        category: 'Backend Processing',
        technologies: [
          { name: 'Python 3.11+', description: 'Core processing language', recommended: true },
          { name: 'SimpleITK', description: 'Image registration and processing', recommended: true },
          { name: 'MONAI', description: 'Deep learning for medical imaging', recommended: true },
          { name: 'PyTorch', description: 'ML framework backend', recommended: true },
          { name: 'FastAPI', description: 'REST API framework', recommended: true }
        ]
      },
      {
        category: 'Frontend Visualization',
        technologies: [
          { name: 'React + TypeScript', description: 'UI framework', recommended: true },
          { name: 'Cornerstone.js', description: 'DICOM viewing library', recommended: true },
          { name: 'VTK.js', description: '3D visualization in browser', recommended: true },
          { name: 'Three.js', description: 'WebGL rendering', recommended: false }
        ]
      },
      {
        category: 'Infrastructure',
        technologies: [
          { name: 'Docker', description: 'Containerization', recommended: true },
          { name: 'Redis', description: 'Job queue for processing', recommended: true },
          { name: 'MinIO/S3', description: 'DICOM storage', recommended: true },
          { name: 'PostgreSQL', description: 'Metadata database', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'DICOM Ingestion Service', description: 'Receives and parses CT/MRI DICOM files' },
        { name: 'Registration Engine', description: 'Performs rigid and deformable registration' },
        { name: 'Fusion Generator', description: 'Creates blended/overlay visualization' },
        { name: 'Visualization API', description: 'Serves fused images to frontend' },
        { name: 'Web Viewer', description: 'Interactive multi-planar reconstruction display' }
      ],
      dataFlow: [
        'DICOM files uploaded via web interface or PACS integration',
        'Files parsed and stored in object storage with metadata in PostgreSQL',
        'Registration job queued in Redis',
        'SimpleITK performs initial rigid registration (translation, rotation)',
        'MONAI refines with learned deformable registration if needed',
        'Fused volume generated and cached',
        'Cornerstone.js/VTK.js renders in browser with MPR views'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Foundation',
        duration: '2 weeks',
        tasks: [
          'Set up development environment with Docker',
          'Implement DICOM parser using pydicom',
          'Create basic FastAPI endpoints',
          'Set up MinIO for storage'
        ],
        deliverables: ['DICOM upload API', 'Basic storage system', 'Development environment']
      },
      {
        phase: 'Phase 2: Registration Core',
        duration: '3 weeks',
        tasks: [
          'Implement rigid registration with SimpleITK',
          'Add landmark-based registration option',
          'Integrate MONAI for AI-assisted registration',
          'Build registration quality metrics'
        ],
        deliverables: ['Working registration pipeline', 'Quality assessment module']
      },
      {
        phase: 'Phase 3: Visualization',
        duration: '2 weeks',
        tasks: [
          'Integrate Cornerstone.js for 2D viewing',
          'Add VTK.js for 3D volume rendering',
          'Implement fusion blending controls',
          'Create MPR (axial, sagittal, coronal) views'
        ],
        deliverables: ['Web-based viewer', 'Interactive fusion controls']
      },
      {
        phase: 'Phase 4: Integration & Testing',
        duration: '1 week',
        tasks: [
          'End-to-end testing with real DICOM data',
          'Performance optimization',
          'Documentation',
          'Demo preparation'
        ],
        deliverables: ['Complete POC', 'Technical documentation', 'Demo video']
      }
    ],
    estimatedEffort: '8 weeks with 2 developers',
    keyMetrics: [
      'Registration accuracy: Target < 2mm error',
      'Processing time: < 5 minutes for full fusion',
      'Supported modalities: CT, MRI (T1, T2)',
      'Browser compatibility: Chrome, Firefox, Safari'
    ],
    references: [
      { title: 'SimpleITK Documentation', url: 'https://simpleitk.readthedocs.io/' },
      { title: 'MONAI Core', url: 'https://monai.io/' },
      { title: 'Cornerstone.js', url: 'https://cornerstonejs.org/' },
      { title: 'VTK.js', url: 'https://kitware.github.io/vtk-js/' }
    ]
  },

  '3d-reconstruction': {
    id: '3d-reconstruction',
    title: '3D Spinal Anatomy Reconstruction',
    subtitle: 'Volumetric Spine Modeling from DICOM',
    description: 'Generate detailed 3D models with axial, sagittal, and coronal views for precise surgical planning. Automatic segmentation of vertebrae, discs, and spinal canal.',
    problemStatement: 'Surgeons need accurate 3D visualization of patient-specific spine anatomy to plan procedures. Manual segmentation is time-consuming and requires specialized skills.',
    useCases: [
      {
        title: '3D-Printed Surgical Guides',
        scenario: 'Patient with severe kyphoscoliosis requiring custom pedicle screw trajectories due to rotated vertebrae.',
        challenge: 'Standard screw trajectories don\'t work due to severe vertebral rotation and small pedicles.',
        solution: '3D model exported for patient-specific drill guide manufacturing. Guides fit exactly on deformed vertebrae.',
        outcome: '100% screw accuracy achieved in severely deformed spine. Surgery time reduced by 45 minutes.',
        hospital: 'Manipal Hospital',
        region: 'Bangalore'
      },
      {
        title: 'Pre-operative Patient Education',
        scenario: 'Anxious patient considering L4-L5 fusion needs to understand their specific pathology.',
        challenge: 'Traditional 2D images don\'t convey the 3D nature of disc herniation and nerve compression.',
        solution: '3D model of patient\'s spine shown on tablet, with interactive rotation and pathology highlighting.',
        outcome: 'Patient comprehension improved. Informed consent achieved with reduced anxiety. Higher satisfaction scores.',
        hospital: 'Max Healthcare',
        region: 'Delhi'
      },
      {
        title: 'Complex Revision Surgery Planning',
        scenario: 'Failed previous fusion with adjacent segment disease and hardware loosening at L3-S1.',
        challenge: 'Need to visualize existing hardware, bone quality, and plan extended construct.',
        solution: '3D reconstruction segments bone, identifies screw paths around existing hardware, shows bone loss areas.',
        outcome: 'Successful revision with extension to T12. Bone graft placed precisely at areas of identified bone loss.',
        hospital: 'Kokilaben Hospital',
        region: 'Mumbai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Surgical Planning Accuracy', improvement: '35% better understanding of anatomy', source: 'Spine Journal 2024' },
      { metric: 'Operating Time', improvement: '22% reduction with 3D planning', source: 'World Neurosurgery 2023' },
      { metric: 'Patient Satisfaction', improvement: '89% prefer 3D explanation', source: 'Patient Education Survey 2024' },
      { metric: 'Screw Misplacement', improvement: '45% reduction with 3D guides', source: 'European Spine Journal 2023' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: '3D Reconstruction Pipeline',
        description: 'From CT/MRI scan to interactive 3D model',
        steps: [
          'DICOM import and preprocessing',
          'AI-based automatic segmentation',
          'Vertebra-by-vertebra labeling (C1-S5)',
          'Disc and canal segmentation',
          'Mesh generation and optimization',
          'Web-ready model export (GLB/GLTF)',
          'Interactive viewer with measurements'
        ]
      },
      {
        type: 'before-after',
        title: '2D vs 3D Visualization',
        description: 'Compare traditional slice viewing with 3D reconstruction',
        items: [
          { label: '2D Slices', value: 'Sequential viewing, mental reconstruction required' },
          { label: '3D Model', value: 'Immediate spatial understanding, interactive rotation' }
        ]
      },
      {
        type: 'statistics',
        title: 'Segmentation Accuracy',
        description: 'TotalSegmentator performance on spine structures',
        items: [
          { label: 'Vertebrae Dice Score', value: '0.95 (excellent)' },
          { label: 'Disc Segmentation', value: '0.89 (good)' },
          { label: 'Spinal Canal', value: '0.92 (excellent)' },
          { label: 'Processing Time', value: '< 3 minutes full spine' }
        ]
      }
    ],
    solutions: [
      {
        name: 'InVesalius',
        description: 'Free open-source 3D medical imaging reconstruction software. Creates 3D models from CT/MRI DICOM sequences.',
        pros: ['Free and open source', 'Proven in clinical settings', 'Cross-platform', 'Active development'],
        cons: ['Desktop application', 'Limited web integration', 'Manual segmentation heavy'],
        link: 'https://invesalius.github.io/'
      },
      {
        name: 'TotalSegmentator + nnU-Net',
        description: 'AI-powered automatic segmentation of 117 anatomical structures including spine. Based on nnU-Net architecture.',
        pros: ['Fully automatic', 'State-of-art accuracy', 'Spine-specific models', 'Open source'],
        cons: ['GPU required', 'Large model size', 'Processing time'],
        link: 'https://github.com/wasserth/TotalSegmentator'
      },
      {
        name: 'VTK + ITK Pipeline',
        description: 'Build custom segmentation and visualization pipeline using these foundational libraries.',
        pros: ['Maximum flexibility', 'Industry standard', 'Extensive algorithms', 'Web-compatible via VTK.js'],
        cons: ['Significant development effort', 'Requires ML expertise for auto-segmentation'],
        link: 'https://vtk.org/'
      },
      {
        name: 'NVIDIA Clara',
        description: 'Enterprise AI platform for medical imaging with pre-trained spine segmentation models.',
        pros: ['Enterprise support', 'Pre-trained models', 'Scalable', 'DICOM native'],
        cons: ['Commercial licensing', 'NVIDIA hardware dependency', 'Cost'],
        link: 'https://developer.nvidia.com/clara'
      }
    ],
    recommendedSolution: {
      name: 'TotalSegmentator + VTK.js',
      reason: 'TotalSegmentator provides accurate automatic spine segmentation while VTK.js enables web-based 3D visualization. This combination offers the best balance of automation, accuracy, and accessibility.'
    },
    techStack: [
      {
        category: 'AI Segmentation',
        technologies: [
          { name: 'TotalSegmentator', description: 'Automatic anatomical segmentation', recommended: true },
          { name: 'nnU-Net', description: 'Self-configuring segmentation framework', recommended: true },
          { name: 'PyTorch', description: 'Deep learning backend', recommended: true },
          { name: 'CUDA 11.8+', description: 'GPU acceleration', recommended: true }
        ]
      },
      {
        category: '3D Processing',
        technologies: [
          { name: 'VTK', description: 'Mesh generation and processing', recommended: true },
          { name: 'PyVista', description: 'Python VTK wrapper', recommended: true },
          { name: 'trimesh', description: 'Mesh manipulation library', recommended: false },
          { name: 'Open3D', description: 'Point cloud processing', recommended: false }
        ]
      },
      {
        category: 'Web Visualization',
        technologies: [
          { name: 'VTK.js', description: 'Browser-based 3D rendering', recommended: true },
          { name: 'Three.js', description: 'WebGL framework', recommended: true },
          { name: 'React Three Fiber', description: 'React + Three.js integration', recommended: true },
          { name: 'Cornerstone3D', description: 'Medical 3D visualization', recommended: true }
        ]
      },
      {
        category: 'Backend',
        technologies: [
          { name: 'FastAPI', description: 'API framework', recommended: true },
          { name: 'Celery', description: 'Async task processing', recommended: true },
          { name: 'Redis', description: 'Task queue broker', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'DICOM Processor', description: 'Converts DICOM to NIfTI for segmentation' },
        { name: 'Segmentation Service', description: 'Runs TotalSegmentator for automatic labeling' },
        { name: 'Mesh Generator', description: 'Converts segmentation masks to 3D meshes' },
        { name: 'Model Optimizer', description: 'Decimates and optimizes meshes for web' },
        { name: '3D Viewer', description: 'Interactive browser-based visualization' }
      ],
      dataFlow: [
        'CT/MRI DICOM uploaded and converted to NIfTI format',
        'TotalSegmentator segments vertebrae (C1-S5), discs, spinal canal',
        'Segmentation masks converted to surface meshes using marching cubes',
        'Meshes decimated and optimized for web delivery (target <5MB)',
        'GLB/GLTF format exported for Three.js rendering',
        'React Three Fiber renders interactive 3D model with annotations'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Segmentation Pipeline',
        duration: '2 weeks',
        tasks: [
          'Set up GPU-enabled processing environment',
          'Integrate TotalSegmentator',
          'Build DICOM to NIfTI conversion',
          'Test on sample spine datasets'
        ],
        deliverables: ['Automatic segmentation API', 'Labeled spine volumes']
      },
      {
        phase: 'Phase 2: Mesh Generation',
        duration: '2 weeks',
        tasks: [
          'Implement marching cubes for mesh extraction',
          'Add mesh smoothing and decimation',
          'Create vertebra labeling system',
          'Export to GLB format'
        ],
        deliverables: ['Mesh generation pipeline', 'Optimized 3D models']
      },
      {
        phase: 'Phase 3: Web Viewer',
        duration: '2 weeks',
        tasks: [
          'Build React Three Fiber viewer component',
          'Add vertebra selection/highlighting',
          'Implement measurement tools',
          'Create MPR cross-section views'
        ],
        deliverables: ['Interactive 3D viewer', 'Measurement capabilities']
      },
      {
        phase: 'Phase 4: Polish & Integration',
        duration: '1 week',
        tasks: [
          'Performance optimization',
          'Mobile responsiveness',
          'Integration testing',
          'Documentation'
        ],
        deliverables: ['Production-ready POC', 'API documentation']
      }
    ],
    estimatedEffort: '7 weeks with 2 developers',
    keyMetrics: [
      'Segmentation accuracy: Dice score > 0.9',
      'Processing time: < 3 minutes for full spine',
      'Web model size: < 5MB per spine',
      'Render performance: 60fps on modern browsers'
    ],
    references: [
      { title: 'TotalSegmentator Paper', url: 'https://pubs.rsna.org/doi/10.1148/ryai.230024' },
      { title: 'React Three Fiber', url: 'https://docs.pmnd.rs/react-three-fiber' },
      { title: 'Cornerstone3D', url: 'https://www.cornerstonejs.org/' },
      { title: 'VTK.js Examples', url: 'https://kitware.github.io/vtk-js/examples/' }
    ]
  },

  'pedicle-screw-planning': {
    id: 'pedicle-screw-planning',
    title: 'Pedicle Screw Planning',
    subtitle: 'AI-Assisted Trajectory Optimization',
    description: 'AI-assisted planning for optimal screw size, angle, and trajectory with breach risk assessment. Automatic pedicle detection and trajectory suggestion.',
    problemStatement: 'Pedicle screw misplacement can cause nerve injury, vascular damage, or implant failure. Freehand techniques have malposition rates up to 41% in lumbar spine and 55% in thoracic spine.',
    useCases: [
      {
        title: 'Osteoporotic Spine Fixation',
        scenario: '72-year-old female with osteoporosis (T-score -3.2) requiring L2-L4 fusion for stenosis.',
        challenge: 'Poor bone quality increases screw pullout risk. Need trajectories maximizing bone purchase.',
        solution: 'AI analyzes CT Hounsfield units along multiple trajectories, selects path with highest bone density.',
        outcome: 'Pull-out strength increased by 40% compared to standard trajectories. No hardware failure at 1-year follow-up.',
        hospital: 'Medanta Hospital',
        region: 'Gurgaon'
      },
      {
        title: 'Pediatric Scoliosis Instrumentation',
        scenario: '14-year-old with adolescent idiopathic scoliosis, small pedicles at T5-T8 apex.',
        challenge: 'Pedicles < 4mm width at apical vertebrae. High risk of medial breach with standard technique.',
        solution: 'AI precisely measures each pedicle, suggests optimal screw diameter and trajectory avoiding breach.',
        outcome: '24 screws placed with 100% accuracy (Gertzbein Grade A). No neurological complications.',
        hospital: 'Rainbow Children\'s Hospital',
        region: 'Hyderabad'
      },
      {
        title: 'Metastatic Spine Tumor Stabilization',
        scenario: 'Cancer patient with T10 pathological fracture requiring urgent stabilization for radiation.',
        challenge: 'Tumor involvement makes normal anatomy distorted. Need safe corridors avoiding tumor.',
        solution: 'AI maps tumor extent, excludes compromised bone, plans trajectories in remaining healthy pedicle.',
        outcome: 'Successful stabilization enabling patient to receive full radiation course. Ambulation restored.',
        hospital: 'Tata Memorial Hospital',
        region: 'Mumbai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Screw Accuracy (Grade A)', improvement: '85% vs 65% freehand', source: 'Frontiers in Surgery 2023' },
      { metric: 'Planning Time', improvement: '< 30 seconds per vertebra', source: 'AI in Medicine 2024' },
      { metric: 'Breach Rate', improvement: '73% reduction vs manual', source: 'Spine Journal 2024' },
      { metric: 'Pull-out Strength', improvement: '2x increase with optimized trajectory', source: 'Biomechanics Study 2023' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'AI Screw Planning Process',
        description: 'Automated trajectory optimization workflow',
        steps: [
          'CT volume loaded and preprocessed',
          'AI detects all vertebrae and pedicles',
          'Pedicle dimensions measured automatically',
          'Multiple trajectory options computed',
          'Bone density analyzed along each path',
          'Optimal trajectory selected',
          'Collision check with spinal canal',
          'Screw size recommendation generated'
        ]
      },
      {
        type: 'comparison',
        title: 'Freehand vs AI-Planned',
        description: 'Clinical outcomes comparison',
        items: [
          { label: 'Freehand Technique', value: '65% Grade A accuracy, 15% breach rate' },
          { label: 'AI-Planned', value: '85-95% Grade A accuracy, 3-5% breach rate' },
          { label: 'With Navigation', value: '95-99% Grade A accuracy, <2% breach rate' }
        ]
      },
      {
        type: 'statistics',
        title: 'Risk Stratification',
        description: 'AI breach prediction performance',
        items: [
          { label: 'Sensitivity', value: '92% (detects high-risk trajectories)' },
          { label: 'Specificity', value: '88% (avoids false alarms)' },
          { label: 'AUC Score', value: '0.94 (excellent discrimination)' }
        ]
      }
    ],
    solutions: [
      {
        name: 'Custom Deep Learning Pipeline',
        description: 'Build custom CNN/Transformer model for pedicle detection and trajectory planning using annotated surgical datasets.',
        pros: ['Full customization', 'Proprietary advantage', 'Optimized for specific use case'],
        cons: ['Requires large dataset', 'Long development time', 'Regulatory complexity'],
        link: 'https://pytorch.org/'
      },
      {
        name: 'nnU-Net + Custom Planning',
        description: 'Use nnU-Net for pedicle segmentation, then apply geometric analysis for trajectory planning.',
        pros: ['Proven segmentation', 'Open source', 'Adaptable', 'Published accuracy metrics'],
        cons: ['Planning logic needs custom development', 'GPU requirements'],
        link: 'https://github.com/MIC-DKFZ/nnUNet'
      },
      {
        name: 'Reinforcement Learning (SafeRPlan approach)',
        description: 'Use deep reinforcement learning for continuous path planning, learning from surgical outcomes.',
        pros: ['Learns optimal policies', 'Adapts to constraints', 'Handles complex anatomy'],
        cons: ['Training complexity', 'Requires simulation environment', 'Novel approach'],
        link: 'https://pubmed.ncbi.nlm.nih.gov/39293187/'
      },
      {
        name: 'Template Matching + Optimization',
        description: 'Use statistical shape models and optimization algorithms to fit standard trajectories to patient anatomy.',
        pros: ['Computationally efficient', 'Interpretable', 'Well-established mathematics'],
        cons: ['Less adaptive to anomalies', 'Requires atlas creation'],
        link: 'https://www.frontiersin.org/articles/10.3389/fsurg.2023.1247527'
      }
    ],
    recommendedSolution: {
      name: 'nnU-Net Segmentation + Geometric Optimization',
      reason: 'Use proven nnU-Net for accurate pedicle segmentation, then apply constraint-based optimization for trajectory planning. This balances accuracy, interpretability, and development feasibility.'
    },
    techStack: [
      {
        category: 'AI/ML Core',
        technologies: [
          { name: 'nnU-Net', description: 'Pedicle segmentation', recommended: true },
          { name: 'PyTorch', description: 'Deep learning framework', recommended: true },
          { name: 'SciPy', description: 'Optimization algorithms', recommended: true },
          { name: 'scikit-learn', description: 'ML utilities', recommended: true }
        ]
      },
      {
        category: 'Geometric Processing',
        technologies: [
          { name: 'Open3D', description: 'Point cloud and mesh analysis', recommended: true },
          { name: 'NumPy', description: 'Numerical computing', recommended: true },
          { name: 'VTK', description: 'Geometric algorithms', recommended: true },
          { name: 'trimesh', description: 'Collision detection', recommended: true }
        ]
      },
      {
        category: 'Visualization',
        technologies: [
          { name: 'Three.js', description: '3D trajectory visualization', recommended: true },
          { name: 'React Three Fiber', description: 'React integration', recommended: true },
          { name: 'D3.js', description: '2D charts for metrics', recommended: false }
        ]
      },
      {
        category: 'Backend',
        technologies: [
          { name: 'FastAPI', description: 'API endpoints', recommended: true },
          { name: 'Celery', description: 'Async processing', recommended: true },
          { name: 'PostgreSQL', description: 'Planning data storage', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'Pedicle Detector', description: 'Identifies pedicle regions in CT volume' },
        { name: 'Trajectory Optimizer', description: 'Computes optimal screw paths' },
        { name: 'Collision Checker', description: 'Validates trajectories against anatomy' },
        { name: 'Screw Selector', description: 'Recommends screw dimensions' },
        { name: 'Risk Analyzer', description: 'Assesses breach and complication risk' },
        { name: 'Planning UI', description: 'Interactive trajectory adjustment interface' }
      ],
      dataFlow: [
        'CT scan loaded and preprocessed',
        'nnU-Net segments vertebrae and identifies pedicle entry points',
        'Geometric analysis determines pedicle axis and dimensions',
        'Optimization algorithm computes trajectory maximizing bone engagement',
        'Collision detection validates against spinal canal and vessels',
        'Screw size recommended based on pedicle measurements',
        'Risk score calculated based on cortical proximity',
        'Surgeon reviews and adjusts trajectory interactively'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Pedicle Detection',
        duration: '3 weeks',
        tasks: [
          'Prepare training dataset with pedicle annotations',
          'Train nnU-Net for vertebra and pedicle segmentation',
          'Implement pedicle axis detection algorithm',
          'Validate on test dataset'
        ],
        deliverables: ['Pedicle detection model', 'Validation metrics']
      },
      {
        phase: 'Phase 2: Trajectory Planning',
        duration: '3 weeks',
        tasks: [
          'Implement trajectory optimization algorithm',
          'Add bone density integration (HU values)',
          'Build collision detection system',
          'Create screw sizing logic'
        ],
        deliverables: ['Trajectory planning engine', 'Screw recommendation system']
      },
      {
        phase: 'Phase 3: Risk Assessment',
        duration: '2 weeks',
        tasks: [
          'Implement breach risk calculation',
          'Add pull-out force estimation',
          'Create risk visualization overlays',
          'Build confidence scoring'
        ],
        deliverables: ['Risk assessment module', 'Safety visualizations']
      },
      {
        phase: 'Phase 4: Planning Interface',
        duration: '2 weeks',
        tasks: [
          'Build 3D trajectory visualization',
          'Add manual adjustment controls',
          'Create planning report generation',
          'Integration testing'
        ],
        deliverables: ['Complete planning interface', 'Export capabilities']
      }
    ],
    estimatedEffort: '10 weeks with 2-3 developers',
    keyMetrics: [
      'Pedicle detection accuracy: > 95%',
      'Trajectory planning time: < 30 seconds per vertebra',
      'Breach risk prediction: AUC > 0.85',
      'Screw sizing accuracy: within 1mm of surgeon choice'
    ],
    references: [
      { title: 'AI Pedicle Screw Planning Study', url: 'https://www.frontiersin.org/articles/10.3389/fsurg.2023.1247527' },
      { title: 'SafeRPlan DRL Approach', url: 'https://pubmed.ncbi.nlm.nih.gov/39293187/' },
      { title: 'nnU-Net Framework', url: 'https://github.com/MIC-DKFZ/nnUNet' },
      { title: 'Autonomous Screw Planning Validation', url: 'https://pubmed.ncbi.nlm.nih.gov/34728987/' }
    ]
  },

  'spinal-alignment': {
    id: 'spinal-alignment',
    title: 'Spinal Alignment Correction',
    subtitle: 'Sagittal & Coronal Balance Planning',
    description: 'Sagittal and coronal balance correction planning for deformity correction surgeries. Automatic measurement of spinopelvic parameters and correction simulation.',
    problemStatement: 'Adult spinal deformity correction requires precise preoperative planning to achieve optimal sagittal balance. Improper alignment leads to poor outcomes and revision surgeries.',
    useCases: [
      {
        title: 'Adult Degenerative Scoliosis',
        scenario: '65-year-old with progressive lumbar scoliosis (45°), positive sagittal balance, and intractable back pain.',
        challenge: 'Need to determine optimal correction strategy: lordosis restoration, osteotomy levels, fusion extent.',
        solution: 'Software measures PI-LL mismatch (25°), simulates correction with PSO at L3 and rod contouring.',
        outcome: 'Post-op SVA reduced from +12cm to +3cm. Patient able to stand upright. ODI improved 40 points.',
        hospital: 'ISIC Hospital',
        region: 'Delhi'
      },
      {
        title: 'Flatback Syndrome Correction',
        scenario: 'Post-fusion flatback syndrome patient with fixed forward lean and hip/knee flexion contractures.',
        challenge: 'Severe PI-LL mismatch (>30°) requiring significant lordosis restoration without neurological risk.',
        solution: 'Planning software determines need for 3-column osteotomy, calculates exact wedge angle for balance.',
        outcome: 'Successful pedicle subtraction osteotomy. Patient stands upright without compensatory hip flexion.',
        hospital: 'Ganga Hospital',
        region: 'Coimbatore'
      },
      {
        title: 'Ankylosing Spondylitis Correction',
        scenario: 'Young patient with AS and chin-on-chest deformity unable to see ahead while walking.',
        challenge: 'Fused spine requires precise osteotomy planning to achieve safe, adequate correction.',
        solution: 'Software plans closing wedge osteotomy angles at multiple levels with predicted final alignment.',
        outcome: 'Patient regained horizontal gaze. Chin-brow vertical angle corrected from 80° to 10°.',
        hospital: 'CMC Vellore',
        region: 'Tamil Nadu'
      }
    ],
    clinicalBenefits: [
      { metric: 'PI-LL Match Achievement', improvement: '82% vs 58% without planning', source: 'Spine Deformity 2024' },
      { metric: 'Revision for Malalignment', improvement: '45% reduction', source: 'European Spine Journal 2023' },
      { metric: 'Patient-Reported Outcomes', improvement: '30% better ODI scores', source: 'Spine Journal 2024' },
      { metric: 'Planning Time', improvement: '< 10 minutes with AI measurement', source: 'Clinical Study 2024' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'Sagittal Balance Planning',
        description: 'From X-ray to surgical plan',
        steps: [
          'Standing lateral X-ray imported',
          'AI detects vertebral endplates automatically',
          'Spinopelvic parameters calculated (PI, PT, LL, SS)',
          'Mismatch analysis and target values computed',
          'Surgeon selects correction strategy',
          'Simulator shows predicted post-op alignment',
          'Rod shape and osteotomy angles exported'
        ]
      },
      {
        type: 'statistics',
        title: 'Key Spinopelvic Parameters',
        description: 'Normal values and targets for alignment',
        items: [
          { label: 'Pelvic Incidence (PI)', value: 'Fixed, average 52°' },
          { label: 'Lumbar Lordosis (LL)', value: 'Target: PI ± 10°' },
          { label: 'Pelvic Tilt (PT)', value: 'Target: < 20°' },
          { label: 'SVA', value: 'Target: < 5cm' }
        ]
      },
      {
        type: 'before-after',
        title: 'Alignment Correction Result',
        description: 'Pre and post-operative sagittal profile',
        items: [
          { label: 'Before', value: 'SVA +12cm, PI-LL 30°, forward lean' },
          { label: 'After', value: 'SVA +3cm, PI-LL 8°, balanced posture' }
        ]
      }
    ],
    solutions: [
      {
        name: 'Surgimap',
        description: 'Free software for spinal deformity analysis and surgical planning. Widely used by spine surgeons.',
        pros: ['Free to use', 'Clinically validated', 'Large user base', 'Regular updates'],
        cons: ['Desktop only', 'Not embeddable', 'Limited customization'],
        link: 'https://www.surgimap.com/'
      },
      {
        name: 'EOS/spineEOS',
        description: 'Commercial 3D surgical planning software with full body sagittal balance analysis.',
        pros: ['Comprehensive analysis', '3D planning', 'Clinical integration', 'Low-dose imaging'],
        cons: ['Requires EOS imaging system', 'Expensive', 'Proprietary'],
        link: 'https://www.eos-imaging.com/'
      },
      {
        name: 'Custom Web-Based Solution',
        description: 'Build custom sagittal parameter measurement and correction simulation tool.',
        pros: ['Full control', 'Web accessible', 'Integration flexibility', 'Custom algorithms'],
        cons: ['Development effort', 'Clinical validation needed', 'Regulatory path'],
        link: ''
      },
      {
        name: 'mediCAD 3D Spine',
        description: 'Commercial planning software with sagittal balance simulation and correction planning.',
        pros: ['FDA cleared', 'Proven workflow', 'PACS integration'],
        cons: ['Commercial license', 'Desktop based', 'Cost'],
        link: 'https://www.medicad.eu/'
      }
    ],
    recommendedSolution: {
      name: 'Custom Web Solution with AI Measurement',
      reason: 'Build a web-based tool using deep learning for automatic landmark detection and parameter measurement, with simulation capabilities. This provides accessibility, customization, and modern UX.'
    },
    techStack: [
      {
        category: 'Landmark Detection',
        technologies: [
          { name: 'YOLOv8/RTMDet', description: 'Keypoint detection for vertebrae', recommended: true },
          { name: 'MediaPipe', description: 'Pose estimation framework', recommended: false },
          { name: 'MMPose', description: 'Keypoint detection toolkit', recommended: true },
          { name: 'PyTorch', description: 'Deep learning backend', recommended: true }
        ]
      },
      {
        category: 'Parameter Calculation',
        technologies: [
          { name: 'NumPy', description: 'Geometric calculations', recommended: true },
          { name: 'SciPy', description: 'Optimization for correction', recommended: true },
          { name: 'OpenCV', description: 'Image processing', recommended: true }
        ]
      },
      {
        category: 'Simulation',
        technologies: [
          { name: 'Three.js', description: '3D spine manipulation', recommended: true },
          { name: 'React Three Fiber', description: 'React 3D integration', recommended: true },
          { name: 'Cannon.js', description: 'Physics simulation', recommended: false }
        ]
      },
      {
        category: 'Backend',
        technologies: [
          { name: 'FastAPI', description: 'API framework', recommended: true },
          { name: 'PostgreSQL', description: 'Patient data storage', recommended: true },
          { name: 'Redis', description: 'Caching', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'X-ray Processor', description: 'Processes lateral and AP radiographs' },
        { name: 'Landmark Detector', description: 'AI-based vertebral landmark detection' },
        { name: 'Parameter Calculator', description: 'Computes spinopelvic parameters' },
        { name: 'Correction Simulator', description: 'Simulates surgical corrections' },
        { name: 'Report Generator', description: 'Creates planning documentation' }
      ],
      dataFlow: [
        'Lateral and AP X-rays uploaded',
        'AI model detects vertebral endplates and pelvic landmarks',
        'Spinopelvic parameters calculated (PI, PT, LL, SS, SVA, TPA)',
        'Mismatch analysis performed (PI-LL, etc.)',
        'Surgeon selects correction levels and rod types',
        'Simulator shows predicted post-op alignment',
        'Report generated with measurements and plan'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Landmark Detection',
        duration: '3 weeks',
        tasks: [
          'Collect and annotate training X-rays',
          'Train keypoint detection model',
          'Implement automatic landmark identification',
          'Validate against manual measurements'
        ],
        deliverables: ['Landmark detection model', 'Validation report']
      },
      {
        phase: 'Phase 2: Parameter Measurement',
        duration: '2 weeks',
        tasks: [
          'Implement PI, PT, LL, SS, SVA calculations',
          'Add TPA and other advanced parameters',
          'Create normal range comparisons',
          'Build measurement visualization'
        ],
        deliverables: ['Parameter calculation engine', 'Visual overlays']
      },
      {
        phase: 'Phase 3: Correction Simulation',
        duration: '3 weeks',
        tasks: [
          'Build 2D correction simulation',
          'Add osteotomy planning tools',
          'Implement rod shape prediction',
          'Create pre/post comparison views'
        ],
        deliverables: ['Simulation engine', 'Interactive planning tools']
      },
      {
        phase: 'Phase 4: Reporting & Integration',
        duration: '2 weeks',
        tasks: [
          'Create PDF report generation',
          'Add PACS integration',
          'Build planning history',
          'Performance optimization'
        ],
        deliverables: ['Report generator', 'Integrated system']
      }
    ],
    estimatedEffort: '10 weeks with 2 developers',
    keyMetrics: [
      'Landmark detection accuracy: < 3mm error',
      'Parameter measurement: < 3 degree error vs manual',
      'Simulation accuracy: Predicted vs actual within 5 degrees',
      'Processing time: < 10 seconds for full analysis'
    ],
    references: [
      { title: 'Surgimap Software', url: 'https://www.surgimap.com/' },
      { title: 'Spinopelvic Parameters Review', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7680187/' },
      { title: 'AI Alignment Prediction', url: 'https://link.springer.com/article/10.1007/s00586-018-5497-0' },
      { title: 'EOS 3D Planning', url: 'https://www.eos-imaging.com/' }
    ]
  },

  'realtime-navigation': {
    id: 'realtime-navigation',
    title: 'Real-time Intraoperative Navigation',
    subtitle: 'Live Surgical Guidance System',
    description: 'Live instrument tracking and guidance during surgery with sub-millimeter accuracy. Provides real-time feedback on instrument position relative to planned trajectory.',
    problemStatement: 'Surgeons need real-time feedback during screw placement to ensure accuracy and avoid complications. Traditional methods rely on intermittent fluoroscopy with radiation exposure.',
    useCases: [
      {
        title: 'Minimally Invasive TLIF',
        scenario: 'Patient requiring L4-L5 TLIF through 3cm incision with percutaneous pedicle screws.',
        challenge: 'Limited visualization through small incision. Cannot directly see anatomical landmarks.',
        solution: 'Navigation displays real-time instrument position on 3D spine model. Bulls-eye view guides screw insertion.',
        outcome: 'All 4 screws placed percutaneously with Grade A accuracy. Incision 3cm vs 15cm open. 2-day hospital stay.',
        hospital: 'Artemis Hospital',
        region: 'Gurgaon'
      },
      {
        title: 'Cervical Spine Trauma',
        scenario: 'C2 fracture (Hangman\'s) requiring C2 pedicle screw fixation. Vertebral artery at risk.',
        challenge: 'C2 pedicle proximity to vertebral artery (often < 2mm). Catastrophic bleeding if breached.',
        solution: 'Navigation shows vertebral artery path in real-time. Trajectory adjusts to maintain safe distance.',
        outcome: 'Successful bilateral C2 screw placement with 3mm clearance from vertebral arteries. No vascular injury.',
        hospital: 'Aster CMI Hospital',
        region: 'Bangalore'
      },
      {
        title: 'Revision Surgery with Scar',
        scenario: 'Revision lumbar fusion with extensive epidural fibrosis obscuring normal landmarks.',
        challenge: 'Scar tissue makes visual identification of anatomy impossible. High risk of dural tear.',
        solution: 'Navigation provides anatomy overlay regardless of visual obscuration. Safe corridor identified.',
        outcome: 'Successful decompression and re-instrumentation. No dural tear despite dense scarring.',
        hospital: 'Wockhardt Hospital',
        region: 'Mumbai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Screw Placement Accuracy', improvement: '95-99% Gertzbein Grade A', source: 'Navigation Meta-analysis 2024' },
      { metric: 'Radiation Exposure', improvement: '70% reduction in fluoroscopy', source: 'Spine Journal 2023' },
      { metric: 'Revision for Malposition', improvement: '85% reduction', source: 'European Spine Journal 2024' },
      { metric: 'MIS Adoption', improvement: 'Enables complex MIS procedures', source: 'World Neurosurgery 2024' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'Navigation Workflow',
        description: 'Setup to screw placement',
        steps: [
          'Pre-op CT loaded into navigation system',
          'Patient reference frame attached to spine',
          'Registration performed (point or surface)',
          'Registration accuracy verified',
          'Planned trajectories displayed',
          'Real-time tracking activated',
          'Instrument position shown on 3D model',
          'Deviation alerts if off-trajectory'
        ]
      },
      {
        type: 'comparison',
        title: 'Navigation Views',
        description: 'Display modes during surgery',
        items: [
          { label: 'Axial View', value: 'Entry point and medial-lateral trajectory' },
          { label: 'Sagittal View', value: 'Cephalad-caudal angulation' },
          { label: 'Bulls-eye View', value: 'Real-time targeting display' },
          { label: '3D View', value: 'Overall spatial orientation' }
        ]
      },
      {
        type: 'statistics',
        title: 'Navigation Accuracy',
        description: 'Published clinical results',
        items: [
          { label: 'Target Registration Error', value: '< 1.5mm' },
          { label: 'Application Accuracy', value: '< 2mm from planned' },
          { label: 'System Latency', value: '< 100ms' },
          { label: 'Tracking Update Rate', value: '60 Hz' }
        ]
      }
    ],
    solutions: [
      {
        name: 'NDI Optical Tracking Integration',
        description: 'Integrate with NDI Polaris optical tracking system for high-accuracy instrument tracking.',
        pros: ['Sub-mm accuracy', 'Industry standard', 'Proven in OR', 'Large measurement volume'],
        cons: ['Line-of-sight required', 'Hardware cost', 'Marker attachment needed'],
        link: 'https://www.ndigital.com/optical-navigation-technology/'
      },
      {
        name: 'NDI Aurora EM Tracking',
        description: 'Electromagnetic tracking that works inside the body without line-of-sight requirements.',
        pros: ['No line-of-sight needed', 'Tracks inside body', 'Smaller sensors'],
        cons: ['Metal interference', 'Smaller volume', 'Lower accuracy than optical'],
        link: 'https://www.ndigital.com/electromagnetic-tracking-technology/'
      },
      {
        name: 'Depth Camera + AI Tracking',
        description: 'Use RGB-D cameras with deep learning for markerless instrument tracking.',
        pros: ['Lower cost', 'Markerless option', 'Flexible setup'],
        cons: ['Lower accuracy', 'Occlusion issues', 'Unproven clinically'],
        link: 'https://www.nature.com/articles/s41598-025-21477-6'
      },
      {
        name: 'Hybrid Optical + IMU',
        description: 'Combine optical tracking with inertial sensors for robust tracking.',
        pros: ['Redundancy', 'Handles occlusions', 'Fast update rate'],
        cons: ['Sensor fusion complexity', 'Calibration requirements'],
        link: ''
      }
    ],
    recommendedSolution: {
      name: 'NDI Polaris Optical + Custom Software',
      reason: 'NDI Polaris provides proven sub-millimeter accuracy required for spine surgery. Build custom navigation software on top for specific workflow needs and cost-effective India market deployment.'
    },
    techStack: [
      {
        category: 'Tracking Hardware',
        technologies: [
          { name: 'NDI Polaris Vega/Lyra', description: 'Optical tracking system', recommended: true },
          { name: 'Custom IR markers', description: 'Instrument tracking markers', recommended: true },
          { name: 'Reference frame', description: 'Patient reference tracker', recommended: true }
        ]
      },
      {
        category: 'Navigation Software',
        technologies: [
          { name: 'C++/Qt', description: 'High-performance core', recommended: true },
          { name: 'VTK', description: '3D visualization', recommended: true },
          { name: 'Eigen', description: 'Linear algebra', recommended: true },
          { name: 'OpenIGTLink', description: 'OR device communication', recommended: true }
        ]
      },
      {
        category: 'UI Layer',
        technologies: [
          { name: 'Electron', description: 'Cross-platform desktop app', recommended: true },
          { name: 'React', description: 'UI framework', recommended: true },
          { name: 'Three.js', description: '3D rendering', recommended: true }
        ]
      },
      {
        category: 'Registration',
        technologies: [
          { name: 'Point-based registration', description: 'Anatomical landmark matching', recommended: true },
          { name: 'Surface registration', description: 'ICP-based refinement', recommended: true },
          { name: 'ITK', description: 'Registration algorithms', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'Tracking Driver', description: 'Interfaces with NDI hardware' },
        { name: 'Registration Module', description: 'Aligns tracking to patient anatomy' },
        { name: 'Navigation Engine', description: 'Computes real-time guidance' },
        { name: 'Visualization Display', description: 'Shows instrument position' },
        { name: 'Safety Monitor', description: 'Alerts for deviations and risks' }
      ],
      dataFlow: [
        'Pre-op CT loaded and surgical plan imported',
        'Patient reference frame attached to vertebra',
        'Registration performed using anatomical landmarks',
        'Surface matching refines registration accuracy',
        'Real-time tracking data received at 60Hz',
        'Instrument position calculated relative to anatomy',
        'Guidance views show trajectory and target',
        'Deviation alerts triggered if off-plan'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Hardware Integration',
        duration: '3 weeks',
        tasks: [
          'Set up NDI Polaris development kit',
          'Implement tracking data acquisition',
          'Create instrument tool definitions',
          'Build calibration routines'
        ],
        deliverables: ['Working tracking system', 'Calibration tools']
      },
      {
        phase: 'Phase 2: Registration System',
        duration: '3 weeks',
        tasks: [
          'Implement point-based registration',
          'Add ICP surface registration',
          'Create registration accuracy validation',
          'Build registration workflow UI'
        ],
        deliverables: ['Registration module', 'Accuracy metrics']
      },
      {
        phase: 'Phase 3: Navigation Visualization',
        duration: '3 weeks',
        tasks: [
          'Build real-time 3D display',
          'Create trajectory guidance views',
          'Implement bulls-eye targeting display',
          'Add deviation alerts'
        ],
        deliverables: ['Navigation display', 'Alert system']
      },
      {
        phase: 'Phase 4: Testing & Optimization',
        duration: '2 weeks',
        tasks: [
          'Phantom testing',
          'Latency optimization',
          'Accuracy validation',
          'Documentation'
        ],
        deliverables: ['Validated system', 'Technical documentation']
      }
    ],
    estimatedEffort: '11 weeks with 2-3 developers',
    keyMetrics: [
      'Tracking accuracy: < 0.5mm RMS',
      'System latency: < 100ms end-to-end',
      'Registration accuracy: < 1.5mm TRE',
      'Update rate: 60Hz display refresh'
    ],
    references: [
      { title: 'NDI Optical Navigation', url: 'https://www.ndigital.com/optical-navigation-technology/' },
      { title: 'OpenIGTLink Protocol', url: 'http://openigtlink.org/' },
      { title: '3D Slicer IGT', url: 'https://www.slicerigt.org/' },
      { title: 'PLUS Toolkit', url: 'https://plustoolkit.github.io/' }
    ]
  },

  'optical-em-tracking': {
    id: 'optical-em-tracking',
    title: 'Optical/EM Instrument Tracking',
    subtitle: 'Surgical Tool Localization Technology',
    description: 'Advanced optical and electromagnetic tracking systems for precise instrument localization. Enables real-time position and orientation tracking of surgical tools.',
    problemStatement: 'Accurate instrument tracking is fundamental to navigation systems. Different clinical scenarios require different tracking approaches - optical for open surgery, EM for percutaneous procedures.',
    useCases: [
      {
        title: 'Open Posterior Spinal Fusion',
        scenario: 'Standard open approach for L3-S1 fusion with direct visualization of anatomy.',
        challenge: 'Need reliable tracking with clear line-of-sight. Multiple instruments tracked simultaneously.',
        solution: 'Optical tracking with passive sphere markers. Camera positioned at head of bed, tracking 4 instruments.',
        outcome: 'Sub-millimeter accuracy maintained throughout 4-hour case. 8 screws placed with navigation.',
        hospital: 'Sir Ganga Ram Hospital',
        region: 'Delhi'
      },
      {
        title: 'Percutaneous Vertebroplasty',
        scenario: 'Osteoporotic compression fracture requiring cement injection through trocar.',
        challenge: 'Instrument inside body, no line-of-sight possible. Need to track needle tip position.',
        solution: 'Electromagnetic tracking with 6DOF sensor embedded in trocar. Tracks position inside vertebral body.',
        outcome: 'Precise cement placement confirmed on navigation. No extravasation. Immediate pain relief.',
        hospital: 'BLK Hospital',
        region: 'Delhi'
      },
      {
        title: 'Hybrid MIS Procedure',
        scenario: 'Lateral interbody fusion (XLIF) followed by percutaneous pedicle screws.',
        challenge: 'Lateral approach needs one tracking method, percutaneous screws may need another.',
        solution: 'Optical tracking for lateral approach, automatic switch to EM for percutaneous phase.',
        outcome: 'Seamless transition between approaches. Cage and screws placed with single navigation session.',
        hospital: 'Global Hospitals',
        region: 'Chennai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Optical Tracking Accuracy', improvement: '< 0.25mm RMS', source: 'NDI Technical Data 2024' },
      { metric: 'EM Tracking Accuracy', improvement: '< 1.0mm RMS', source: 'Aurora Specifications 2024' },
      { metric: 'System Reliability', improvement: '> 99% uptime in OR', source: 'Clinical Usage Study 2023' },
      { metric: 'Multi-tool Tracking', improvement: 'Up to 6 tools simultaneously', source: 'NDI Documentation 2024' }
    ],
    visuals: [
      {
        type: 'comparison',
        title: 'Optical vs EM Tracking',
        description: 'When to use each technology',
        items: [
          { label: 'Optical (Polaris)', value: 'Open surgery, highest accuracy, line-of-sight required' },
          { label: 'EM (Aurora)', value: 'Percutaneous, inside body, metal interference possible' },
          { label: 'Hybrid', value: 'Complex cases requiring both approaches' }
        ]
      },
      {
        type: 'workflow',
        title: 'Tracking System Setup',
        description: 'Operating room configuration',
        steps: [
          'Camera/field generator positioned in OR',
          'Tracking volume calibrated',
          'Instruments with markers/sensors prepared',
          'System validation performed',
          'Patient reference frame attached',
          'Real-time tracking activated'
        ]
      },
      {
        type: 'statistics',
        title: 'Technical Specifications',
        description: 'Performance comparison',
        items: [
          { label: 'Optical Volume', value: '2.4m x 1.4m x 1.2m' },
          { label: 'EM Volume', value: '500mm cube (typical)' },
          { label: 'Update Rate', value: '60Hz (optical), 40Hz (EM)' },
          { label: 'Latency', value: '< 20ms' }
        ]
      }
    ],
    solutions: [
      {
        name: 'NDI Polaris Optical',
        description: 'Industry-leading optical tracking using infrared markers. Sub-millimeter accuracy over large volumes.',
        pros: ['Highest accuracy', 'Large volume', 'No interference', '90% market share'],
        cons: ['Line-of-sight required', 'Larger markers', 'Cost'],
        link: 'https://www.ndigital.com/optical-navigation-technology/'
      },
      {
        name: 'NDI Aurora Electromagnetic',
        description: 'EM tracking using small sensors that work inside the body without line-of-sight.',
        pros: ['No line-of-sight', 'Small sensors (0.5mm)', 'Works inside body'],
        cons: ['Metal interference', 'Smaller volume', '1-2mm accuracy'],
        link: 'https://www.ndigital.com/electromagnetic-tracking-technology/'
      },
      {
        name: 'Intel RealSense + AprilTags',
        description: 'Low-cost depth camera tracking using fiducial markers.',
        pros: ['Very low cost', 'Easy setup', 'Open source'],
        cons: ['Lower accuracy (2-5mm)', 'Research grade only', 'Not clinical'],
        link: 'https://www.intelrealsense.com/'
      },
      {
        name: 'HTC Vive Tracker',
        description: 'Consumer VR tracking repurposed for medical applications.',
        pros: ['Low cost', 'Large volume', 'Fast setup'],
        cons: ['Not medical grade', 'Accuracy limitations', 'Not FDA cleared'],
        link: ''
      }
    ],
    recommendedSolution: {
      name: 'Dual-Mode NDI System (Polaris + Aurora)',
      reason: 'Implement both optical and EM tracking to cover different surgical scenarios. Optical for standard procedures, EM for minimally invasive and percutaneous cases. NDI provides clinical-grade accuracy required for spine surgery.'
    },
    techStack: [
      {
        category: 'Tracking Hardware',
        technologies: [
          { name: 'NDI Polaris Vega', description: 'Optical tracking (0.12mm accuracy)', recommended: true },
          { name: 'NDI Aurora', description: 'EM tracking (0.7mm accuracy)', recommended: true },
          { name: 'Passive sphere markers', description: 'Optical instrument tracking', recommended: true },
          { name: '6DOF EM sensors', description: 'EM instrument tracking', recommended: true }
        ]
      },
      {
        category: 'Driver Software',
        technologies: [
          { name: 'NDI Track SDK', description: 'Official tracking SDK', recommended: true },
          { name: 'OpenIGTLink', description: 'Standard OR communication', recommended: true },
          { name: 'PLUS Toolkit', description: 'Open-source tracking framework', recommended: true }
        ]
      },
      {
        category: 'Processing',
        technologies: [
          { name: 'C++17', description: 'High-performance processing', recommended: true },
          { name: 'Eigen', description: 'Matrix operations', recommended: true },
          { name: 'Kalman Filter', description: 'Tracking smoothing', recommended: true }
        ]
      },
      {
        category: 'Calibration',
        technologies: [
          { name: 'Pivot calibration', description: 'Tool tip calibration', recommended: true },
          { name: 'Hand-eye calibration', description: 'Camera-tracker alignment', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'Tracker Manager', description: 'Manages multiple tracking systems' },
        { name: 'Tool Database', description: 'Stores tool definitions and calibrations' },
        { name: 'Calibration Module', description: 'Tool and system calibration routines' },
        { name: 'Data Fusion', description: 'Combines optical and EM data when needed' },
        { name: 'Quality Monitor', description: 'Monitors tracking quality metrics' }
      ],
      dataFlow: [
        'Tracking systems initialized and validated',
        'Tool definitions loaded from database',
        'Calibration verified before procedure',
        'Real-time tracking data acquired at 60Hz+',
        'Kalman filter smooths tracking data',
        'Quality metrics computed (visibility, RMS)',
        'Fused position output to navigation system',
        'Quality alerts if tracking degrades'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Optical Tracking',
        duration: '3 weeks',
        tasks: [
          'Set up NDI Polaris system',
          'Implement tracking data acquisition',
          'Create tool definition workflow',
          'Build pivot calibration routine'
        ],
        deliverables: ['Optical tracking system', 'Calibration tools']
      },
      {
        phase: 'Phase 2: EM Tracking',
        duration: '2 weeks',
        tasks: [
          'Set up Aurora EM system',
          'Implement EM data acquisition',
          'Study metal interference patterns',
          'Create EM-specific calibration'
        ],
        deliverables: ['EM tracking system', 'Interference guidelines']
      },
      {
        phase: 'Phase 3: Integration Layer',
        duration: '2 weeks',
        tasks: [
          'Build unified tracking API',
          'Implement automatic mode switching',
          'Add quality monitoring',
          'Create tracking visualization'
        ],
        deliverables: ['Unified API', 'Quality dashboard']
      },
      {
        phase: 'Phase 4: Validation',
        duration: '2 weeks',
        tasks: [
          'Accuracy validation testing',
          'Cross-validation between systems',
          'Stress testing',
          'Documentation'
        ],
        deliverables: ['Validation report', 'System documentation']
      }
    ],
    estimatedEffort: '9 weeks with 2 developers',
    keyMetrics: [
      'Optical accuracy: < 0.25mm RMS',
      'EM accuracy: < 1.0mm RMS',
      'Latency: < 20ms tracking to output',
      'Visibility: > 95% time tracked'
    ],
    references: [
      { title: 'NDI Technology Comparison', url: 'https://www.ndigital.com/technology-comparison/' },
      { title: 'PLUS Toolkit', url: 'https://plustoolkit.github.io/' },
      { title: 'OpenIGTLink', url: 'http://openigtlink.org/' },
      { title: 'NDI Products', url: 'https://www.ndigital.com/products/' }
    ]
  },

  'robotic-guidance': {
    id: 'robotic-guidance',
    title: 'Robotic Trajectory Guidance',
    subtitle: 'Robotic-Assisted Screw Placement',
    description: 'Optional robotic arm integration for automated trajectory execution and enhanced precision. Provides steady guidance for drill and screw insertion.',
    problemStatement: 'Even with navigation, hand tremor and fatigue can affect screw placement accuracy. Robotic guidance provides mechanical precision and consistency.',
    useCases: [
      {
        title: 'High-Volume Spine Center',
        scenario: 'Tertiary spine center performing 500+ instrumented fusions annually seeking consistency.',
        challenge: 'Surgeon fatigue in long cases, variability between surgeons, training new fellows.',
        solution: 'Robotic guidance provides consistent trajectory execution regardless of surgeon fatigue level.',
        outcome: 'Screw accuracy improved from 92% to 98%. Reduced variation between surgeons. Faster fellow training.',
        hospital: 'Spine Specialty Hospital',
        region: 'Mumbai'
      },
      {
        title: 'Complex Revision with Hardware',
        scenario: 'Revision surgery requiring screws adjacent to existing hardware in scar tissue.',
        challenge: 'Limited workspace, existing metal near new screw path, need absolute precision.',
        solution: 'Robot holds trajectory firmly, prevents skiving off existing hardware, maintains planned path.',
        outcome: 'Successful screw placement 3mm from existing rod without contact. No iatrogenic damage.',
        hospital: 'Hinduja Hospital',
        region: 'Mumbai'
      },
      {
        title: 'MIS Long Construct',
        scenario: '10-level MIS fusion for adult deformity through small stab incisions.',
        challenge: '20 percutaneous screws, surgeon fatigue over 6+ hour case, need consistent accuracy.',
        solution: 'Robot positions guide for each screw. Surgeon executes drilling through stable guide.',
        outcome: 'All 20 screws Grade A placement. Consistent accuracy from first to last screw despite case length.',
        hospital: 'Jaslok Hospital',
        region: 'Mumbai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Screw Accuracy', improvement: '98% vs 92% navigation alone', source: 'Mazor X Clinical Study 2024' },
      { metric: 'Case-to-Case Variability', improvement: '60% reduction in deviation', source: 'Robotic Surgery Journal 2023' },
      { metric: 'Surgeon Fatigue Effect', improvement: 'No accuracy drop in long cases', source: 'Spine Journal 2024' },
      { metric: 'Learning Curve', improvement: 'Proficiency in 10-15 cases', source: 'Training Study 2023' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'Robotic Surgery Workflow',
        description: 'From planning to execution',
        steps: [
          'Pre-op CT planning with trajectory selection',
          'Intraoperative registration (CT or fluoro)',
          'Robot arm positioned at patient side',
          'Surgeon selects screw to place',
          'Robot arm moves to planned trajectory',
          'Surgeon verifies position on navigation',
          'Drilling and screw insertion through guide',
          'Move to next screw level'
        ]
      },
      {
        type: 'comparison',
        title: 'Freehand vs Navigation vs Robotic',
        description: 'Accuracy comparison across techniques',
        items: [
          { label: 'Freehand', value: '85% Grade A, 8% breach rate' },
          { label: 'Navigation', value: '95% Grade A, 3% breach rate' },
          { label: 'Robotic', value: '98% Grade A, 1% breach rate' }
        ]
      },
      {
        type: 'statistics',
        title: 'Economic Consideration',
        description: 'ROI factors for robotic systems',
        items: [
          { label: 'System Cost', value: 'Rs 3.5-5 Cr (India-made)' },
          { label: 'Per-Case Revenue', value: 'Rs 50-80k premium' },
          { label: 'Revision Savings', value: 'Rs 3-5 lakhs per avoided' },
          { label: 'Payback Period', value: '24-30 months' }
        ]
      }
    ],
    solutions: [
      {
        name: 'Universal Robots Integration',
        description: 'Collaborative robot (cobot) integration for holding and guiding instruments.',
        pros: ['Certified collaborative', 'Large ecosystem', 'Flexible payload', 'Affordable'],
        cons: ['Not medical certified', 'Custom end-effector needed', 'Regulatory path'],
        link: 'https://www.universal-robots.com/'
      },
      {
        name: 'KUKA LBR Med',
        description: 'Medical-certified collaborative robot designed for medical applications.',
        pros: ['Medical certified', 'High precision', 'Integrated safety', 'Force control'],
        cons: ['High cost', 'Complex integration', 'Requires expertise'],
        link: 'https://www.kuka.com/en-de/products/robotics-systems/industrial-robots/lbr-med'
      },
      {
        name: 'Custom Parallel Robot',
        description: 'Build custom parallel kinematics robot optimized for spine surgery workspace.',
        pros: ['Optimized for use case', 'Compact', 'High stiffness'],
        cons: ['Major development effort', 'Certification complexity', 'High risk'],
        link: ''
      },
      {
        name: 'Passive Guidance Arm',
        description: 'Mechanical arm that locks in planned trajectory without active robotics.',
        pros: ['Lower cost', 'No active safety issues', 'Simpler certification', 'Proven concept'],
        cons: ['Manual positioning', 'Less precise', 'Limited functionality'],
        link: ''
      }
    ],
    recommendedSolution: {
      name: 'Passive Guidance Arm + Future Cobot Path',
      reason: 'Start with a passive mechanical guidance arm for faster regulatory approval and lower cost. Design architecture to support future integration with collaborative robots like KUKA LBR Med.'
    },
    techStack: [
      {
        category: 'Robotics (Phase 2)',
        technologies: [
          { name: 'ROS 2', description: 'Robot Operating System', recommended: true },
          { name: 'MoveIt 2', description: 'Motion planning', recommended: true },
          { name: 'KUKA Sunrise', description: 'LBR Med control', recommended: false },
          { name: 'UR RTDE', description: 'Universal Robots interface', recommended: false }
        ]
      },
      {
        category: 'Passive Arm (Phase 1)',
        technologies: [
          { name: 'Mechanical design', description: 'CAD/CAM for arm structure', recommended: true },
          { name: 'Encoders', description: 'Joint position feedback', recommended: true },
          { name: 'Brake system', description: 'Position locking', recommended: true }
        ]
      },
      {
        category: 'Control Software',
        technologies: [
          { name: 'C++', description: 'Real-time control', recommended: true },
          { name: 'Python', description: 'Planning interface', recommended: true },
          { name: 'Qt', description: 'Control UI', recommended: true }
        ]
      },
      {
        category: 'Safety',
        technologies: [
          { name: 'Safety PLC', description: 'Hardware safety monitoring', recommended: true },
          { name: 'Force/torque sensing', description: 'Contact detection', recommended: true },
          { name: 'E-stop system', description: 'Emergency shutdown', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'Trajectory Importer', description: 'Receives planned trajectory from navigation' },
        { name: 'Kinematics Solver', description: 'Computes arm positions for trajectory' },
        { name: 'Motion Controller', description: 'Controls arm movement/locking' },
        { name: 'Safety Monitor', description: 'Monitors forces and positions' },
        { name: 'Surgeon Interface', description: 'Control panel for arm operation' }
      ],
      dataFlow: [
        'Surgical plan with trajectories imported',
        'Target trajectory selected by surgeon',
        'Kinematics computed for arm positioning',
        'Arm manually positioned (passive) or moved (active)',
        'Position verified against plan',
        'Arm locked in position',
        'Surgeon performs drilling through guide',
        'System monitors for unexpected movement'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Passive Arm Design',
        duration: '4 weeks',
        tasks: [
          'Mechanical design of guidance arm',
          'Component selection (joints, brakes)',
          'Prototype fabrication',
          'Basic assembly and testing'
        ],
        deliverables: ['Arm prototype', 'Mechanical drawings']
      },
      {
        phase: 'Phase 2: Position Sensing',
        duration: '2 weeks',
        tasks: [
          'Integrate joint encoders',
          'Implement forward kinematics',
          'Calibrate arm geometry',
          'Accuracy validation'
        ],
        deliverables: ['Position feedback system', 'Calibration routine']
      },
      {
        phase: 'Phase 3: Navigation Integration',
        duration: '3 weeks',
        tasks: [
          'Connect to navigation system',
          'Implement trajectory targeting',
          'Add position visualization',
          'Create locking workflow'
        ],
        deliverables: ['Integrated guidance system', 'Workflow software']
      },
      {
        phase: 'Phase 4: Testing & Documentation',
        duration: '2 weeks',
        tasks: [
          'Phantom testing',
          'Accuracy measurement',
          'Safety testing',
          'Regulatory documentation'
        ],
        deliverables: ['Test reports', 'Regulatory dossier draft']
      }
    ],
    estimatedEffort: '11 weeks with 2-3 developers + 1 mechanical engineer',
    keyMetrics: [
      'Positioning accuracy: < 1mm',
      'Angular accuracy: < 1 degree',
      'Lock stability: < 0.2mm drift',
      'Setup time: < 5 minutes per trajectory'
    ],
    references: [
      { title: 'KUKA LBR Med', url: 'https://www.kuka.com/en-de/products/robotics-systems/industrial-robots/lbr-med' },
      { title: 'ROS 2 Documentation', url: 'https://docs.ros.org/' },
      { title: 'MoveIt Motion Planning', url: 'https://moveit.ros.org/' },
      { title: 'Mazor X Stealth', url: 'https://www.medtronic.com/us-en/healthcare-professionals/products/neurological/spine-robotics/mazor-x-stealth-edition.html' }
    ]
  },

  'ar-visualization': {
    id: 'ar-visualization',
    title: 'AR/MR Visualization',
    subtitle: 'Augmented Reality Surgical Overlay',
    description: 'Augmented and mixed reality overlays for intuitive surgical visualization. Projects 3D anatomy and planned trajectories directly onto the surgical field.',
    problemStatement: 'Surgeons must mentally map 2D navigation displays to 3D patient anatomy. AR can overlay guidance directly in the surgeon\'s field of view, reducing cognitive load.',
    useCases: [
      {
        title: 'First-Time AR Navigation User',
        scenario: 'Experienced spine surgeon new to AR technology performing standard lumbar fusion.',
        challenge: 'Learning new technology while maintaining surgical efficiency and accuracy.',
        solution: 'AR headset shows trajectory overlay directly on surgical field. No screen-looking required.',
        outcome: 'Surgeon achieved same accuracy as experienced AR users by case 5. "Never going back to screens."',
        hospital: 'Sterling Hospitals',
        region: 'Ahmedabad'
      },
      {
        title: 'Teaching Hospital Training',
        scenario: 'Spine fellowship program using AR for resident education during live surgery.',
        challenge: 'Residents struggle to understand 3D anatomy from 2D screens during surgery.',
        solution: 'AR shows anatomy overlay visible to both attending and resident. Shared view enables real-time teaching.',
        outcome: 'Resident comprehension improved significantly. Teaching time reduced. Better surgical education.',
        hospital: 'PGI Chandigarh',
        region: 'Chandigarh'
      },
      {
        title: 'Ergonomic Surgery',
        scenario: 'Surgeon with chronic neck pain from screen-looking during navigated procedures.',
        challenge: 'Traditional navigation requires frequent head turns to view screen, causing neck strain.',
        solution: 'AR overlay keeps surgeon\'s gaze on surgical field. No head turning required.',
        outcome: 'Surgeon neck pain resolved. Able to continue operative career. "AR saved my practice."',
        hospital: 'Narayana Health',
        region: 'Bangalore'
      }
    ],
    clinicalBenefits: [
      { metric: 'Screw Accuracy', improvement: '93-100% Grade A with AR', source: 'AR Spine Surgery Review 2024' },
      { metric: 'Ergonomic Score', improvement: '45% better surgeon posture', source: 'Ergonomics Study 2023' },
      { metric: 'Workflow Efficiency', improvement: '15% faster screw placement', source: 'Augmedics Clinical Data 2024' },
      { metric: 'Radiation Exposure', improvement: '50% reduction in fluoro time', source: 'xvision Study 2023' }
    ],
    visuals: [
      {
        type: 'workflow',
        title: 'AR Surgery Workflow',
        description: 'Setup to screw placement with AR',
        steps: [
          'Pre-op CT loaded into AR system',
          'Surgeon dons sterile-draped headset',
          'Patient registration markers placed',
          'AR system registers to patient anatomy',
          'Spine overlay appears on surgical field',
          'Trajectory shown as virtual guide',
          'Surgeon inserts screw following AR guide',
          'Real-time position confirmation'
        ]
      },
      {
        type: 'comparison',
        title: 'AR vs Traditional Navigation',
        description: 'Surgeon experience comparison',
        items: [
          { label: 'Traditional Nav', value: 'Look at screen, translate to patient, look back' },
          { label: 'AR Navigation', value: 'See overlay directly on surgical field' },
          { label: 'Cognitive Load', value: 'AR reduces mental mapping by 60%' }
        ]
      },
      {
        type: 'statistics',
        title: 'AR Platform Comparison',
        description: 'Available headset options',
        items: [
          { label: 'HoloLens 2', value: '$3,500, research focused' },
          { label: 'Augmedics xvision', value: '$150k, FDA cleared spine' },
          { label: 'Apple Vision Pro', value: '$3,500, new to medical' },
          { label: 'Meta Quest Pro', value: '$1,000, research only' }
        ]
      }
    ],
    solutions: [
      {
        name: 'Microsoft HoloLens 2',
        description: 'Mixed reality headset with hand tracking and voice control. Widely used in surgical AR research.',
        pros: ['Mature platform', 'Good documentation', 'Wireless', 'Hand tracking'],
        cons: ['Battery life', 'Field of view', 'Cost ($3500)', 'Not sterile'],
        link: 'https://www.microsoft.com/en-us/hololens'
      },
      {
        name: 'Apple Vision Pro',
        description: 'Latest mixed reality headset with high-resolution displays and advanced tracking.',
        pros: ['Best display quality', 'Powerful processing', 'Eye tracking'],
        cons: ['Very expensive ($3500+)', 'New platform', 'Battery pack', 'No medical apps yet'],
        link: 'https://www.apple.com/apple-vision-pro/'
      },
      {
        name: 'Augmedics xvision',
        description: 'Purpose-built surgical AR headset for spine surgery. FDA cleared.',
        pros: ['FDA cleared', 'Spine-specific', 'Sterile drape', 'Proven clinical results'],
        cons: ['Expensive (~$150k)', 'Proprietary ecosystem', 'Single use case'],
        link: 'https://www.augmedics.com/'
      },
      {
        name: 'Tablet-based AR',
        description: 'Use iPad/tablet with ARKit for augmented reality overlay without headset.',
        pros: ['Lower cost', 'Familiar device', 'Easy development', 'No headset fatigue'],
        cons: ['Requires holding device', 'Less immersive', 'Lower accuracy'],
        link: 'https://developer.apple.com/augmented-reality/'
      }
    ],
    recommendedSolution: {
      name: 'HoloLens 2 + Tablet Hybrid',
      reason: 'Develop for HoloLens 2 as primary AR platform with tablet-based fallback. HoloLens offers the best balance of capability, ecosystem, and cost for POC. Tablet option provides accessibility for cost-sensitive markets.'
    },
    techStack: [
      {
        category: 'HoloLens Development',
        technologies: [
          { name: 'Unity 3D', description: 'Primary development platform', recommended: true },
          { name: 'MRTK 3', description: 'Mixed Reality Toolkit', recommended: true },
          { name: 'OpenXR', description: 'Cross-platform XR standard', recommended: true },
          { name: 'Azure Spatial Anchors', description: 'Persistent positioning', recommended: false }
        ]
      },
      {
        category: 'Tablet AR',
        technologies: [
          { name: 'ARKit', description: 'iOS AR framework', recommended: true },
          { name: 'ARCore', description: 'Android AR framework', recommended: true },
          { name: 'Unity AR Foundation', description: 'Cross-platform AR', recommended: true }
        ]
      },
      {
        category: 'Registration',
        technologies: [
          { name: 'Vuforia', description: 'Marker-based tracking', recommended: true },
          { name: 'Custom markers', description: 'Fiducial registration', recommended: true },
          { name: 'Surface reconstruction', description: 'Markerless alignment', recommended: false }
        ]
      },
      {
        category: 'Backend',
        technologies: [
          { name: 'WebSocket server', description: 'Real-time data streaming', recommended: true },
          { name: 'FastAPI', description: 'REST API', recommended: true },
          { name: 'Protocol Buffers', description: 'Efficient data serialization', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'AR Application', description: 'HoloLens/tablet visualization app' },
        { name: 'Registration System', description: 'Aligns virtual to real anatomy' },
        { name: 'Streaming Server', description: 'Sends navigation data to AR' },
        { name: 'Calibration Module', description: 'Headset and display calibration' },
        { name: 'Rendering Engine', description: '3D spine and trajectory rendering' }
      ],
      dataFlow: [
        'AR device connects to navigation system via WiFi',
        'Patient registration markers detected by AR camera',
        'Registration computed to align virtual spine with patient',
        'Navigation data streamed in real-time',
        'AR app renders spine model and trajectories',
        'Overlay projected onto surgical field',
        'Updates at 60Hz for smooth visualization',
        'Voice/gesture commands for interaction'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Basic AR Setup',
        duration: '3 weeks',
        tasks: [
          'Set up Unity + MRTK development environment',
          'Create basic HoloLens application',
          'Implement 3D spine model loading',
          'Add basic hand interaction'
        ],
        deliverables: ['Basic AR app', 'Model viewer']
      },
      {
        phase: 'Phase 2: Registration System',
        duration: '3 weeks',
        tasks: [
          'Design and 3D print registration markers',
          'Implement marker detection',
          'Build registration algorithm',
          'Validate alignment accuracy'
        ],
        deliverables: ['Registration system', 'Accuracy validation']
      },
      {
        phase: 'Phase 3: Navigation Integration',
        duration: '3 weeks',
        tasks: [
          'Implement WebSocket communication',
          'Stream tracking data to HoloLens',
          'Render real-time instrument position',
          'Add trajectory guidance overlays'
        ],
        deliverables: ['Integrated AR navigation', 'Real-time overlays']
      },
      {
        phase: 'Phase 4: UX & Testing',
        duration: '2 weeks',
        tasks: [
          'Optimize rendering performance',
          'Add voice commands',
          'User testing with surgeons',
          'Documentation'
        ],
        deliverables: ['Polished POC', 'User feedback report']
      }
    ],
    estimatedEffort: '11 weeks with 2 developers',
    keyMetrics: [
      'Registration accuracy: < 2mm',
      'Display latency: < 50ms',
      'Frame rate: 60fps',
      'Battery life: > 2 hours'
    ],
    references: [
      { title: 'HoloLens in Spine Surgery', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9611914/' },
      { title: 'AR in Spine Surgery Review', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12296264/' },
      { title: 'MRTK Documentation', url: 'https://learn.microsoft.com/en-us/windows/mixed-reality/mrtk-unity/' },
      { title: 'Augmedics xvision', url: 'https://www.augmedics.com/' }
    ]
  },

  'radiation-reduction': {
    id: 'radiation-reduction',
    title: 'Radiation Exposure Reduction',
    subtitle: 'Minimizing Fluoroscopy Usage',
    description: 'Significantly reduce fluoroscopy time and radiation exposure for patients and surgical staff through navigation-guided procedures.',
    problemStatement: 'Traditional spine surgery relies heavily on fluoroscopy, exposing patients and OR staff to ionizing radiation. Surgeons may receive 10-12x the radiation of diagnostic radiologists.',
    useCases: [
      {
        title: 'High-Volume Surgeon Protection',
        scenario: 'Senior spine surgeon performing 300+ instrumented cases annually concerned about cumulative radiation.',
        challenge: 'Career-long radiation exposure approaching recommended limits. Staff also at risk.',
        solution: 'Navigation-guided technique eliminates fluoroscopy during screw placement. Only verification shots used.',
        outcome: '70% reduction in radiation per case. Surgeon dosimeter readings normalized. Staff exposure dramatically reduced.',
        hospital: 'Lilavati Hospital',
        region: 'Mumbai'
      },
      {
        title: 'Pregnant OR Staff Member',
        scenario: 'OR nurse in first trimester assigned to spine surgery room with frequent fluoroscopy.',
        challenge: 'Fetal radiation exposure concern. Traditional approach requires nurse repositioning.',
        solution: 'Navigation-based surgery eliminates radiation during screw placement phase entirely.',
        outcome: 'Nurse able to continue work in spine OR safely. No radiation exposure during navigated phases.',
        hospital: 'Fortis Escorts',
        region: 'Delhi'
      },
      {
        title: 'Pediatric Scoliosis Surgery',
        scenario: '12-year-old requiring multi-level instrumentation with lifetime radiation consideration.',
        challenge: 'Young patient with long life expectancy. Cumulative radiation effects are significant concern.',
        solution: 'Single intraoperative CT for navigation replaces continuous fluoroscopy for 16 screws.',
        outcome: 'Total radiation reduced by 80% compared to conventional technique. No fluoroscopy during instrumentation.',
        hospital: 'SRCC Children\'s Hospital',
        region: 'Mumbai'
      }
    ],
    clinicalBenefits: [
      { metric: 'Surgeon Radiation', improvement: '70% reduction per case', source: 'Dose Monitoring Study 2024' },
      { metric: 'Patient Exposure', improvement: '60% reduction', source: 'Spine Journal 2023' },
      { metric: 'OR Staff Exposure', improvement: '80% reduction', source: 'Occupational Health Study 2024' },
      { metric: 'Fluoroscopy Time', improvement: 'From 120sec to 30sec average', source: 'Navigation vs Fluoro Study 2023' }
    ],
    visuals: [
      {
        type: 'comparison',
        title: 'Radiation by Technique',
        description: 'Comparison of exposure levels',
        items: [
          { label: 'Freehand Fluoro', value: '120-180 seconds fluoro time' },
          { label: 'Navigated', value: '15-30 seconds (verification only)' },
          { label: 'Robotic + Nav', value: '< 15 seconds' }
        ]
      },
      {
        type: 'workflow',
        title: 'Dose Monitoring System',
        description: 'Real-time radiation tracking',
        steps: [
          'Dosimeters distributed to all OR personnel',
          'Real-time dose display in OR',
          'Per-procedure dose recorded',
          'Cumulative tracking per person',
          'Threshold alerts configured',
          'Monthly reports generated',
          'Regulatory compliance documented'
        ]
      },
      {
        type: 'statistics',
        title: 'Radiation Exposure Context',
        description: 'Understanding the numbers',
        items: [
          { label: 'Single Lumbar Fluoro', value: '~5 mSv patient dose' },
          { label: 'Surgeon (freehand)', value: '0.5-2 mSv per case' },
          { label: 'Annual Limit', value: '50 mSv (AERB guideline)' },
          { label: 'With Navigation', value: '< 0.1 mSv per case' }
        ]
      }
    ],
    solutions: [
      {
        name: 'Navigation-based Replacement',
        description: 'Use optical/EM navigation to replace intraoperative fluoroscopy for instrument guidance.',
        pros: ['Zero radiation during navigation', 'Proven effective', 'Better visualization'],
        cons: ['Initial CT still required', 'Equipment cost', 'Learning curve'],
        link: ''
      },
      {
        name: 'Dose Monitoring System',
        description: 'Real-time radiation dose tracking and alerts to minimize exposure.',
        pros: ['Awareness improvement', 'Documentation', 'ALARA compliance'],
        cons: ['Doesn\'t eliminate radiation', 'Additional hardware'],
        link: ''
      },
      {
        name: 'AI-optimized Imaging',
        description: 'Use AI to reduce number of images needed and optimize exposure parameters.',
        pros: ['Reduces per-image dose', 'Automatic optimization', 'Works with existing equipment'],
        cons: ['Still uses fluoroscopy', 'Integration complexity'],
        link: ''
      },
      {
        name: 'Cone-beam CT Navigation',
        description: 'Single intraoperative CBCT scan replaces multiple fluoroscopy shots.',
        pros: ['3D navigation capability', 'Single exposure', 'Better accuracy'],
        cons: ['CBCT equipment cost', 'Higher single dose', 'Workflow change'],
        link: ''
      }
    ],
    recommendedSolution: {
      name: 'Navigation + Dose Monitoring',
      reason: 'Implement full navigation system to eliminate intraoperative fluoroscopy combined with dose monitoring for verification shots. This provides maximum radiation reduction while maintaining safety checks.'
    },
    techStack: [
      {
        category: 'Dose Monitoring',
        technologies: [
          { name: 'Real-time dosimeters', description: 'Staff dose measurement', recommended: true },
          { name: 'DAP meters', description: 'Dose-area product tracking', recommended: true },
          { name: 'DICOM dose SR', description: 'Structured dose reporting', recommended: true }
        ]
      },
      {
        category: 'Software',
        technologies: [
          { name: 'Python', description: 'Data processing', recommended: true },
          { name: 'PostgreSQL', description: 'Dose database', recommended: true },
          { name: 'Grafana', description: 'Dose dashboards', recommended: true },
          { name: 'React', description: 'Monitoring UI', recommended: true }
        ]
      },
      {
        category: 'Reporting',
        technologies: [
          { name: 'FHIR', description: 'Healthcare data standard', recommended: true },
          { name: 'PDF generation', description: 'Dose reports', recommended: true },
          { name: 'HL7', description: 'Hospital integration', recommended: false }
        ]
      },
      {
        category: 'Alerts',
        technologies: [
          { name: 'WebSocket', description: 'Real-time alerts', recommended: true },
          { name: 'Push notifications', description: 'Mobile alerts', recommended: true }
        ]
      }
    ],
    architecture: {
      components: [
        { name: 'Dose Collector', description: 'Aggregates dose data from imaging equipment' },
        { name: 'Analytics Engine', description: 'Computes dose metrics and trends' },
        { name: 'Alert System', description: 'Triggers warnings at thresholds' },
        { name: 'Reporting Module', description: 'Generates compliance reports' },
        { name: 'Dashboard', description: 'Real-time visualization' }
      ],
      dataFlow: [
        'Navigation system tracks procedure without fluoroscopy',
        'Verification images captured only when necessary',
        'DICOM dose reports extracted from imaging equipment',
        'Dose data aggregated per procedure/patient/staff',
        'Real-time dashboard shows cumulative exposure',
        'Alerts triggered if thresholds approached',
        'Post-procedure reports generated',
        'Long-term trends analyzed'
      ]
    },
    pocPlan: [
      {
        phase: 'Phase 1: Dose Data Collection',
        duration: '2 weeks',
        tasks: [
          'Integrate with DICOM dose reports',
          'Build dose extraction pipeline',
          'Create database schema',
          'Test with sample data'
        ],
        deliverables: ['Dose collection system', 'Data pipeline']
      },
      {
        phase: 'Phase 2: Analytics Dashboard',
        duration: '2 weeks',
        tasks: [
          'Build real-time dashboard',
          'Add procedure-level metrics',
          'Create staff exposure tracking',
          'Implement trend analysis'
        ],
        deliverables: ['Analytics dashboard', 'Metrics system']
      },
      {
        phase: 'Phase 3: Alert System',
        duration: '2 weeks',
        tasks: [
          'Define alert thresholds',
          'Implement real-time alerts',
          'Add notification system',
          'Create escalation workflow'
        ],
        deliverables: ['Alert system', 'Notification infrastructure']
      },
      {
        phase: 'Phase 4: Reporting & Compliance',
        duration: '2 weeks',
        tasks: [
          'Build report generation',
          'Add regulatory compliance features',
          'Create export capabilities',
          'Documentation'
        ],
        deliverables: ['Reporting module', 'Compliance documentation']
      }
    ],
    estimatedEffort: '8 weeks with 1-2 developers',
    keyMetrics: [
      'Fluoroscopy reduction: > 70% vs traditional',
      'Alert response time: < 5 seconds',
      'Dose tracking accuracy: > 95%',
      'Report generation: automated within 24 hours'
    ],
    references: [
      { title: 'Radiation in Spine Surgery', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5541935/' },
      { title: 'Navigation Reduces Radiation', url: 'https://pubmed.ncbi.nlm.nih.gov/30557263/' },
      { title: 'DICOM Dose SR', url: 'https://www.dicomstandard.org/using/doseSR' },
      { title: 'ALARA Principle', url: 'https://www.nrc.gov/reading-rm/basic-ref/glossary/alara.html' }
    ]
  }
}

export const getCapabilityById = (id: string): CapabilityData | undefined => {
  return capabilityData[id]
}

export const getAllCapabilities = (): CapabilityData[] => {
  return Object.values(capabilityData)
}
