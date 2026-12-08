const whatsappMessage =
  'Hello Balamurugan, I visited your portfolio and would like to discuss a project.'

export const profile = {
  name: 'Balamurugan.V',
  role: 'Business Design Specialist',
  headline: 'Transforming Complex Ideas into Powerful Visual Presentations.',
  description:
    'Specialized in creating impactful business presentations, executive decks, pitch decks, infographics and data visualizations that communicate ideas with clarity.',
  phone: '9884262392',
  phoneHref: 'tel:9884262392',
  email: 'velubala2001@gmail.com',
  emailHref: 'mailto:velubala2001@gmail.com',
  location: 'Villupuram, Tamil Nadu, India',
  resumePath: '/Balamurugan-Resume.pdf',
  whatsappNumber: '+91 98842 62392',
  whatsappHref: `https://wa.me/919884262392?text=${encodeURIComponent(whatsappMessage)}`,
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const aboutParagraphs = [
  'Detail-oriented Presentation Specialist with proven expertise in corporate slide design, high-stakes pitch decks, and data visualization. Skilled in translating complex business strategies, financial data, and client requirements into executive-ready, brand-consistent visual narratives.',
  'Proficient in industry-standard tools like PowerPoint and ThinkCell, with a strong grasp of visual hierarchy, custom layout composition, and corporate storytelling.',
]

export const aboutHighlights = [
  { label: 'Executive-ready decks', value: 'Corporate & pitch' },
  { label: 'Data visualization', value: 'Charts & infographics' },
  { label: 'Brand consistency', value: 'Every deliverable' },
]

export const experiences = [
  {
    company: 'Visual Sculptors Design Services PVT LTD',
    location: 'Chennai',
    position: 'Business Design Specialist',
    duration: 'May 2024 – December 2026',
    summary:
      'Leading the design of business-critical presentations and visual frameworks for strategic and client-facing communication.',
    points: [
      'Designed business and client-facing PowerPoint presentations to support strategic discussions, proposals, and internal communications.',
      'Converted complex business requirements, data, and ideas into structured slides, ensuring clarity, accuracy, and executive readability.',
      'Developed infographics, charts, and visual frameworks to improve decision-making and stakeholder engagement.',
      'Applied strong principles of visual hierarchy, layout composition, typography, and content flow across presentation decks.',
      'Maintained brand consistency and presentation standards across all deliverables.',
      'Collaborated with cross-functional teams to align presentation narratives with business goals and client expectations.',
      'Supported conceptual slide design, including frameworks, diagrams, and process flows for business storytelling.',
    ],
  },
  {
    company: 'RR Donnelley',
    location: 'Nandanam, Chennai – 35',
    position: 'Document Specialist',
    duration: 'October 2022 – May 2023',
    summary:
      'Delivered brand-compliant templates and refined visual assets for enterprise clients.',
    points: [
      'Customized templates for clients, adhering to corporate identity guidelines including colors, fonts, logos and layouts.',
      'Developed and presented design options using diverse infographic styles to communicate complex information effectively.',
      'Digitized and refined hand-drawn visuals and sketches into professional templates.',
      'Refined visual content while maintaining artistic integrity and achieving high-resolution finishes.',
    ],
  },
]

export const skills = [
  {
    title: 'Microsoft PowerPoint',
    description: 'Advanced slide design and animation-ready deck building.',
    icon: 'presentation',
  },
  {
    title: 'Infographics & Visual Storytelling',
    description: 'Turning dense information into clear, engaging visuals.',
    icon: 'palette',
  },
  {
    title: 'Executive Deck & Pitch Deck',
    description: 'High-stakes decks built for decision-makers.',
    icon: 'briefcase',
  },
  {
    title: 'Architecture',
    description: 'Structured slide frameworks and narrative flow.',
    icon: 'layout',
  },
  {
    title: 'Consulting-Style Presentation',
    description: 'Sharp, insight-led decks with a consulting polish.',
    icon: 'building',
  },
  {
    title: 'Data Visualization',
    description: 'Charts and visuals that make data easy to act on.',
    icon: 'chart',
  },
  {
    title: 'Business Storytelling',
    description: 'Connected narratives that align with business goals.',
    icon: 'book',
  },
  {
    title: 'Visual Refining',
    description: 'Polishing layouts, typography and final hi-res finishes.',
    icon: 'sparkles',
  },
  {
    title: 'ThinkCell',
    description: 'Precision consulting charts and data-driven diagrams.',
    icon: 'shapes',
  },
]

export const education = [
  {
    duration: '2018 – 2021',
    institution: 'Sanghamam College of Arts and Science',
    location: 'Annamangalam',
    qualification: 'B.Sc. Computer Science',
    score: 'CGPA: 7.4%',
  },
  {
    duration: '2016 – 2018',
    institution: 'SKDJ Higher Secondary School',
    location: 'Chennai',
    qualification: 'HSC',
    score: '50%',
  },
  {
    duration: '2012 – 2016',
    institution: 'SPMH School',
    location: 'Gengapuram',
    qualification: 'SSLC',
    score: '70%',
  },
]

export const languages = [
  { name: 'Tamil', level: 'Native proficiency' },
  { name: 'English', level: 'Professional proficiency' },
]
