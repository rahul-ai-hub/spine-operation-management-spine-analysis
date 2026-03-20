// Comprehensive Spine Education Data based on medical literature
// Sources: Spinal Imaging and Image Analysis (Springer), Spine Biomechanics research papers

export interface VertebraInfo {
  id: string
  name: string
  fullName: string
  region: 'cervical' | 'thoracic' | 'lumbar' | 'sacral' | 'coccygeal'
  position: number
  description: string
  clinicalSignificance: string
  commonPathologies: string[]
  measurements?: {
    typicalHeight?: string
    typicalWidth?: string
  }
}

export interface SpineRegion {
  id: string
  name: string
  vertebrae: string
  count: number
  description: string
  function: string
  mobility: string
  commonConditions: string[]
  color: string
}

export interface AnatomicalStructure {
  id: string
  name: string
  description: string
  function: string
  clinicalRelevance: string
  image?: string
}

export interface MedicalTerm {
  term: string
  definition: string
  category: 'anatomy' | 'pathology' | 'imaging' | 'surgery' | 'measurement'
  relatedTerms: string[]
}

export interface ImagingModality {
  id: string
  name: string
  fullName: string
  description: string
  bestFor: string[]
  limitations: string[]
  radiationExposure: string
}

// Spine Regions Data
export const spineRegions: SpineRegion[] = [
  {
    id: 'cervical',
    name: 'Cervical Spine',
    vertebrae: 'C1-C7',
    count: 7,
    description: 'The cervical spine consists of 7 vertebrae forming the neck region. C1 (Atlas) and C2 (Axis) are unique in structure, allowing for head rotation and nodding.',
    function: 'Supports the skull, protects the spinal cord, allows head movement (flexion, extension, rotation, lateral bending)',
    mobility: 'Highest mobility region - allows ~80-90° rotation, ~45° flexion/extension',
    commonConditions: [
      'Cervical spondylosis',
      'Herniated disc (C5-C6, C6-C7 most common)',
      'Whiplash injury',
      'Cervical stenosis',
      'Cervical radiculopathy'
    ],
    color: '#ff6b6b'
  },
  {
    id: 'thoracic',
    name: 'Thoracic Spine',
    vertebrae: 'T1-T12',
    count: 12,
    description: 'The thoracic spine comprises 12 vertebrae that articulate with the ribs, forming the posterior chest wall.',
    function: 'Provides attachment for ribs, protects vital organs (heart, lungs), maintains posture',
    mobility: 'Limited mobility due to rib cage attachment - primarily allows rotation (~35°)',
    commonConditions: [
      'Kyphosis (excessive curvature)',
      'Scheuermann disease',
      'Compression fractures',
      'Thoracic disc herniation (rare)',
      'Ankylosing spondylitis'
    ],
    color: '#4ecdc4'
  },
  {
    id: 'lumbar',
    name: 'Lumbar Spine',
    vertebrae: 'L1-L5',
    count: 5,
    description: 'The lumbar spine contains 5 large vertebrae bearing most of the body weight. These are the largest movable vertebrae.',
    function: 'Bears body weight, allows trunk movement, protects cauda equina',
    mobility: 'Significant flexion/extension (~60°), limited rotation due to facet orientation',
    commonConditions: [
      'Lumbar disc herniation (L4-L5, L5-S1 most common)',
      'Degenerative disc disease',
      'Spondylolisthesis',
      'Lumbar stenosis',
      'Sciatica',
      'Low back pain'
    ],
    color: '#45b7d1'
  },
  {
    id: 'sacral',
    name: 'Sacral Spine',
    vertebrae: 'S1-S5',
    count: 5,
    description: 'The sacrum consists of 5 fused vertebrae forming a triangular bone at the base of the spine, connecting to the pelvis.',
    function: 'Connects spine to pelvis, transmits weight to hip bones, provides attachment for muscles',
    mobility: 'Minimal - fused structure with slight movement at SI joint',
    commonConditions: [
      'Sacroiliac joint dysfunction',
      'Sacral fractures',
      'Sacral tumors',
      'Transitional vertebrae'
    ],
    color: '#96ceb4'
  },
  {
    id: 'coccygeal',
    name: 'Coccyx (Tailbone)',
    vertebrae: 'Co1-Co4',
    count: 4,
    description: 'The coccyx is a small triangular bone consisting of 3-5 fused vertebrae at the bottom of the spine.',
    function: 'Attachment for ligaments and muscles of the pelvic floor',
    mobility: 'Minimal movement',
    commonConditions: [
      'Coccydynia (tailbone pain)',
      'Coccyx fractures',
      'Pilonidal cyst'
    ],
    color: '#dda0dd'
  }
]

