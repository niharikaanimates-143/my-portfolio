export type DisciplineId =
  | 'all'
  | 'graphic-logo'
  | 'anime-character'
  | 'animation-2d-3d'
  | 'motion-video'
  | 'ugc-production'
  | 'commercial-ads';

export type MotionPreset =
  | 'showreel'
  | 'anime_embers'
  | 'motion_type'
  | 'ugc_vertical'
  | 'commercial_sweep'
  | 'brand_monolith';

export type ThreeModelId =
  | 'origami_crane'
  | 'horology_tourbillon'
  | 'kinetic_monolith';

export interface ProjectMediaSlide {
  id: string;
  type: 'image' | 'motion' | '3d';
  label: string;
  caption: string;
  imageUrl?: string;
  motionPreset?: MotionPreset;
  threeModelId?: ThreeModelId;
  fps?: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  discipline: Exclude<DisciplineId, 'all'>;
  disciplineLabel: string;
  client: string;
  year: string;
  role: string;
  durationOrScope: string;
  featuredSize: 'large' | 'standard' | 'wide';
  coverImage?: string;
  coverMotionPreset?: MotionPreset;
  has3DViewer?: boolean;
  threeModelId?: ThreeModelId;
  summary: string;
  executionNotes: string;
  deliverables: string[];
  tools: string[];
  outcomeMetric: string;
  mediaSlides: ProjectMediaSlide[];
}

export interface UgcCampaign {
  id: string;
  brand: string;
  title: string;
  category: string;
  hookTimestamp: string;
  hookScript: string;
  duration: string;
  retentionMetric: string;
  conversionOutcome: string;
  preset: MotionPreset;
  accentTint: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const DISCIPLINE_FILTERS: { id: DisciplineId; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'graphic-logo', label: 'Graphic & Logo' },
  { id: 'anime-character', label: 'Anime & Characters' },
  { id: 'animation-2d-3d', label: '2D & 3D Animation' },
  { id: 'motion-video', label: 'Motion & Video' },
  { id: 'ugc-production', label: 'UGC Production' },
  { id: 'commercial-ads', label: 'Commercial Ads' },
];

