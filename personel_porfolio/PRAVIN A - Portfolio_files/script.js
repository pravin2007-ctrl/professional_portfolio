/*
    Portfolio content data
    ----------------------
    Add, remove, or update projects, achievements, and certifications here.
    The HTML cards/lists are created automatically by the render functions below.
*/
const portfolioData = {
    projects: [
        {
            title: "Electronic Voting System",
            type: "RTL Project",
            categories: ["rtl"],
            visualClass: "vote-system",
            description: "Verilog-based real-time voting system designed during a VLSI hackathon using Xilinx Vivado.",
            link: "https://github.com/ROOBAK-S/DIGITAL_VOTING_SYSTEM",
            linkLabel: "View GitHub"
        },
        {
            title: "Portfolio Website",
            type: "Software Project",
            categories: ["web"],
            visualClass: "web-portfolio",
            description: "Responsive personal portfolio built with HTML, CSS, and JavaScript to present VLSI work and achievements.",
            link: "https://github.com/pravin2007-ctrl/unit_1_FST/tree/main/portfolio",
            linkLabel: "View GitHub"
        },
        {
            title: "Border Intrusion Detection System",
            type: "FPGA Project",
            categories: ["fpga", "rtl"],
            visualClass: "border-system",
            description: "FPGA security system using FSM logic to classify Safe, Alert, and High Alert states in real time.",
            link: "https://github.com/pravin2007-ctrl/border_intrusion_system",
            linkLabel: "View GitHub"
        }
    ],
    achievements: [
        {
            title: "Selected For FOSSEE Circuit Design Internship",
            meta: "Internship",
            image: "./PRAVIN A - Portfolio_files/eSim.jpeg",
            imageAlt: "FOSSEE circuit design achievement",
            description: "Secured a circuit design internship at FOSSEE, IIT Bombay, focused on digital design, SPICE implementation, circuit simulation, and optimization.",
            link: "https://www.linkedin.com/posts/pravin0451p_srieshwar-eshwarites-iitbombay-activity-7384934068783644672-Jnn0"
        },
        {
            title: "Completed CMOS Digital VLSI Design with Top 1%",
            meta: "Certification",
            image: "./PRAVIN A - Portfolio_files/cmos_nptel.jpg",
            imageAlt: "NPTEL achievement",
            description: "Completed the NPTEL CMOS Digital VLSI Design course with Elite Silver and Top 1% recognition, Thisgave deeper understanding of CMOS fundamentals,Combinational & sequential logic design ",
            link: "https://www.linkedin.com/posts/pravin0451p_nptel-vlsi-cmos-share-7456400049351053312-y8Zk?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFPxxOQBGjc6StbkZRP9z53mJT_UZylbTQ0"
        },
        {
            title: "1-TOPS National Chip Tape-Out Finalist",
            meta: "National Level Program",
            image: "./PRAVIN A - Portfolio_files/1_tops.jpg",
            imageAlt: "1-TOPS program finalist achievement",
            description: "Selected as a finalist in the 1-TOPS National Chip Tape-Out Program by VSI and C-DAC, strengthening hands-on exposure to semiconductor design workflows.",
            link: "https://www.linkedin.com/posts/pravin0451p_vlsi-semiconductor-chipdesign-ugcPost-7415679574426009600-Ykq1?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFPxxOQBGjc6StbkZRP9z53mJT_UZylbTQ0"
        },
        {
            title: "Won Special Prize At SelfE Hackathon",
            meta: "Hackathon",
            image: "./PRAVIN A - Portfolio_files/selfe_hack.jpg",
            imageAlt: "SelfE hackathon special prize",
            description: "Earned a special prize at SelfE Hackathon 2024 for an innovative IoT project idea, combining practical problem solving with embedded-system thinking.",
            link: "https://www.linkedin.com/posts/ugcPost-7268647583303012353-dTHE?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFPxxOQBGjc6StbkZRP9z53mJT_UZylbTQ0"
        },
        {
            title: "Completed NPTEL Digital Circuits With Top 2%",
            meta: "Certification",
            image: "./PRAVIN A - Portfolio_files/nptel.jpg",
            imageAlt: "NPTEL achievement",
            description: "Completed the NPTEL Digital Circuits course with Elite Silver and Top 2% recognition, reflecting strong fundamentals in logic design and digital systems.",
            link: "https://www.linkedin.com/posts/pravin0451p_nptel-elitesilver-top2percent-share-7396502105898840064-mBfv?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFPxxOQBGjc6StbkZRP9z53mJT_UZylbTQ0"
        }
    ],
    certifications: [
        {
            title: "Design Thinking - A Primer",
            issuer: "NPTEL",
            issued: "Feb 2026",
            category: "Design & Innovation",
            image: "./PRAVIN A - Portfolio_files/nptel.jpg",
            imageAlt: "Design Thinking certificate preview",
            lessons: [
                "Understood human-centered problem solving.",
                "Learned ideation, prototyping, and testing flow."
            ]
        },
        {
            title: "CMOS Digital VLSI Design",
            issuer: "NPTEL",
            issued: "Mar 2026",
            category: "VLSI Design",
            image: "./PRAVIN A - Portfolio_files/nptel.jpg",
            imageAlt: "CMOS Digital VLSI Design certificate preview",
            lessons: [
                "Learned CMOS logic design principles.",
                "Studied timing, power, and area trade-offs.",
                "Strengthened digital IC design fundamentals."
            ]
        },
        {
            title: "Digital Circuits",
            issuer: "NPTEL",
            issued: "Nov 2025",
            category: "Digital Electronics",
            image: "./PRAVIN A - Portfolio_files/nptel.jpg",
            imageAlt: "Digital Circuits certificate preview",
            lessons: [
                "Built strong basics in logic gates and Boolean algebra.",
                "Learned combinational and sequential circuit design.",
                "Practiced digital system analysis and verification."
            ]
        },
        {
            title: "Research Migration Project - Simulation of Six-Stage Linear CMOS Charge Pump with Complementary Clocking",
            issuer: "FOSSEE",
            issued: "Oct 2025",
            category: "Circuit Simulation",
            image: "./PRAVIN A - Portfolio_files/eSim.jpeg",
            imageAlt: "FOSSEE charge pump simulation certificate preview",
            lessons: [
                "Simulated CMOS charge pump behavior using SPICE tools."
            ]
        },
        {
            title: "Research Migration Project - Design and Simulation of a Low-Voltage Cross-Coupled Charge Pump",
            issuer: "FOSSEE",
            issued: "Oct 2025",
            category: "Analog VLSI",
            image: "./PRAVIN A - Portfolio_files/eSim.jpeg",
            imageAlt: "Low-voltage cross-coupled charge pump certificate preview",
            lessons: [
                "Studied cross-coupled charge pump topology."
            ]
        },
        {
            title: "Research Migration Project - DC-DC Voltage Multiplier Using Dickson Charge Pump Topology",
            issuer: "FOSSEE",
            issued: "Oct 2025",
            category: "Power Electronics",
            image: "./PRAVIN A - Portfolio_files/eSim.jpeg",
            imageAlt: "Dickson charge pump certificate preview",
            lessons: [
                "Learned Dickson voltage multiplier operation."

            ]
        },
        {
            title: "Mastering Data Structures & Algorithms using C and C++",
            issuer: "Udemy",
            issued: "May 2025",
            category: "Programming",
            image: "./PRAVIN A - Portfolio_files/skillrack.jpg",
            imageAlt: "Data structures and algorithms certificate preview",
            lessons: [
                "Practiced arrays, linked lists, stacks, queues, and trees.",
                "Improved problem-solving with C.",
                "Learned algorithm complexity and optimization basics."
            ]
        },
        {
            title: "Introduction to C",
            issuer: "Sololearn",
            issued: "Dec 2024",
            category: "Programming",
            image: "./PRAVIN A - Portfolio_files/skillrack.jpg",
            imageAlt: "Introduction to C certificate preview",
            lessons: [
                "Learned C syntax, variables, loops, and functions.",
                "Practiced basic memory and pointer concepts.",
                "Built foundation for embedded programming."
            ]
        },
        {
            title: "Python Programming Masterclass",
            issuer: "Udemy",
            issued: "Jul 2025",
            category: "Programming",
            image: "./PRAVIN A - Portfolio_files/skillrack.jpg",
            imageAlt: "Python Programming Masterclass certificate preview",
            lessons: [
                "Learned Python fundamentals and scripting."
            ]
        },
        {
            title: "Certificate for the Completion of C Training",
            issuer: "Spoken Tutorial, EduPyramids, SINE, IIT Bombay",
            issued: "Dec 2024",
            category: "Programming",
            image: "./PRAVIN A - Portfolio_files/skillrack.jpg",
            imageAlt: "C training certificate preview",
            lessons: [
                "Reinforced procedural programming concepts.",
                "Practiced structured C programs.",
                "Improved confidence in logic-building exercises."
            ]
        },
        {
            title: "C++ Course: Learn the Essentials - Certificate of Excellence",
            issuer: "Scaler",
            issued: "Feb 2025",
            category: "Programming",
            image: "./PRAVIN A - Portfolio_files/skillrack.jpg",
            imageAlt: "C++ certificate preview",
            lessons: [
                "Learned C++ syntax and object-oriented basics.",
                "Practiced classes, objects, and standard library usage."
            ]
        },
        {
            title: "Google Solution Challenge Certificate of Achievement",
            issuer: "Hack2skill",
            issued: "",
            category: "Innovation Challenge",
            image: "./PRAVIN A - Portfolio_files/selfe_hack.jpg",
            imageAlt: "Google Solution Challenge certificate preview",
            lessons: [
                "Practiced teamwork and project presentation.",
            ]
        }
    ]
};

