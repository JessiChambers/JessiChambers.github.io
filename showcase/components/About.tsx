import { Link } from "../../Jacinth/src";

const principles = [
    {
        icon: "fa-users",
        title: "User-Centered Design",
        description:
            "Interfaces should adapt to the needs of their users, not require users to adapt to the interface."
    },
    {
        icon: "fa-layer-group",
        title: "Maintainable Architecture",
        description:
            "Reusable systems should reduce complexity rather than simply redistribute it."
    },
    {
        icon: "fa-universal-access",
        title: "Accessibility & Responsiveness",
        description:
            "Accessibility and responsive behavior should be considered throughout development, not added afterward."
    },
    {
        icon: "fa-code",
        title: "Purposeful Engineering",
        description:
            "Technology should be chosen to solve the problem, rather than allowing the technology to define the solution."
    }
];

const expertise = [
    {
        title: "Front-End Engineering",
        skills: [
            "HTML", "CSS", "JavaScript",
            "TypeScript", "React", "Angular"
        ]
    },
    {
        title: "Interface Design",
        skills: [
            "Responsive Layouts",
            "Design Systems",
            "Component Architecture",
            "UI/UX",
            "Accessibility"
        ]
    },
    {
        title: "Development Practices",
        skills: [
            "Git",
            "Jest",
            "React Testing Library",
            "REST APIs",
            "Vite"
        ]
    }
];

export function About() {
    return (
        <main className="about-page">
            <div className="about-content">
                <section className="about-introduction">
                    <h1>Hi, I'm Jessica Chambers.</h1>

                    <p className="about-subtitle">
                        Senior Software Developer | UI & UX Engineering
                    </p>

                    <p>
                        I'm a software developer who specializes in
                        building intuitive, responsive, and maintainable
                        user interfaces. My work sits at the intersection
                        of engineering and design, where technical
                        decisions directly influence how people experience
                        an application.
                    </p>

                    <p>
                        I particularly enjoy solving complex interface
                        problems, creating reusable styling and component
                        systems, and finding ways to make information more
                        approachable without sacrificing functionality.
                    </p>
                </section>

                <section className="about-section">
                    <h2>How I Approach Development</h2>

                    <div className="about-principles">
                        {principles.map(principle => (
                            <div
                                className="about-principle"
                                key={principle.title}
                            >
                                <i
                                    className={`fa-light ${principle.icon}`}
                                    aria-hidden="true"
                                />

                                <h3>{principle.title}</h3>

                                <p>{principle.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="about-section">
                    <h2>Technical Expertise</h2>

                    <div className="about-expertise">
                        {expertise.map(group => (
                            <div key={group.title}>
                                <h3>{group.title}</h3>

                                <ul className="about-skills">
                                    {group.skills.map(skill => (
                                        <li key={skill}>
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="about-section">
                    <h2>About Jacinth</h2>

                    <p>
                        Jacinth is an independent exploration of the
                        principles that guide my professional work.
                        It provides a space to experiment with modern
                        CSS, reusable component architecture, dynamic
                        design systems, and responsive information
                        presentation.
                    </p>

                    <p>
                        The demonstrations in this portfolio are
                        original implementations that explore not only
                        how interfaces can be built, but why particular
                        design and engineering decisions matter.
                    </p>

                    <div className="about-actions">
                        <Link 
                            href="#/demos"
                            variant="royal-air"
                            edge="solid"
                            corner="pill"
                        >
                            Explore the Demonstrations
                            <i
                                className="fa-light fa-arrow-right"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}