// Individual Vertebrae Data
export const vertebraeData: VertebraInfo[] = [
  // Cervical
  { id: 'C1', name: 'C1', fullName: 'Atlas', region: 'cervical', position: 1,
    description: 'Ring-shaped vertebra without a body or spinous process. Supports the skull.',
    clinicalSignificance: 'Allows nodding motion. Fractures (Jefferson fracture) can be life-threatening.',
    commonPathologies: ['Jefferson fracture', 'Atlanto-occipital instability', 'Rheumatoid arthritis involvement'] },
  { id: 'C2', name: 'C2', fullName: 'Axis', region: 'cervical', position: 2,
    description: 'Has the odontoid process (dens) which allows C1 to rotate around it.',
    clinicalSignificance: 'Allows head rotation. Odontoid fractures are common in elderly.',
    commonPathologies: ['Odontoid fracture', 'Hangman fracture', 'C1-C2 instability'] },
  { id: 'C3', name: 'C3', fullName: 'Third Cervical Vertebra', region: 'cervical', position: 3,
    description: 'Typical cervical vertebra with bifid spinous process and transverse foramen.',
    clinicalSignificance: 'Part of the subaxial cervical spine. Injury affects diaphragm (C3-C5 innervation).',
    commonPathologies: ['Cervical spondylosis', 'Disc degeneration'] },
  { id: 'C4', name: 'C4', fullName: 'Fourth Cervical Vertebra', region: 'cervical', position: 4,
    description: 'Typical cervical vertebra. C4 nerve root affects shoulder and diaphragm.',
    clinicalSignificance: 'Critical for diaphragm innervation (phrenic nerve C3-C5).',
    commonPathologies: ['Cervical disc disease', 'Radiculopathy'] },
  { id: 'C5', name: 'C5', fullName: 'Fifth Cervical Vertebra', region: 'cervical', position: 5,
    description: 'Typical cervical vertebra. C5 nerve root affects deltoid and biceps.',
    clinicalSignificance: 'C5-C6 disc herniation is most common cervical herniation.',
    commonPathologies: ['C5-C6 disc herniation', 'Cervical radiculopathy', 'Myelopathy'] },
  { id: 'C6', name: 'C6', fullName: 'Sixth Cervical Vertebra', region: 'cervical', position: 6,
    description: 'Has prominent anterior tubercle (carotid tubercle). C6 nerve root affects wrist extensors.',
    clinicalSignificance: 'Carotid artery can be compressed against this tubercle in emergencies.',
    commonPathologies: ['C6-C7 disc herniation', 'Cervical spondylotic myelopathy'] },
  { id: 'C7', name: 'C7', fullName: 'Vertebra Prominens', region: 'cervical', position: 7,
    description: 'Has the longest spinous process, easily palpable. Transitional vertebra to thoracic.',
    clinicalSignificance: 'Landmark for counting vertebrae. C7 nerve root affects triceps.',
    commonPathologies: ['Cervicothoracic junction pathology', 'Prominent spinous process syndrome'] },

  // Thoracic
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `T${i + 1}`,
    name: `T${i + 1}`,
    fullName: `${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth'][i]} Thoracic Vertebra`,
    region: 'thoracic' as const,
    position: i + 1,
    description: `Thoracic vertebra with costal facets for rib articulation. ${i < 10 ? 'Articulates with ribs.' : 'Floating rib attachment.'}`,
    clinicalSignificance: i === 3 ? 'T4 level corresponds to nipple line.' :
                          i === 9 ? 'T10 corresponds to umbilicus level.' :
                          i === 11 ? 'T12 is transitional to lumbar spine.' :
                          'Part of the stable thoracic cage.',
    commonPathologies: ['Compression fracture', 'Kyphosis', 'Scheuermann disease', 'Metastatic disease']
  })),

  // Lumbar
  { id: 'L1', name: 'L1', fullName: 'First Lumbar Vertebra', region: 'lumbar', position: 1,
    description: 'Largest of the movable vertebrae. Conus medullaris typically ends at L1-L2.',
    clinicalSignificance: 'Spinal cord ends here. Important for lumbar puncture planning.',
    commonPathologies: ['Burst fracture', 'Compression fracture', 'Disc degeneration'] },
  { id: 'L2', name: 'L2', fullName: 'Second Lumbar Vertebra', region: 'lumbar', position: 2,
    description: 'Large vertebra. Cauda equina begins below this level.',
    clinicalSignificance: 'Safe level for lumbar puncture (below conus).',
    commonPathologies: ['Disc herniation', 'Degenerative changes'] },
  { id: 'L3', name: 'L3', fullName: 'Third Lumbar Vertebra', region: 'lumbar', position: 3,
    description: 'Central lumbar vertebra. L3 level corresponds to umbilicus.',
    clinicalSignificance: 'Common level for epidural injections.',
    commonPathologies: ['Disc degeneration', 'Spondylolisthesis'] },
  { id: 'L4', name: 'L4', fullName: 'Fourth Lumbar Vertebra', region: 'lumbar', position: 4,
    description: 'Large weight-bearing vertebra. L4 nerve root affects knee extension.',
    clinicalSignificance: 'L4-L5 is second most common disc herniation site.',
    commonPathologies: ['L4-L5 disc herniation', 'Degenerative spondylolisthesis', 'Stenosis'] },
  { id: 'L5', name: 'L5', fullName: 'Fifth Lumbar Vertebra', region: 'lumbar', position: 5,
    description: 'Largest and lowest lumbar vertebra. Wedge-shaped to form lumbosacral angle.',
    clinicalSignificance: 'L5-S1 is most common disc herniation site. L5 nerve affects ankle dorsiflexion.',
    commonPathologies: ['L5-S1 disc herniation', 'Isthmic spondylolisthesis', 'Sacralization'] },

  // Sacral
  ...Array.from({ length: 5 }, (_, i) => ({
    id: `S${i + 1}`,
    name: `S${i + 1}`,
    fullName: `${['First', 'Second', 'Third', 'Fourth', 'Fifth'][i]} Sacral Segment`,
    region: 'sacral' as const,
    position: i + 1,
    description: i === 0 ? 'Forms the sacral promontory and articulates with L5.' :
                 'Fused sacral segment contributing to pelvic stability.',
    clinicalSignificance: i === 0 ? 'S1 nerve root affects plantar flexion. Key for spinal fusion.' :
                          i === 1 ? 'Contains sacral foramina for nerve roots.' :
                          'Part of fused sacral mass.',
    commonPathologies: ['SI joint dysfunction', 'Sacral fractures', 'Transitional anatomy']
  }))
]

