// Single source of truth for work case-study data.
// Kept in its own module because Astro hoists getStaticPaths() out of the
// page's frontmatter scope: a `const projects` declared in the page itself is
// NOT visible there (-> "ReferenceError: projects is not defined").
// Module-level imports ARE available inside getStaticPaths().
export const projects = {
	'work-01': {
		key: 'bagikuy', finalImage: '/images/work-01/project-img-01-5.jpg', client: 'Bagikuy', service: 'Subtitle Translator', tool: 'Subtitle Edit',
		heroImage: '/images/works/project-01.jpg', gallery: ['/images/work-01/project-img-01-2.jpg','/images/work-01/project-img-01-3.jpg','/images/work-01/project-img-01-4.jpg'],
		overview: 'For Bagikuy, I helped translate a 10-episode Japanese drama into Indonesian. The project included contextual cross-cultural dialogue translation and a clean, readable subtitle presentation to ensure viewer comfort.',
		results: 'The subtitle translation project for Bagikuy resulted in a natural, immersive viewing experience that stays true to the original emotions of the story.',
		outcomes: ['Translator’s notes','Consistent casual language','Grammar review and proofreading'],
	},
	'work-02': {
		key: 'kakkofun', finalImage: '/images/work-02/project-02-5.jpg', client: 'Kakkofun', service: 'Subtitle Timecoder', tool: 'Subtitle Edit',
		heroImage: '/images/works/project-02.jpg', gallery: ['/images/work-02/project-02-2.jpg','/images/work-02/project-02-3.jpg','/images/work-02/project-02-4.jpg'],
		overview: 'For Kakkofun, I assisted with subtitle timecoding for several Japanese films into Indonesian. The work included accurate subtitle durations, frame-by-frame synchronization with dialogue, and reading-rhythm adjustments for viewer comfort.',
		results: 'The subtitle timecoding project for Kakkofun resulted in precise reading tempo, seamless narrative flow, and a cinematic experience without distracting subtitle delays or overly fast text.',
		outcomes: ['Accurate subtitle timing','Frame-by-frame synchronization','Comfortable reading rhythm'],
	},
	'work-03': {
		key: 'nuansa', finalImage: '/images/work-03/project-03-5.jpg', client: 'Nuansa', service: 'Editorial Design', tool: 'Adobe InDesign',
		heroImage: '/images/works/project-03.jpg', gallery: ['/images/work-03/project-03-2.jpg','/images/work-03/project-03-3.jpg','/images/work-03/project-03-4.jpg'],
		overview: 'For Nuansa, I assisted with campus magazine design. The project covered visual design from the cover through the full magazine layout, including typography, structured grids, illustrations, and photography.',
		results: 'The magazine design project for Nuansa resulted in an aesthetic, professional, and readable visual presentation that communicates editorial content effectively.',
		outcomes: ['Harmonious typography','Structured page grids','Cohesive editorial visuals'],
	},
} as const;

export type ProjectSlug = keyof typeof projects;