export const HERO_METRICS = [
  { value: '48+', label: 'Commercial & Brand Campaigns Delivered' },
  { value: '140M+', label: 'Combined Ad, Reel & UGC Views' },
  { value: '24–60 fps', label: 'Cel Anime, 2D Rigging & 3D Pipelines' },
  { value: '3.8x', label: 'Average Paid Social Creative ROAS Lift' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kurogane-anime-pilot',
    title: 'Kurogane: Ember Ronin',
    discipline: 'anime-character',
    disciplineLabel: 'Anime & Character Development',
    client: 'Studio Kaze / Original IP',
    year: '2026',
    role: 'Character Designer & Keyframe Director',
    durationOrScope: '01:45 Pilot Teaser · 24fps Cel',
    featuredSize: 'large',
    coverImage: '/src/assets/images/bento_anime_character_1796575594483.jpg',
    coverMotionPreset: 'anime_embers',
    summary:
      'Original dark-fantasy anime character bible, dynamic keyframe animation cuts, and composite cel-shading lookbook for an episodic pilot.',
    executionNotes:
      'Built from tight hand-inked genga keyframes on twos and ones, layered with volumetric ember passes, directional rim highlights, and distressed ink grain to bridge classic 1990s OVA weight with modern theatrical compositing.',
    deliverables: [
      'Full Character Turnarounds & Expression Sheets',
      '28 Hand-Inked Keyframe Action Cuts',
      'Custom Cel-Shading & Ember Compositing Pipeline',
      'Weapon & Armor Prop Blueprints',
    ],
    tools: ['Clip Studio Paint EX', 'After Effects', 'TVPaint', 'DaVinci Resolve'],
    outcomeMetric: '2.4M organic teaser views in 14 days · Official Selection, Tokyo Indie AniFest',
    mediaSlides: [
      {
        id: 'kurogane-keyframe',
        type: 'image',
        label: 'Key Animation C042',
        caption: 'Final composite keyframe C042 featuring dual-blade ember refraction and ink smear frames.',
        imageUrl: '/src/assets/images/bento_anime_character_1796575594483.jpg',
      },
      {
        id: 'kurogane-motion',
        type: 'motion',
        label: 'Animated Ember Cut',
        caption: 'Auto-playing 24fps particle & silhouette lighting loop from Sequence 04.',
        motionPreset: 'anime_embers',
        fps: 24,
      },
    ],
  },
  {
    id: 'chrono-origami-3d',
    title: 'Chrono Origami: Biomechanical Crane',
    discipline: 'animation-2d-3d',
    disciplineLabel: '2D & 3D Animation',
    client: 'Kyoto Design Biennale',
    year: '2026',
    role: '3D Director, Rigging & Look-Dev',
    durationOrScope: '00:52 Exhibition Film · 60fps',
    featuredSize: 'standard',
    coverImage: '/src/assets/images/bento_3d_animation_1796575596448.jpg',
    coverMotionPreset: 'showreel',
    has3DViewer: true,
    threeModelId: 'origami_crane',
    summary:
      'Procedural hard-surface origami rig combining carbon-weave shaders, articulated brass hinges, and inverse-kinematic wing choreography.',
    executionNotes:
      'Engineered an articulated 11-segment mechanical wing rig with physically calibrated anisotropy on brushed brass joints and micro-textured obsidian carbon plates, lit with virtual studio softboxes.',
    deliverables: [
      'Sub-D Hard-Surface Modeling & IK Wing Rig',
      'PBR Carbon & Anisotropic Brass Shaders',
      '60fps Exhibition Loop & Real-Time WebGL Asset',
    ],
    tools: ['Blender', 'Octane Render', 'Three.js', 'After Effects'],
    outcomeMetric: 'Featured centerpiece across 3 international motion design exhibitions',
    mediaSlides: [
      {
        id: 'crane-3d',
        type: '3d',
        label: 'Interactive 3D Rig',
        caption: 'Inspect the multi-part biomechanical crane construct in real time. Drag to orbit and switch materials.',
        threeModelId: 'origami_crane',
      },
      {
        id: 'crane-still',
        type: 'image',
        label: 'Octane Beauty Pass',
        caption: 'Final 4K studio rim-lit beauty pass rendered at 60fps.',
        imageUrl: '/src/assets/images/bento_3d_animation_1796575596448.jpg',
      },
      {
        id: 'crane-motion',
        type: 'motion',
        label: 'Motion Timing Study',
        caption: 'Real-time kinetic arc and wingbeat easing curve preview.',
        motionPreset: 'showreel',
        fps: 60,
      },
    ],
  },
  {
    id: 'aethel-brand-identity',
    title: 'Aethel Essences — Identity & Packaging',
    discipline: 'graphic-logo',
    disciplineLabel: 'Graphic & Logo Designing',
    client: 'Aethel London',
    year: '2025',
    role: 'Lead Brand & Graphic Designer',
    durationOrScope: 'Complete Identity System · Print & Digital',
    featuredSize: 'standard',
    coverImage: '/src/assets/images/bento_brand_identity_1796575596524.jpg',
    has3DViewer: true,
    threeModelId: 'kinetic_monolith',
    summary:
      'Architectural monogram, custom serif-grotesque typographic system, and blind-debossed tactile packaging for a luxury fragrance house.',
    executionNotes:
      'Constructed a modular square ligature monogram balanced at 1:1.618 proportions, paired with hot-stamped satin gold foil on dyed charcoal cotton board and basalt presentation monoliths.',
    deliverables: [
      'Geometric Monogram & Wordmark Construction',
      'Rigid Box & Tactile Emboss Packaging Specs',
      '120-Page Editorial Brand Guidelines',
      '3D Monogram Flagship Motion Stinger',
    ],
    tools: ['Illustrator', 'InDesign', 'Blender', 'Figma'],
    outcomeMetric: '+62% wholesale stockist inquiries across London & Tokyo flagship launches',
    mediaSlides: [
      {
        id: 'aethel-packaging',
        type: 'image',
        label: 'Packaging & Monogram',
        caption: 'Matte basalt unboxing suite with satin gold foil AE emblem.',
        imageUrl: '/src/assets/images/bento_brand_identity_1796575596524.jpg',
      },
      {
        id: 'aethel-3d',
        type: '3d',
        label: '3D Brand Monolith',
        caption: 'Interactive 3D architectural emblem sculpture crafted for flagship store displays.',
        threeModelId: 'kinetic_monolith',
      },
      {
        id: 'aethel-motion',
        type: 'motion',
        label: 'Identity Stinger',
        caption: 'Minimalist typographic reveal stinger for digital campaigns.',
        motionPreset: 'brand_monolith',
        fps: 60,
      },
    ],
  },
  {
    id: 'aura-gt-commercial',
    title: 'Aura GT — Nocturnal Launch Film',
    discipline: 'commercial-ads',
    disciplineLabel: 'Commercial Advertisements',
    client: 'Aura Mobility Europe',
    year: '2026',
    role: 'Commercial Director & Lead Compositor',
    durationOrScope: '00:45 Hero Spot + 6 Cutdowns',
    featuredSize: 'wide',
    coverImage: '/src/assets/images/bento_commercial_ad_1796575597223.jpg',
    coverMotionPreset: 'commercial_sweep',
    summary:
      'Anamorphic automotive launch spot blending wet-asphalt practical photography, architectural light-strip extensions, and custom sound pacing.',
    executionNotes:
      'Directed dusk-to-blue-hour location plates under brutalist concrete arches, extending sodium-amber architectural strips in Nuke/After Effects and grading on a 35mm Kodak 2383 emulation LUT.',
    deliverables: [
      '45s Hero Broadcast & Cinema Commercial',
      '6 Paid-Social Aspect Ratio Cutdowns (16:9 / 9:16)',
      'Custom Anamorphic Grade & Title Package',
    ],
    tools: ['DaVinci Resolve', 'After Effects', 'Cinema 4D', 'RED V-Raptor'],
    outcomeMetric: '18.6M campaign impressions · 41% lower cost-per-lead vs. previous launch',
    mediaSlides: [
      {
        id: 'aura-still',
        type: 'image',
        label: 'Anamorphic Hero Frame',
        caption: 'Blue-hour location hero plate with custom sodium-amber architectural reflections.',
        imageUrl: '/src/assets/images/bento_commercial_ad_1796575597223.jpg',
      },
      {
        id: 'aura-reel',
        type: 'motion',
        label: 'Commercial Cut Preview',
        caption: 'Auto-playing anamorphic pacing & kinetic title overlay pass.',
        motionPreset: 'commercial_sweep',
        fps: 24,
      },
    ],
  },
  {
    id: 'kinetic-type-showreel',
    title: 'Niharika Animates 2026 Motion & Editing Reel',
    discipline: 'motion-video',
    disciplineLabel: 'Video Editing & Motion Graphics',
    client: 'Selected Agency Collaborations',
    year: '2026',
    role: 'Motion Designer & Offline/Online Editor',
    durationOrScope: '01:20 Master Showreel · 60fps',
    featuredSize: 'standard',
    coverImage: '/src/assets/images/hero_director_showreel_1796575595977.jpg',
    coverMotionPreset: 'motion_type',
    summary:
      'High-tempo montage of kinetic typography title sequences, HUD interface overlays, match-cut commercial edits, and broadcast bumpers.',
    executionNotes:
      'Edited strictly to transient percussion markers with custom easing expressions, sub-frame motion blur, and bespoke typographic grids built to hold viewer attention through every transition.',
    deliverables: [
      'Master 4K 60fps Motion & Edit Showreel',
      'Modular Kinetic Type System Templates',
      'Broadcast Sound-Design & Stem Mix',
    ],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Spline'],
    outcomeMetric: '82% average watch-through rate across agency creative director reviews',
    mediaSlides: [
      {
        id: 'reel-motion',
        type: 'motion',
        label: 'Play Motion Sequence',
        caption: 'Live 60fps kinetic typography and rhythm-cut editorial sequence.',
        motionPreset: 'motion_type',
        fps: 60,
      },
      {
        id: 'reel-studio',
        type: 'image',
        label: 'Color & Edit Suite',
        caption: 'Dual-monitor reference grading and storyboard workstation.',
        imageUrl: '/src/assets/images/hero_director_showreel_1796575595977.jpg',
      },
    ],
  },
  {
    id: 'kanso-horology-3d-ad',
    title: 'Kanso Calibre 09 — Horology Film',
    discipline: 'commercial-ads',
    disciplineLabel: 'Commercial Advertisements',
    client: 'Kanso Watchmakers',
    year: '2025',
    role: '3D Product Director & Motion Designer',
    durationOrScope: '00:30 Macro CGI Campaign',
    featuredSize: 'standard',
    coverMotionPreset: 'showreel',
    has3DViewer: true,
    threeModelId: 'horology_tourbillon',
    summary:
      'Macro CGI product launch revealing internal brushed-brass balance bridges, bevelled sapphire domes, and zero-gravity mechanical assembly.',
    executionNotes:
      'Built every bevel, gear tooth, and synthetic ruby bearing to millimeter tolerance, pairing micro-scratched roughness maps with dramatic warm key lighting.',
    deliverables: [
      '30s Macro CGI Launch Film',
      'Interactive WebGL Product Turntable',
      'DOOH Vertical Billboards (Tokyo & Zurich)',
    ],
    tools: ['Cinema 4D', 'Redshift', 'Three.js', 'After Effects'],
    outcomeMetric: 'Sold out 500-piece limited edition within 36 hours of campaign launch',
    mediaSlides: [
      {
        id: 'kanso-3d',
        type: '3d',
        label: 'Interactive Calibre 3D',
        caption: 'Orbit and inspect the procedural horology escapement mechanism in real time.',
        threeModelId: 'horology_tourbillon',
      },
      {
        id: 'kanso-motion',
        type: 'motion',
        label: 'Macro Motion Loop',
        caption: 'Simulated depth-of-field mechanical motion sequence.',
        motionPreset: 'showreel',
        fps: 60,
      },
    ],
  },
  {
    id: 'aura-ritual-ugc',
    title: 'Botanical Ritual — High-Converting UGC Suite',
    discipline: 'ugc-production',
    disciplineLabel: 'UGC Video Production',
    client: 'Solis Skincare',
    year: '2026',
    role: 'UGC Creative Strategist, Shooter & Editor',
    durationOrScope: '12 Vertical Reels · 9:16',
    featuredSize: 'standard',
    coverMotionPreset: 'ugc_vertical',
    summary:
      'Creator-native 9:16 short-form video suite engineered around 3-second visual pattern interrupts, ASMR texture macros, and crisp dynamic subtitles.',
    executionNotes:
      'Replaced overly polished studio tropes with handheld natural window lighting, punchy 0.8s hook pacing, tactile product pours, and clean editorial caption framing.',
    deliverables: [
      '12 Modular Hook + Body + CTA Variants',
      'ASMR Macro Texture B-Roll Library',
      'Paid-Social Retention & Creative Audit',
    ],
    tools: ['Sony FX3', 'CapCut Pro / Premiere', 'After Effects', 'Rode Wireless Pro'],
    outcomeMetric: '3.6x ROAS across Meta & TikTok · 44% 3-second thumb-stop rate',
    mediaSlides: [
      {
        id: 'ugc-reel-preview',
        type: 'motion',
        label: '9:16 Vertical Reel Cut',
        caption: 'Interactive hook-to-CTA vertical motion graphics breakdown.',
        motionPreset: 'ugc_vertical',
        fps: 60,
      },
    ],
  },
];