// Anatomical Structures
export const anatomicalStructures: AnatomicalStructure[] = [
  {
    id: 'vertebral-body',
    name: 'Vertebral Body',
    description: 'The cylindrical, weight-bearing anterior portion of each vertebra composed of cancellous bone surrounded by cortical bone.',
    function: 'Bears compressive loads, provides attachment for intervertebral discs',
    clinicalRelevance: 'Site of compression fractures, metastatic disease, and infection (spondylodiscitis)'
  },
  {
    id: 'vertebral-arch',
    name: 'Vertebral Arch (Neural Arch)',
    description: 'Posterior bony ring formed by pedicles and laminae, enclosing the spinal canal.',
    function: 'Protects the spinal cord, provides attachment for muscles and ligaments',
    clinicalRelevance: 'Laminectomy involves removal of laminae for decompression'
  },
  {
    id: 'pedicle',
    name: 'Pedicle',
    description: 'Short, thick process connecting the vertebral body to the posterior elements.',
    function: 'Transmits forces between anterior and posterior elements',
    clinicalRelevance: 'Pedicle screws are placed here for spinal fusion. Critical for surgical planning.'
  },
  {
    id: 'lamina',
    name: 'Lamina',
    description: 'Flat plate of bone forming the posterior wall of the vertebral canal.',
    function: 'Completes the vertebral arch, protects spinal cord posteriorly',
    clinicalRelevance: 'Removed in laminectomy/laminoplasty procedures'
  },
  {
    id: 'spinous-process',
    name: 'Spinous Process',
    description: 'Posterior projection from the junction of the laminae.',
    function: 'Attachment for muscles and ligaments, lever arm for back muscles',
    clinicalRelevance: 'Palpable landmark for counting vertebrae. Can be fractured in trauma.'
  },
  {
    id: 'transverse-process',
    name: 'Transverse Process',
    description: 'Lateral projections from the junction of pedicle and lamina.',
    function: 'Attachment for muscles and ligaments, rib articulation in thoracic spine',
    clinicalRelevance: 'Fractures indicate high-energy trauma. Important for posterolateral fusion.'
  },
  {
    id: 'facet-joint',
    name: 'Facet Joint (Zygapophyseal Joint)',
    description: 'Paired synovial joints between superior and inferior articular processes of adjacent vertebrae.',
    function: 'Guides and limits spinal motion, bears ~20% of axial load',
    clinicalRelevance: 'Common source of back pain. Orientation determines motion pattern.'
  },
  {
    id: 'intervertebral-disc',
    name: 'Intervertebral Disc',
    description: 'Fibrocartilaginous structure between vertebral bodies consisting of nucleus pulposus (inner gel) and annulus fibrosus (outer rings).',
    function: 'Absorbs shock, allows motion, distributes loads evenly',
    clinicalRelevance: 'Disc herniation is a leading cause of radiculopathy. Degenerates with age.'
  },
  {
    id: 'nucleus-pulposus',
    name: 'Nucleus Pulposus',
    description: 'Gelatinous central core of the intervertebral disc, rich in water and proteoglycans.',
    function: 'Acts as hydraulic shock absorber, distributes pressure',
    clinicalRelevance: 'Herniation of nucleus causes nerve compression. Loses hydration with age.'
  },
  {
    id: 'annulus-fibrosus',
    name: 'Annulus Fibrosus',
    description: 'Concentric layers of collagen fibers surrounding the nucleus pulposus.',
    function: 'Contains the nucleus, resists tensile and rotational forces',
    clinicalRelevance: 'Tears allow disc herniation. Can be source of discogenic pain.'
  },
  {
    id: 'spinal-canal',
    name: 'Spinal Canal',
    description: 'Central channel formed by vertebral foramina, containing the spinal cord and cauda equina.',
    function: 'Protects the spinal cord and nerve roots',
    clinicalRelevance: 'Stenosis (narrowing) causes myelopathy or claudication'
  },
  {
    id: 'neural-foramen',
    name: 'Neural Foramen (Intervertebral Foramen)',
    description: 'Opening between adjacent vertebrae through which spinal nerves exit.',
    function: 'Passage for spinal nerve roots, blood vessels',
    clinicalRelevance: 'Foraminal stenosis causes radiculopathy. Keyhole in surgical approach.'
  },
  {
    id: 'ligamentum-flavum',
    name: 'Ligamentum Flavum',
    description: 'Yellow elastic ligament connecting adjacent laminae.',
    function: 'Maintains spinal alignment, assists in returning from flexion',
    clinicalRelevance: 'Hypertrophy contributes to spinal stenosis'
  },
  {
    id: 'anterior-longitudinal-ligament',
    name: 'Anterior Longitudinal Ligament (ALL)',
    description: 'Strong fibrous band running along the anterior surface of vertebral bodies.',
    function: 'Limits extension, maintains stability',
    clinicalRelevance: 'Usually intact in flexion injuries. Calcification in DISH.'
  },
  {
    id: 'posterior-longitudinal-ligament',
    name: 'Posterior Longitudinal Ligament (PLL)',
    description: 'Ligament along the posterior surface of vertebral bodies within the spinal canal.',
    function: 'Limits flexion, resists disc herniation',
    clinicalRelevance: 'Weaker laterally - explains posterolateral disc herniations'
  }
]

