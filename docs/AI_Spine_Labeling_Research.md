# AI-Based Automatic Spine Labeling Research Document

## Document Overview

This document analyzes AI solutions for automatic vertebrae labeling in spine imaging, based on analysis of the SpineGuide AI demo video and comprehensive research on available technologies.

---

## Video Analysis Summary

**Video Source:** WhatsApp Video 2026-02-04 at 4.59.19 PM.mp4 (8.7 minutes, 54MB)

**What was observed:**
- Lateral X-ray/fluoroscopy images of the lumbar spine
- Manual placement of **square/rectangular markers** on vertebral bodies
- Measurement tools showing dimensions (e.g., "57.56 mm x 5.00 mm | 77.12°")
- Surgical planning tools: Spondylo, Center Line, RAID, Hip-Knee Angle, LDFA
- Screw placement planning with Open Wedge, Close Wedge, Osteotomy options
- Software: SpineGuide AI or similar spine surgical planning platform

**The "Square Marks" Problem:**
The markers being placed manually identify:
1. Vertebral body boundaries (L1-L5, S1, etc.)
2. Intervertebral disc spaces
3. Screw entry/exit points
4. Anatomical landmarks for angle measurements

---

## 1. GenAI Solutions for Automatic Spine Labeling

### 1.1 What GenAI Can Do

| Application | Technology | Capability |
|-------------|------------|------------|
| **Synthetic Data Generation** | GANs | Generate X-ray from MRI, create training data |
| **Data Augmentation** | Diffusion Models | Expand limited labeled datasets |
| **Zero-Shot Segmentation** | SAM/MedSAM | Segment without task-specific training |
| **Cross-Modality Translation** | GANs | X-ray ↔ MRI, CT ↔ MRI conversion |

### 1.2 Available GenAI Solutions

#### Segment Anything Model (SAM) & MedSAM
- **What it does:** "Zero-shot" segmentation without training on spine images
- **Performance:** MedSAM produces more consistent results than SAM, but **neither matches nnU-Net**
- **Limitation:** Inherently 2D - must segment slice-by-slice for 3D volumes
- **Best for:** Quick prototyping, when you have no labeled training data

#### Generative Adversarial Networks (GANs)
- **Applications:**
  - Generate fat-suppressed T2W from T1/T2W (reduced scan time)
  - Create synthetic X-rays from MRI (Galbusera et al., 2018: κ = 0.691)
  - Virtual thin-slice images of intervertebral spaces
  - Digital twins of human vertebrae
- **Best for:** Data augmentation, reducing annotation burden

#### Foundation Models
- **SpineFM:** Foundation model for automatic spine X-ray segmentation
- **MA-SAM:** Multi-atlas guided SAM using pseudo mask prompts (no manual annotation)
- **SegmentAnyBone:** Universal model for any bone at any location on MRI

### 1.3 GenAI Limitations for This Task

| Limitation | Impact |
|------------|--------|
| Lower accuracy than supervised models | May require manual correction |
| 2D nature (SAM/MedSAM) | Poor 3D consistency |
| Computational overhead | Longer inference time |
| Less control over output | Unpredictable edge cases |

---

## 2. Classic AI vs GenAI: Recommendation

### 2.1 Classic AI (CNN-based) - **RECOMMENDED for Production**

| Model | Architecture | Performance | Best For |
|-------|--------------|-------------|----------|
| **nnU-Net** | Self-configuring U-Net | Dice > 0.95 | 3D CT/MRI segmentation |
| **VertXNet** | U-Net + Mask R-CNN ensemble | Dice 0.88-0.89 | 2D X-ray labeling |
| **TotalSegmentator** | nnU-Net backbone | 100+ structures | Full body CT segmentation |
| **TotalSpineSeg** | nnU-Net + iterative algorithm | Vertebrae + IVD + cord | Complete spine segmentation |