export const UGC_CAMPAIGNS: UgcCampaign[] = [
  {
    id: 'ugc-solis',
    brand: 'Solis Botanicals',
    title: 'Texture-First 3s Hook Series',
    category: 'Skincare & Beauty UGC',
    hookTimestamp: '00:00 – 00:02.4',
    hookScript: 'Macro amber dropper freeze-frame into split-screen skin-barrier test.',
    duration: '00:28',
    retentionMetric: '46% Thumb-Stop Rate',
    conversionOutcome: '3.6x Paid ROAS',
    preset: 'ugc_vertical',
    accentTint: '#C084FC',
  },
  {
    id: 'ugc-veloce',
    brand: 'Veloce Audio',
    title: 'ASMR Tactile Unboxing & Sound Cut',
    category: 'Consumer Tech UGC',
    hookTimestamp: '00:00 – 00:01.8',
    hookScript: 'Magnetic anodized case snap synced to sub-bass riser and waveform overlay.',
    duration: '00:22',
    retentionMetric: '51% Hold at 10s',
    conversionOutcome: '-34% CPA Reduction',
    preset: 'motion_type',
    accentTint: '#E9D5FF',
  },
  {
    id: 'ugc-kanso-brew',
    brand: 'Kanso Roasters',
    title: '60s Morning Ritual Storyboard',
    category: 'Lifestyle & Beverage UGC',
    hookTimestamp: '00:00 – 00:03.0',
    hookScript: 'Overhead pour-over steam silhouette paired with kinetic tasting notes.',
    duration: '00:34',
    retentionMetric: '4.1M Organic Views',
    conversionOutcome: '2.9x Subscription Lift',
    preset: 'commercial_sweep',
    accentTint: '#A855F7',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Before working with Niharika Animates, our paid launch creatives stalled at a 1.4% click-through rate because they felt generic. Her nocturnal launch film and kinetic social cutdowns lifted CTR to 3.9% and cut our cost-per-lead by 41% within three weeks.',
    author: 'Elena Rostova',
    role: 'VP of Brand Marketing',
    organization: 'Aura Mobility Europe',
    outcome: '41% Lower Cost-Per-Lead',
  },
  {
    id: 'test-2',
    quote:
      'Few directors can move seamlessly between hand-drawn anime keyframing and precision 3D product animation. Niharika delivered our entire character lookbook and 60fps exhibition centerpiece ahead of schedule with zero creative drift.',
    author: 'Kenji Takahashi',
    role: 'Executive Producer',
    organization: 'Studio Kaze',
    outcome: '2.4M Organic Teaser Views',
  },
  {
    id: 'test-3',
    quote:
      'Niharika rebuilt our packaging identity and paired it with UGC reels that actually felt native to mobile feeds. Wholesale stockist inquiries jumped 62% in our first quarter post-rebrand.',
    author: 'Marcus Sterling',
    role: 'Creative Co-Founder',
    organization: 'Aethel London',
    outcome: '+62% Stockist Inquiries',
  },
];