// Medical Terminology Glossary
export const medicalTerms: MedicalTerm[] = [
  // Anatomy terms
  { term: 'Vertebra', definition: 'Individual bone of the spinal column. Plural: vertebrae.', category: 'anatomy', relatedTerms: ['Spine', 'Vertebral body', 'Neural arch'] },
  { term: 'Lordosis', definition: 'Normal inward curvature of the cervical and lumbar spine when viewed from the side.', category: 'anatomy', relatedTerms: ['Kyphosis', 'Scoliosis', 'Spinal alignment'] },
  { term: 'Kyphosis', definition: 'Normal outward curvature of the thoracic spine. Excessive kyphosis is pathological.', category: 'anatomy', relatedTerms: ['Lordosis', 'Scoliosis', 'Scheuermann disease'] },
  { term: 'Scoliosis', definition: 'Abnormal lateral curvature of the spine, typically with rotation.', category: 'anatomy', relatedTerms: ['Cobb angle', 'Idiopathic', 'Congenital'] },
  { term: 'Cauda Equina', definition: 'Bundle of spinal nerve roots below the conus medullaris (L1-L2), resembling a horse tail.', category: 'anatomy', relatedTerms: ['Conus medullaris', 'Lumbar spine', 'Nerve root'] },
  { term: 'Conus Medullaris', definition: 'Terminal end of the spinal cord, typically at L1-L2 level in adults.', category: 'anatomy', relatedTerms: ['Cauda equina', 'Spinal cord', 'Filum terminale'] },

  // Pathology terms
  { term: 'Herniated Disc', definition: 'Protrusion of nucleus pulposus through a tear in the annulus fibrosus, potentially compressing nerve roots.', category: 'pathology', relatedTerms: ['Bulging disc', 'Radiculopathy', 'Sciatica'] },
  { term: 'Stenosis', definition: 'Narrowing of the spinal canal or neural foramina, causing nerve compression.', category: 'pathology', relatedTerms: ['Central stenosis', 'Foraminal stenosis', 'Claudication'] },
  { term: 'Spondylosis', definition: 'Degenerative changes in the spine including disc degeneration and osteophyte formation.', category: 'pathology', relatedTerms: ['Osteoarthritis', 'Degenerative disc disease', 'Osteophyte'] },
  { term: 'Spondylolisthesis', definition: 'Forward slippage of one vertebra over another, graded I-V by severity.', category: 'pathology', relatedTerms: ['Isthmic', 'Degenerative', 'Pars defect'] },
  { term: 'Spondylolysis', definition: 'Defect or fracture in the pars interarticularis, often leading to spondylolisthesis.', category: 'pathology', relatedTerms: ['Pars defect', 'Spondylolisthesis', 'Stress fracture'] },
  { term: 'Radiculopathy', definition: 'Dysfunction of a nerve root causing pain, weakness, or numbness in a dermatomal pattern.', category: 'pathology', relatedTerms: ['Herniated disc', 'Sciatica', 'Nerve root compression'] },
  { term: 'Myelopathy', definition: 'Spinal cord dysfunction causing weakness, gait disturbance, and coordination problems.', category: 'pathology', relatedTerms: ['Stenosis', 'Cord compression', 'Upper motor neuron'] },
  { term: 'Compression Fracture', definition: 'Vertebral body fracture due to axial loading, common in osteoporosis.', category: 'pathology', relatedTerms: ['Osteoporosis', 'Kyphoplasty', 'Burst fracture'] },

  // Imaging terms
  { term: 'DICOM', definition: 'Digital Imaging and Communications in Medicine - standard format for medical images.', category: 'imaging', relatedTerms: ['CT', 'MRI', 'PACS'] },
  { term: 'Sagittal', definition: 'Plane dividing the body into left and right portions. Sagittal MRI shows spine from the side.', category: 'imaging', relatedTerms: ['Axial', 'Coronal', 'Plane'] },
  { term: 'Axial', definition: 'Plane perpendicular to the long axis, showing cross-sectional view.', category: 'imaging', relatedTerms: ['Sagittal', 'Coronal', 'Transverse'] },
  { term: 'T1-weighted', definition: 'MRI sequence where fat appears bright and water appears dark. Good for anatomy.', category: 'imaging', relatedTerms: ['T2-weighted', 'STIR', 'MRI'] },
  { term: 'T2-weighted', definition: 'MRI sequence where water appears bright. Good for detecting edema and disc hydration.', category: 'imaging', relatedTerms: ['T1-weighted', 'STIR', 'CSF'] },

  // Measurement terms
  { term: 'Cobb Angle', definition: 'Standard measurement of scoliosis severity - angle between the most tilted vertebrae above and below the curve apex.', category: 'measurement', relatedTerms: ['Scoliosis', 'Curvature', 'Spinal deformity'] },
  { term: 'Disc Height', definition: 'Vertical distance between adjacent vertebral endplates, decreases with degeneration.', category: 'measurement', relatedTerms: ['Disc degeneration', 'Vertebral body', 'Loss of height'] },
  { term: 'Pfirrmann Grade', definition: 'MRI-based grading system (I-V) for disc degeneration based on signal intensity and structure.', category: 'measurement', relatedTerms: ['Disc degeneration', 'MRI', 'T2-weighted'] },

  // Surgery terms
  { term: 'Discectomy', definition: 'Surgical removal of herniated disc material to decompress nerve roots.', category: 'surgery', relatedTerms: ['Microdiscectomy', 'Herniated disc', 'Decompression'] },
  { term: 'Laminectomy', definition: 'Removal of lamina to decompress the spinal canal.', category: 'surgery', relatedTerms: ['Decompression', 'Stenosis', 'Laminoplasty'] },
  { term: 'Spinal Fusion', definition: 'Surgery to join two or more vertebrae using bone graft and instrumentation.', category: 'surgery', relatedTerms: ['Pedicle screws', 'Interbody cage', 'Arthrodesis'] },
  { term: 'Pedicle Screw', definition: 'Titanium screw placed through the pedicle into the vertebral body for fixation.', category: 'surgery', relatedTerms: ['Spinal fusion', 'Instrumentation', 'Screw trajectory'] },
  { term: 'TLIF', definition: 'Transforaminal Lumbar Interbody Fusion - fusion approach through the neural foramen.', category: 'surgery', relatedTerms: ['PLIF', 'ALIF', 'Interbody fusion'] },
  { term: 'ACDF', definition: 'Anterior Cervical Discectomy and Fusion - removal of cervical disc through anterior approach with fusion.', category: 'surgery', relatedTerms: ['Cervical fusion', 'Discectomy', 'Anterior approach'] }
]