### 2.2 Why Classic AI is Better for Your Task

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLASSIC AI ADVANTAGES                        │
├─────────────────────────────────────────────────────────────────┤
│ ✓ Higher accuracy (Dice > 0.95 vs ~0.85 for GenAI)             │
│ ✓ Faster inference (milliseconds vs seconds)                    │
│ ✓ Deterministic output (same input = same output)              │
│ ✓ Better 3D consistency                                         │
│ ✓ FDA-approved solutions available                              │
│ ✓ More mature, well-documented implementations                  │
│ ✓ Lower computational requirements                              │
└─────────────────────────────────────────────────────────────────┘
```

### 2.3 When to Use GenAI

```
┌─────────────────────────────────────────────────────────────────┐
│                    USE GENAI WHEN                               │
├─────────────────────────────────────────────────────────────────┤
│ → You have ZERO labeled training data                          │
│ → You need to augment a small dataset                          │
│ → Cross-modality translation is required                        │
│ → Quick proof-of-concept without training                       │
│ → Interactive segmentation with human-in-the-loop              │
└─────────────────────────────────────────────────────────────────┘
```

### 2.4 Verdict: Hybrid Approach

**For your use case (automatic labeling of vertebrae in 2D X-rays):**

| Stage | Approach | Technology |
|-------|----------|------------|
| **POC/Prototype** | GenAI (SAM/MedSAM) | Quick results, no training |
| **Production** | Classic AI (VertXNet/nnU-Net) | Higher accuracy, FDA pathway |
| **Data Augmentation** | GenAI (GANs) | Expand limited datasets |

---

## 3. How to Start with Doctor's Images

### 3.1 Step-by-Step Implementation Plan

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: DATA PREPARATION (Week 1-2)                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Doctor's DICOM Images                                                       │
│         │                                                                    │
│         ▼                                                                    │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ De-identification│────▶│ Format Conversion│────▶│ Quality Check   │        │
│  │ (Remove PHI)     │     │ (DICOM → NIfTI)  │     │ (Resolution,    │        │
│  └─────────────────┘     └─────────────────┘     │  Contrast)      │        │
│                                                   └─────────────────┘        │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: QUICK POC WITH GENAI (Week 2-3)                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Option A: SAM/MedSAM (Zero-shot)           Option B: Pre-trained Models    │
│  ┌─────────────────────────────┐            ┌─────────────────────────────┐  │
│  │ • No training required      │            │ • TotalSegmentator          │  │
│  │ • Interactive prompts       │            │ • Pre-trained VertXNet      │  │
│  │ • Good for validation       │            │ • Immediate results         │  │
│  └─────────────────────────────┘            └─────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: ANNOTATION & TRAINING (Week 4-8)                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ Manual Annotation│────▶│ Dataset Split   │────▶│ nnU-Net Training│        │
│  │ (50-100 cases)   │     │ (Train/Val/Test)│     │ (~1000 epochs)  │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│         │                                                                    │
│         ▼                                                                    │
│  Tools: 3D Slicer, ITK-SNAP, MITK, Labelbox                                 │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4: INTEGRATION & DEPLOYMENT                                            │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ Model Validation│────▶│ API Development │────▶│ UI Integration  │        │
│  │ (Dice, IoU)     │     │ (FastAPI/Flask) │     │ (React/Vue)     │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Recommended Tech Stack for POC

```yaml
Framework:
  - Primary: MONAI (Medical Open Network for AI)
  - Backbone: nnU-Net v2 or VertXNet
  - GPU: NVIDIA RTX 3090/4090 or A100

Libraries:
  - PyTorch 2.0+
  - SimpleITK (DICOM handling)
  - nibabel (NIfTI I/O)
  - pydicom (DICOM parsing)
  - numpy, scipy
  - matplotlib, plotly (visualization)

Annotation Tools:
  - 3D Slicer (free, comprehensive)
  - ITK-SNAP (free, specialized for medical)
  - CVAT (open-source, web-based)
  - Label Studio (ML-assisted annotation)

Deployment:
  - FastAPI (REST API)
  - Docker + NVIDIA Container Toolkit
  - ONNX Runtime (inference optimization)
  - Triton Inference Server (scalable)
```

### 3.3 Quick Start Code Example

```python
# Quick POC using TotalSegmentator (pre-trained)
# Install: pip install TotalSegmentator

from totalsegmentator.python_api import totalsegmentator