export const BRAND_SPECIMENS = [
  {
    id: 'aethel',
    name: 'Aethel Essences',
    sector: 'Luxury Fragrance & Packaging',
    year: '2025',
    palette: ['#07040F', '#2E1E4F', '#C084FC'],
    notes: 'Square architectural ligature with 1:1.618 optical stem contrast for blind debossing and satin foil.',
  },
  {
    id: 'kuroi',
    name: 'Kuroi Architects',
    sector: 'Brutalist Spatial Practice',
    year: '2026',
    palette: ['#07040F', '#3B2667', '#F3E8FF'],
    notes: 'Cantilevered geometric grid emblem derived from structural concrete elevation proportions.',
  },
  {
    id: 'solstice',
    name: 'Solstice Audio',
    sector: 'Analog Synthesizer Hardware',
    year: '2025',
    palette: ['#07040F', '#4C1D95', '#E879F9'],
    notes: 'Harmonic phase-wave mark calibrated for silk-screened anodized aluminum faceplates.',
  },
];

export const PIPELINE_TOOLS = [
  { discipline: 'Graphic & Brand', stack: 'Illustrator · InDesign · Figma · Glyph Grids' },
  { discipline: 'Anime & 2D Cel', stack: 'Clip Studio Paint EX · TVPaint · Spine 2D' },
  { discipline: '3D & Look-Dev', stack: 'Blender · Cinema 4D · Octane · Three.js' },
  { discipline: 'Video, Motion & Grade', stack: 'After Effects · Premiere Pro · DaVinci Resolve' },
];