// Imaging Modalities
export const imagingModalities: ImagingModality[] = [
  {
    id: 'xray',
    name: 'X-ray',
    fullName: 'Plain Radiography',
    description: 'Uses ionizing radiation to create 2D images of bone structures. First-line imaging for spine.',
    bestFor: ['Fractures', 'Alignment assessment', 'Scoliosis measurement', 'Spondylolisthesis', 'Hardware evaluation'],
    limitations: ['Cannot visualize soft tissues', 'Limited disc evaluation', '2D only', 'Superimposition of structures'],
    radiationExposure: 'Low (0.1-0.2 mSv per view)'
  },
  {
    id: 'ct',
    name: 'CT',
    fullName: 'Computed Tomography',
    description: 'Uses X-rays and computer processing to create detailed cross-sectional images of bone and soft tissue.',
    bestFor: ['Fracture detail', 'Bone tumors', 'Surgical planning', 'Pedicle screw planning', 'Bony stenosis'],
    limitations: ['Higher radiation than X-ray', 'Limited soft tissue contrast compared to MRI', 'Artifacts from metal'],
    radiationExposure: 'Moderate (6-10 mSv for spine CT)'
  },
  {
    id: 'mri',
    name: 'MRI',
    fullName: 'Magnetic Resonance Imaging',
    description: 'Uses magnetic fields and radio waves to create detailed images of soft tissues without radiation.',
    bestFor: ['Disc herniation', 'Spinal cord pathology', 'Infection', 'Tumors', 'Nerve root compression', 'Ligament injury'],
    limitations: ['Claustrophobia', 'Metal contraindications', 'Motion artifacts', 'Longer scan time', 'Higher cost'],
    radiationExposure: 'None (no ionizing radiation)'
  },
  {
    id: 'fluoroscopy',
    name: 'Fluoroscopy',
    fullName: 'Real-time X-ray Imaging',
    description: 'Continuous X-ray imaging providing real-time visualization during procedures.',
    bestFor: ['Intraoperative guidance', 'Injections', 'Myelography', 'Dynamic studies', 'Screw placement'],
    limitations: ['Radiation exposure', '2D imaging', 'Limited soft tissue visualization'],
    radiationExposure: 'Variable (depends on procedure duration)'
  }
]