# For CT images - instant vertebrae segmentation
totalsegmentator(
    input_path="patient_ct.nii.gz",
    output_path="segmentation_output",
    task="vertebrae_body"  # Segments L1-L5, T1-T12, C1-C7
)
```

```python
# Alternative: MedSAM for X-ray (zero-shot)
# Install: pip install git+https://github.com/bowang-lab/MedSAM

from segment_anything import sam_model_registry, SamPredictor
import cv2

# Load MedSAM
sam = sam_model_registry["vit_b"](checkpoint="medsam_vit_b.pth")
predictor = SamPredictor(sam)

# Process X-ray image
image = cv2.imread("spine_xray.png")
predictor.set_image(image)

# Provide point prompts for vertebrae (click on center)
input_point = np.array([[300, 400]])  # x, y of vertebra center
input_label = np.array([1])

masks, scores, _ = predictor.predict(
    point_coords=input_point,
    point_labels=input_label,
    multimask_output=True
)
```

### 3.4 Dataset Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| Training images | 50 | 200+ |
| Image resolution | 512x512 | 1024x1024+ |
| Annotation type | Bounding boxes | Pixel-level masks |
| Labels per image | Vertebrae (L1-S1) | + IVD + landmarks |
| Image modality | X-ray (lateral) | + AP view |

---

## 4. Classic AI Training Data Requirements (Detailed)

### 4.1 How Many Images Do You Need?

```
┌─────────────────────────────────────────────────────────────────────────────┐
│              TRAINING DATA SIZE vs EXPECTED PERFORMANCE                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Dice Score                                                                 │
│     │                                                                       │
│ 0.95├─────────────────────────────────────────────────────────●──●──●      │
│     │                                                    ●                  │
│ 0.90├───────────────────────────────────────────●                          │
│     │                                      ●                                │
│ 0.85├────────────────────────────────●                                     │
│     │                           ●                                           │
│ 0.80├──────────────────────●                                               │
│     │                 ●                                                     │
│ 0.75├────────────●                                                         │
│     │       ●                                                               │
│ 0.70├───●                                                                  │
│     │                                                                       │
│     └───┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────►     │
│        20   50  100  150  200  300  400  500  700 1000 1500 2000           │
│                           Number of Training Images                         │
│                                                                             │
│  Legend: ● = Typical performance with proper augmentation                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Training Data Tiers

| Tier | Images | Dice Score | Use Case | Training Time |
|------|--------|------------|----------|---------------|
| **Minimal POC** | 20-50 | 0.70-0.78 | Feasibility validation only | 2-4 hours |
| **Basic Model** | 50-100 | 0.78-0.85 | Internal testing, demo | 6-12 hours |
| **Good Model** | 100-200 | 0.85-0.90 | Limited clinical use | 1-2 days |
| **Production Model** | 200-500 | 0.90-0.93 | Clinical deployment | 3-5 days |
| **High-Quality Model** | 500-1000 | 0.93-0.95 | FDA submission quality | 7-15 days |
| **State-of-the-Art** | 1000+ | 0.95+ | Research publication | 2-3 weeks |

### 4.3 Real-World Dataset Examples

| Dataset | Images | Vertebrae | Model | Performance |
|---------|--------|-----------|-------|-------------|
| **CTSpine1K** | 1,005 CT | 11,000+ | nnU-Net | Dice 0.95 |
| **VerSe 2020** | 300 CT | ~6,000 | Various | Dice 0.90-0.94 |
| **SPIDER** | 218 MRI | ~1,000 | nnU-Net | Dice 0.92 |
| **VertXNet Study** | 1,935 X-ray | ~10,000 | U-Net+Mask RCNN | Dice 0.88-0.89 |
| **Lumbar MRI Study** | 4,490 MRI | ~22,000 | Multi-modality | Dice > 0.95 |

### 4.4 Detailed Training Plan by Data Availability

#### Scenario A: You Have 20-50 Images (Minimal Data)

