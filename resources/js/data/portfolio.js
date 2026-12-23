import {
    SiBootstrap,
    SiCss,
    SiGit,
    SiHtml5,
    SiJavascript,
    SiJquery,
    SiLaravel,
    SiMongodb,
    SiMysql,
    SiNodedotjs,
    SiPhp,
    SiReact,
    SiTailwindcss,
} from '@icons-pack/react-simple-icons';

export const profile = {
    name: 'Sameer Memon',
    headline: 'Full-stack developer building practical web experiences with React, Laravel and PHP.',
    intro:
        'I enjoy turning real problems into clear, reliable web products — from database-backed features and APIs to polished, responsive interfaces.',
    about: [
        'I am a Software Engineering graduate from the University of Sindh with hands-on experience across full-stack and front-end development. I have worked on production-style interfaces, backend features and database operations through internships and academic projects.',
        'I like understanding a feature end to end: how the data is modelled, how the application behaves, and how the experience feels to the person using it. I value clear communication, thoughtful problem-solving and maintainable code.',
    ],
    location: 'Hyderabad, Sindh, Pakistan',
    email: 'sameermemon3799@gmail.com',
    github: 'https://github.com/sameermem0n',
    linkedin: 'https://www.linkedin.com/in/sameer-memon-/',
    cv: '/Sameer_Memon_CV.pdf',
};

export const facts = [
    { label: 'Location', value: 'Hyderabad, Sindh, Pakistan' },
    { label: 'Education', value: 'BS Software Engineering · University of Sindh' },
    { label: 'Recent experience', value: 'Full Stack Developer Intern · PSEB' },
];

export const skillGroups = [
    {
        title: 'Front end',
        items: [
            { name: 'JavaScript', Icon: SiJavascript },
            { name: 'React', Icon: SiReact },
            { name: 'HTML5', Icon: SiHtml5 },
            { name: 'CSS3', Icon: SiCss },
            { name: 'Tailwind CSS', Icon: SiTailwindcss },
            { name: 'Bootstrap', Icon: SiBootstrap },
            { name: 'jQuery', Icon: SiJquery },
        ],
    },
    {
        title: 'Back end',
        items: [
            { name: 'PHP', Icon: SiPhp },
            { name: 'Laravel', Icon: SiLaravel },
            { name: 'Node.js', Icon: SiNodedotjs },
        ],
    },
    {
        title: 'Databases',
        items: [
            { name: 'MySQL', Icon: SiMysql },
            { name: 'MongoDB', Icon: SiMongodb },
            { name: 'SQL' },
        ],
    },
    {
        title: 'Tools',
        items: [{ name: 'Git', Icon: SiGit }, { name: 'Testing and debugging' }],
    },
];

export const strengths = 'Problem-solving, team collaboration and clear communication.';

export const experience = [
    {
        role: 'Full Stack Developer Intern',
        company: 'Pakistan Software Export Board',
        place: 'Jamshoro',
        period: 'Nov 2025 – Apr 2026',
        points: [
            'Developed web applications using PHP, Laravel and MySQL.',
            'Implemented database operations and backend functionality.',
            'Built responsive user interfaces with HTML, CSS and JavaScript.',
            'Took part in testing, debugging and application maintenance.',
        ],
    },
    {
        role: 'Front-End Developer Intern',
        company: 'DevelopersHub Corporation',
        place: 'Remote, Islamabad',
        period: 'Nov 2024 – Jan 2025',
        points: [
            'Developed E-Mart, a responsive e-commerce website using HTML5, CSS3, Tailwind CSS and JavaScript.',
            'Focused on user-friendly UI and clean code practices.',
        ],
    },
    
];

export const projects = [
    {
        title: 'Awami Hospital Management Website',
        period: 'Nov – Dec 2025',
        description:
            'A responsive healthcare website with service information, department details and appointment-related features.',
        tags: ['React', 'Tailwind CSS', 'JavaScript'],
        link: 'https://awami-hospital-management-website-lr64cs6zq.vercel.app/',
        sourceLink: 'https://github.com/sameermem0n/Awami_Hospital_Management_Website',
        kind: 'hospital',
        featured: true,
    },
    {
        title: 'Ora CRM',
        period: 'Jan – Mar 2026',
        description:
            'A Laravel CRM system. I improved the user interfaces, built backend features, modified existing modules and enhanced database-driven functionality.',
        tags: ['Laravel', 'PHP', 'MySQL'],
        sourceLink: 'https://github.com/sameermem0n/Ora-CRM',
        kind: 'crm',
    },
    {
        title: 'E-Mart',
        period: 'Nov 2024 – Jan 2025',
        description: 'A responsive e-commerce website built during the DevelopersHub internship.',
        tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
        link: 'https://e-mart-liart.vercel.app',
        sourceLink: 'https://github.com/sameermem0n/E-Mart-',
        kind: 'store',
    },
    {
        title: 'PasteVault',
        period: 'May 2026',
        description: 'A responsive paste manager for creating, updating, and viewing saved text snippets.',
        tags: ['React', 'Tailwind CSS', 'Redux Toolkit'],
        category: 'PASTE MANAGEMENT APP',
        sourceLink: 'https://github.com/sameermem0n/Paste-Vault',
    },
    {
        title: 'WFashion',
        period: 'May 2026',
        description: 'A responsive fashion storefront with product collections, promotions, and shopping UI.',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        link: 'https://w-fashion-ecommerce-website.vercel.app/',
        sourceLink: 'https://github.com/sameermem0n/WFashion-ecommerce-website',
        previewImage: '/images/wfashion-preview.png',
        kind: 'store',
    },
    {
        title: 'Online Mock Test Service',
        period: 'Final year project, 2023',
        description:
            'A national-level online examination platform with a JavaScript front end and a PHP and MySQL back end.',
        tags: ['PHP', 'MySQL', 'React', 'Backbone.js', 'jQuery'],
        kind: 'exam',
    },
    {
        title: 'To-do App',
        period: 'Sep 2024',
        description: 'A simple task manager with add, edit, and delete actions for everyday to-dos.',
        tags: ['React', 'JavaScript', 'CSS'],
        sourceLink: 'https://github.com/sameermem0n/To-do-App',
        kind: 'productivity',
    },
];

export const education = {
    degree: 'BS in Software Engineering',
    school: 'University of Sindh, Jamshoro',
    period: 'Dec 2018 – May 2024',
    coursework:
        'Object-oriented programming, database management systems, web development, software testing, software project management and data structures.',
};