// 2D vs 3D View Explanations for Doctors
export const viewExplanations = {
  '2d': {
    title: '2D X-ray Analysis View',
    description: 'Traditional radiographic view showing the spine in a single plane (AP or lateral).',
    clinicalUse: [
      'Vertebra identification and labeling (C1-S5)',
      'Cobb angle measurement for scoliosis assessment',
      'Disc space height evaluation',
      'Detection of compression fractures',
      'Spondylolisthesis grading',
      'Alignment assessment (lordosis/kyphosis)',
      'Hardware position verification'
    ],
    advantages: [
      'Direct correlation with standard X-ray images',
      'Precise 2D measurements (angles, distances)',
      'Familiar view for radiologists and surgeons',
      'Quick assessment of alignment',
      'Easy comparison with prior studies'
    ],
    limitations: [
      'Single plane view (superimposition of structures)',
      'Cannot assess 3D relationships',
      'Rotation can distort measurements',
      'Limited evaluation of posterior elements'
    ],
    whenToUse: 'Use 2D view for initial assessment, measurements, and when comparing with standard X-rays.'
  },
  '3d': {
    title: '3D Spine Visualization',
    description: 'Three-dimensional reconstruction allowing rotation and exploration of vertebral anatomy.',
    clinicalUse: [
      'Surgical approach planning',
      'Understanding spatial relationships between vertebrae',
      'Pedicle screw trajectory planning',
      'Visualizing rotational deformities',
      'Patient education and communication',
      'Complex deformity assessment',
      'Pre-operative simulation'
    ],
    advantages: [
      'Complete visualization of vertebral anatomy',
      'Ability to rotate and view from any angle',
      'Better understanding of 3D relationships',
      'Excellent for surgical planning',
      'Intuitive for patient education'
    ],
    limitations: [
      'Reconstruction accuracy depends on 2D analysis',
      'Not standard for measurements',
      'May obscure subtle findings visible in 2D',
      'Requires good quality source images'
    ],
    whenToUse: 'Use 3D view for surgical planning, understanding complex anatomy, and patient education.'
  }
}