/*
    DOM references
    --------------
    These constants connect JavaScript behavior to elements in the HTML file.
*/
const panels = document.querySelectorAll(".panel");
const tabLinks = document.querySelectorAll(".tab-link, [data-target]");
const quickContacts = document.querySelector("#quickContacts");
const contactToggle = document.querySelector(".contact-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectGrid = document.querySelector("#projectGrid");
const achievementGrid = document.querySelector("#achievementGrid");
const certificationList = document.querySelector("#certificationList");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function createElement(tagName, className, textContent) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (textContent) {
        element.textContent = textContent;
    }

    return element;
}

function renderProjects() {
    if (!projectGrid) {
        return;
    }

    projectGrid.innerHTML = "";

    portfolioData.projects.forEach((project) => {
        const card = createElement("article", "project-card");
        const visual = createElement("div", `project-visual ${project.visualClass}`);
        const type = createElement("p", "project-type", project.type);
        const title = createElement("h3", "", project.title);
        const description = createElement("p", "", project.description);
        const link = createElement("a", "", project.linkLabel);

        card.dataset.category = project.categories.join(" ");
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noreferrer";

        card.append(visual, type, title, description, link);
        projectGrid.appendChild(card);
    });
}

function renderAchievements() {
    if (!achievementGrid) {
        return;
    }

    achievementGrid.innerHTML = "";

    portfolioData.achievements.forEach((achievement) => {
        const card = createElement(achievement.link ? "a" : "article", "achievement-card");
        const image = createElement("img");
        const meta = createElement("p", "achievement-meta", achievement.meta);
        const title = createElement("h3", "", achievement.title);
        const description = createElement("p", "", achievement.description);

        if (achievement.link) {
            card.href = achievement.link;
            card.target = "_blank";
            card.rel = "noreferrer";
            card.setAttribute("aria-label", `Open ${achievement.title}`);
        }

        image.src = achievement.image;
        image.alt = achievement.imageAlt;

        card.append(image, meta, title, description);
        achievementGrid.appendChild(card);
    });
}