```
┌─────────────────────────────────────────────────────────────────┐
│  PLAN FOR 20-50 IMAGES                                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Week 1: Data Preparation                                       │
│  ├── Annotate all 50 images with pixel-level masks             │
│  ├── Use 3D Slicer or ITK-SNAP                                 │
│  └── Quality check by second annotator                         │
│                                                                 │
│  Week 2: Heavy Data Augmentation                                │
│  ├── Geometric: rotation (±15°), scaling (0.8-1.2x), flip     │
│  ├── Intensity: brightness, contrast, gamma correction         │
│  ├── Elastic deformation (simulates patient variation)         │
│  ├── GAN-based augmentation (generate synthetic X-rays)        │
│  └── Target: 10-20x augmentation → 500-1000 effective images  │
│                                                                 │
│  Week 3: Transfer Learning                                      │
│  ├── Start with pre-trained weights (ImageNet or MedSAM)       │
│  ├── Fine-tune only last 2-3 layers initially                  │
│  ├── Gradually unfreeze more layers                            │
│  └── Use learning rate scheduling                              │
│                                                                 │
│  Week 4: Validation & Iteration                                 │
│  ├── 5-fold cross-validation (essential for small datasets)    │
│  ├── Expected Dice: 0.75-0.82                                  │
│  └── Plan to collect more data based on failure cases          │
│                                                                 │
│  Expected Outcome: Working POC, NOT production-ready           │
└─────────────────────────────────────────────────────────────────┘
```

#### Scenario B: You Have 100-200 Images (Moderate Data)

```
┌─────────────────────────────────────────────────────────────────┐
│  PLAN FOR 100-200 IMAGES                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Week 1-2: Data Preparation                                     │
│  ├── Annotate all images (budget: 15-30 min per image)         │
│  ├── Total annotation time: ~50-100 hours                      │
│  ├── Split: 70% train, 15% validation, 15% test               │
│  └── Ensure diversity: different machines, patient ages        │
│                                                                 │
│  Week 3: Model Selection & Training                             │
│  ├── Use VertXNet architecture for 2D X-rays                   │
│  ├── Or nnU-Net for CT/MRI                                     │
│  ├── Standard augmentation (5-10x effective increase)          │
│  └── Training: 500-1000 epochs, ~12-24 hours on RTX 3090      │
│                                                                 │
│  Week 4: Optimization                                           │
│  ├── Hyperparameter tuning (learning rate, batch size)         │
│  ├── Model ensemble (combine 3-5 fold models)                  │
│  └── Post-processing (connected components, size filtering)    │
│                                                                 │
│  Week 5-6: Validation & Testing                                 │
│  ├── Test on held-out set                                      │
│  ├── Expected Dice: 0.85-0.90                                  │
│  ├── Clinical validation with doctors                          │
│  └── Document failure cases                                     │
│                                                                 │
│  Expected Outcome: Usable for assisted labeling with review    │
└─────────────────────────────────────────────────────────────────┘
```

#### Scenario C: You Have 500+ Images (Ideal Data)

```
┌─────────────────────────────────────────────────────────────────┐
│  PLAN FOR 500+ IMAGES                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Week 1-4: Data Preparation (can parallelize)                   │
│  ├── Annotation team: 2-3 annotators                           │
│  ├── Inter-annotator agreement check (>0.85 Dice required)     │
│  ├── Split: 80% train, 10% validation, 10% test               │
│  └── Stratify by pathology, age, scanner type                  │
│                                                                 │
│  Week 5-6: Full nnU-Net Pipeline                                │
│  ├── nnU-Net auto-configuration                                │
│  ├── Train 2D, 3D low-res, 3D full-res, cascade               │
│  ├── 5-fold cross-validation                                   │
│  └── Training time: 5-15 days on A100/RTX 4090                │
│                                                                 │
│  Week 7-8: Model Selection & Ensemble                           │
│  ├── Compare all configurations                                │
│  ├── Create ensemble of best models                            │
│  └── Test time augmentation (TTA)                              │
│                                                                 │
│  Week 9-10: Production Preparation                              │
│  ├── Export to ONNX/TensorRT                                   │
│  ├── Optimize inference speed (<100ms per image)               │
│  ├── API development                                           │
│  └── Documentation for FDA/regulatory                          │
│                                                                 │
│  Expected Outcome: Production-ready, Dice > 0.93               │
└─────────────────────────────────────────────────────────────────┘
```