// FAQ for new doctors
export const faqs = [
  {
    question: 'How do I identify vertebrae on an X-ray?',
    answer: 'Count from C2 (axis with odontoid process) downward, or from L5-S1 junction upward. C7 has the longest spinous process. T12 has no rib. L5-S1 junction is at the sacral promontory. Use the "Auto Label" feature to assist with automatic identification.'
  },
  {
    question: 'What is the Cobb angle and how is it measured?',
    answer: 'The Cobb angle measures scoliosis severity. Draw lines along the superior endplate of the most tilted upper vertebra and the inferior endplate of the most tilted lower vertebra. The angle between these lines (or their perpendiculars) is the Cobb angle. >10° is considered scoliosis.'
  },
  {
    question: 'How do I differentiate between disc bulge and herniation?',
    answer: 'A bulge involves >50% of disc circumference and is typically symmetric. A herniation is focal (<50% of circumference) protrusion of disc material. Protrusion has a broad base; extrusion has a narrow neck. Sequestration means free fragment.'
  },
  {
    question: 'What nerve root is affected by L4-L5 disc herniation?',
    answer: 'Typically the L5 nerve root (descending root). In the lumbar spine, disc herniations usually affect the traversing root, not the exiting root. L4-L5 herniation affects L5 (ankle dorsiflexion, EHL weakness, lateral leg numbness).'
  },
  {
    question: 'How do I grade spondylolisthesis?',
    answer: 'Meyerding grading: Grade I = 0-25% slip, Grade II = 25-50%, Grade III = 50-75%, Grade IV = 75-100%, Grade V (spondyloptosis) = >100%. Measure the percentage of slip of the superior vertebra relative to the inferior vertebra.'
  },
  {
    question: 'What is the difference between stenosis types?',
    answer: 'Central stenosis: narrowing of the spinal canal, causes neurogenic claudication. Foraminal stenosis: narrowing of the neural foramen, causes radiculopathy. Lateral recess stenosis: narrowing of the lateral recess where the nerve root travels before entering the foramen.'
  },
  {
    question: 'When should I order MRI vs CT for spine?',
    answer: 'MRI: disc pathology, infection, tumor, myelopathy, nerve root compression, soft tissue evaluation. CT: fracture detail, bony anatomy for surgical planning, pedicle screw planning, patients with MRI contraindications. CT myelogram if MRI not possible.'
  },
  {
    question: 'How does the 2D analysis help with surgical planning?',
    answer: 'The 2D analysis identifies vertebrae, measures angles, and detects abnormalities. This information feeds into surgical planning for screw placement, fusion levels, and correction targets. Accurate labeling prevents wrong-level surgery.'
  }
]