function renderCertifications() {
    if (!certificationList) {
        return;
    }

    certificationList.innerHTML = "";

    portfolioData.certifications.forEach((certification) => {
        const item = createElement("article", "certification-card");
        const image = createElement("img");
        const meta = createElement("p", "certification-meta", `${certification.issuer}${certification.issued ? ` - ${certification.issued}` : ""}`);
        const title = createElement("h3", "", certification.title);
        const category = createElement("p", "certification-category", certification.category);
        const lessonList = createElement("ul", "certification-lessons");

        image.src = certification.image;
        image.alt = certification.imageAlt;

        certification.lessons.forEach((lesson) => {
            lessonList.appendChild(createElement("li", "", lesson));
        });

        item.append(image, meta, title, category, lessonList);

        if (certification.link) {
            const link = createElement("a", "certification-link", "Show credential");

            link.href = certification.link;
            link.target = "_blank";
            link.rel = "noreferrer";
            item.appendChild(link);
        }

        certificationList.appendChild(item);
    });
}

function showPanel(panelId) {
    const targetPanel = document.getElementById(panelId);

    if (!targetPanel) {
        return;
    }

    panels.forEach((panel) => {
        panel.classList.toggle("active", panel === targetPanel);
    });

    document.querySelectorAll(".tab-link").forEach((link) => {
        link.classList.toggle("active", link.dataset.target === panelId);
    });

    history.replaceState(null, "", `#${panelId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
    tabLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const panelId = link.dataset.target;

            if (panelId) {
                event.preventDefault();
                showPanel(panelId);
            }
        });
    });
}

function setupQuickContacts() {
    if (!contactToggle || !quickContacts) {
        return;
    }

    contactToggle.addEventListener("click", () => {
        const isOpen = quickContacts.classList.toggle("open");

        contactToggle.setAttribute("aria-expanded", String(isOpen));
        contactToggle.textContent = isOpen ? "Hide Contacts" : "Show Contacts";
    });
}

function setupProjectFilters() {
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((item) => item.classList.remove("active"));
            button.classList.add("active");

            projectCards.forEach((card) => {
                const categories = card.dataset.category || "";
                const shouldShow = filter === "all" || categories.includes(filter);

                card.classList.toggle("is-hidden", !shouldShow);

                if (shouldShow) {
                    card.classList.remove("reveal");
                    void card.offsetWidth;
                    card.classList.add("reveal");
                }
            });
        });
    });
}

function setupCardReveal() {
    const animatedCards = document.querySelectorAll(".project-card, .achievement-card, .certification-card");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16
    });

    animatedCards.forEach((card) => revealObserver.observe(card));
}

function setupContactForm() {
    if (!contactForm || !formStatus) {
        return;
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);

        if (formData.get("_honey")) {
            return;
        }

        const recipient = contactForm.dataset.recipient || "pravin.a2024ece@sece.ac.in";
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "Portfolio contact").trim();
        const message = String(formData.get("message") || "").trim();
        const body = [
            `Name: ${name}`,
            `Email: ${email}`,
            "",
            message
        ].join("\n");

        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        formStatus.textContent = "Opening your email app. If no compose window appears, set Gmail or Outlook as your default email app.";
    });
}

function openInitialPanel() {
    const initialPanel = window.location.hash.replace("#", "");

    if (initialPanel) {
        showPanel(initialPanel);
    }
}

renderProjects();
renderAchievements();
renderCertifications();
setupNavigation();
setupQuickContacts();
setupProjectFilters();
setupCardReveal();
setupContactForm();
openInitialPanel();