### 4.5 Data Quality vs Quantity

```
┌─────────────────────────────────────────────────────────────────┐
│          DATA QUALITY CHECKLIST (More Important Than Quantity)  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ✓ Annotation Quality                                           │
│    □ Expert-level annotations (radiologist/spine surgeon)      │
│    □ Consistent labeling protocol                              │
│    □ Double-checked edge cases                                 │
│    □ Inter-annotator agreement > 0.85 Dice                     │
│                                                                 │
│  ✓ Image Diversity                                              │
│    □ Multiple scanner manufacturers (Siemens, GE, Philips)     │
│    □ Different imaging protocols                               │
│    □ Age range: pediatric to elderly                           │
│    □ Both normal and pathological cases                        │
│    □ Various BMI ranges                                        │
│                                                                 │
│  ✓ Pathology Coverage                                           │
│    □ Degenerative disc disease                                 │
│    □ Spondylolisthesis                                         │
│    □ Fractures (compression, burst)                            │
│    □ Scoliosis                                                 │
│    □ Post-surgical (screws, rods, cages)                      │
│    □ Transitional vertebrae (L6, sacralization)               │
│                                                                 │
│  ✓ Technical Quality                                            │
│    □ Consistent resolution (or document variations)            │
│    □ Proper windowing/leveling                                 │
│    □ No motion artifacts                                       │
│    □ Complete spine coverage                                   │
└─────────────────────────────────────────────────────────────────┘
```

### 4.6 Cost Estimation for Data Annotation

| Component | Cost per Image | 100 Images | 500 Images |
|-----------|---------------|------------|------------|
| **Radiologist annotation** | $15-30 | $1,500-3,000 | $7,500-15,000 |
| **Quality review** | $5-10 | $500-1,000 | $2,500-5,000 |
| **Data cleaning/prep** | $2-5 | $200-500 | $1,000-2,500 |
| **Total** | $22-45 | $2,200-4,500 | $11,000-22,500 |

**Cost-Saving Alternatives:**
- Use medical students (supervised) → 50% cost reduction
- Semi-automated annotation with SAM → 60-70% time savings
- Crowdsource non-critical tasks → $5-10 per image
- Active learning → annotate only uncertain cases

### 4.7 Minimum Viable Dataset Recommendations

```
┌─────────────────────────────────────────────────────────────────┐
│           MINIMUM IMAGES BY USE CASE                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Use Case                              Minimum    Recommended   │
│  ─────────────────────────────────────────────────────────────  │
│  Internal POC/Demo                      30          50          │
│  Research prototype                     100         200         │
│  Clinical pilot (with supervision)      200         500         │
│  Standalone clinical use                500         1000        │
│  FDA 510(k) submission                  1000        2000+       │
│  Multi-site deployment                  2000        5000+       │
│                                                                 │
│  Note: Numbers assume proper data augmentation applied          │
└─────────────────────────────────────────────────────────────────┘
```

### 4.8 Data Augmentation Strategy (Multiply Your Data)

| Technique | Multiplier | When to Use |
|-----------|------------|-------------|
| **Geometric transforms** | 3-5x | Always |
| **Intensity variations** | 2-3x | Always |
| **Elastic deformation** | 2x | For small datasets |
| **GAN synthesis** | 5-10x | When <100 images |
| **Mixup/CutMix** | 2x | For regularization |
| **Test-time augmentation** | N/A | During inference |

**Effective Dataset Size Formula:**
```
Effective Size = Raw Images × Augmentation Factor

Example: 100 images × 10x augmentation = 1000 effective training samples
```

---

### 3.5 Annotation Guidelines for Doctors