// Export search function for chat assistant
export function searchEducationContent(query: string): string[] {
  const results: string[] = []
  const lowerQuery = query.toLowerCase()

  // Search vertebrae
  vertebraeData.forEach(v => {
    if (v.name.toLowerCase().includes(lowerQuery) ||
        v.fullName.toLowerCase().includes(lowerQuery) ||
        v.description.toLowerCase().includes(lowerQuery)) {
      results.push(`**${v.name} (${v.fullName})**: ${v.description} Clinical significance: ${v.clinicalSignificance}`)
    }
  })

  // Search structures
  anatomicalStructures.forEach(s => {
    if (s.name.toLowerCase().includes(lowerQuery) ||
        s.description.toLowerCase().includes(lowerQuery)) {
      results.push(`**${s.name}**: ${s.description} Function: ${s.function}`)
    }
  })

  // Search terms
  medicalTerms.forEach(t => {
    if (t.term.toLowerCase().includes(lowerQuery) ||
        t.definition.toLowerCase().includes(lowerQuery)) {
      results.push(`**${t.term}**: ${t.definition}`)
    }
  })

  // Search FAQs
  faqs.forEach(f => {
    if (f.question.toLowerCase().includes(lowerQuery) ||
        f.answer.toLowerCase().includes(lowerQuery)) {
      results.push(`**Q: ${f.question}** A: ${f.answer}`)
    }
  })

  return results.slice(0, 5) // Return top 5 results
}