```
┌─────────────────────────────────────────────────────────────────┐
│                    WHAT TO ANNOTATE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Vertebral Bodies (Minimum):                                    │
│  ┌─────┐                                                        │
│  │ L1  │ ← Label each vertebra with standardized name          │
│  ├─────┤                                                        │
│  │ L2  │ ← Draw tight bounding box or polygon                  │
│  ├─────┤                                                        │
│  │ L3  │ ← Include endplates in annotation                     │
│  ├─────┤                                                        │
│  │ L4  │                                                        │
│  ├─────┤                                                        │
│  │ L5  │                                                        │
│  └─────┘                                                        │
│                                                                 │
│  Additional (Optional):                                         │
│  • Intervertebral disc spaces                                   │
│  • Spinous processes                                            │
│  • Pedicles (for screw planning)                               │
│  • Sacrum (S1)                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. FDA-Approved Commercial Solutions (Reference)

If you need an immediate solution without building from scratch:

| Product | Vendor | Modality | FDA Status | Key Feature |
|---------|--------|----------|------------|-------------|
| **CoLumbo** | ImageBiopsy Lab | MRI | FDA 510(k) | Pre-populated reports, 55% time savings |
| **MSKai** | - | MRI | FDA Cleared | Segmentation + labeling + measurements |
| **CINA-CSpine** | Avicenna.AI | CT | FDA Cleared | Cervical fracture detection |
| **CINA-VCF** | Avicenna.AI | CT | FDA Cleared | Vertebral compression fractures |
| **HealthOST** | Nanox.AI | CT | FDA Cleared | Bone health, vertebral labeling |
| **Spine Dot Engine** | Siemens | MRI | - | Automated spine labeling |

---

## 6. Recommended Approach Summary

### For Your Specific Task (2D X-ray Vertebrae Labeling)

```
┌─────────────────────────────────────────────────────────────────┐
│                 RECOMMENDED IMPLEMENTATION                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  PHASE 1: Immediate POC (1-2 weeks)                            │
│  ├── Use: TotalSegmentator or MedSAM                           │
│  ├── Why: Zero training, instant results                        │
│  └── Goal: Validate feasibility with doctor's images           │
│                                                                 │
│  PHASE 2: Custom Model (4-8 weeks)                             │
│  ├── Architecture: VertXNet (U-Net + Mask R-CNN)               │
│  ├── Framework: MONAI + PyTorch                                 │
│  ├── Training: 50-100 annotated X-rays                         │
│  └── Expected: Dice > 0.88 for vertebrae                       │
│                                                                 │
│  PHASE 3: Production (2-4 weeks)                               │
│  ├── Inference: ONNX Runtime / TensorRT                        │
│  ├── API: FastAPI with DICOM support                           │
│  ├── Integration: Web viewer + automatic labeling              │
│  └── Validation: Clinical validation with doctors              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Key Decisions

| Question | Recommendation |
|----------|----------------|
| GenAI or Classic AI? | **Classic AI** (nnU-Net/VertXNet) for production |
| Which model for 2D X-ray? | **VertXNet** (specifically designed for X-ray) |
| Which model for 3D CT/MRI? | **nnU-Net** or **TotalSpineSeg** |
| How many training images? | Start with 50, aim for 200+ |
| Annotation format? | Pixel-level masks (not just bounding boxes) |

---

## Sources

- [VertXNet - Nature Scientific Reports](https://www.nature.com/articles/s41598-023-49923-3)
- [nnU-Net GitHub](https://github.com/MIC-DKFZ/nnUNet)
- [TotalSpineSeg GitHub](https://github.com/neuropoly/totalspineseg)
- [TotalSegmentator GitHub](https://github.com/wasserth/TotalSegmentator)
- [MedSAM - ArXiv](https://arxiv.org/abs/2304.12306)
- [SAM for Lumbar Spine MRI - MDPI](https://www.mdpi.com/1424-8220/25/12/3596)
- [CTSpine1K Dataset](https://github.com/MIRACLE-Center/CTSpine1K)
- [GANs for Spine Imaging - ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0720048X24000299)
- [AI in Spinal Imaging - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11224760/)
- [CoLumbo AI Software](https://columbo.me/)
- [Avicenna.AI FDA Clearance](https://www.prnewswire.com/news-releases/avicennaai-lands-fda-clearance-for-ai-tool-that-detects-cervical-spine-fracture-302253134.html)

---

*Document generated: February 4, 2026*
*Project: Spine Operation Management - AIRRSIR*
