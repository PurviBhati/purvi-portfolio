import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import "./App.css";
import PixelName from "./PixelName";

/* =========================================================
   DIGITAL PARTICLES
========================================================= */

function DigitalParticles() {
  const particlesRef = useRef();

    const [positions] = useState(() => {
    const count = 2200;
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 13;
      const z = -Math.random() * 70;

      array[i3] = Math.cos(angle) * radius;
      array[i3 + 1] = Math.sin(angle) * radius;
      array[i3 + 2] = z;
    }

    return array;
  });

  useFrame((state, delta) => {
    if (!particlesRef.current) return;

    particlesRef.current.rotation.z += delta * 0.01;
  });

return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        size={0.045}
        color="#00ff66"
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}


/* =========================================================
   INTERACTIVE DIGITAL MODULE
========================================================= */

function InteractiveStructure({
  position,
  scale = 1,
  label = "ABOUT",
  onClick,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    groupRef.current.position.y =
      position[1] + Math.sin(time * 1.2) * 0.08;

    groupRef.current.rotation.z =
      Math.sin(time * 0.5) * 0.03;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onClick={(event) => {
        if (!onClick) return;
        event.stopPropagation();

        onClick();
      }}
      onPointerOver={(event) => {
        if (!onClick) return;
        event.stopPropagation();

        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        if (!onClick) return;
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >

      {/* MAIN CUBE */}

      <mesh>
        <boxGeometry args={[1, 1, 1]} />

        <meshBasicMaterial
          color={hovered ? "#00ff99" : "#00ff66"}
          wireframe
          transparent
          opacity={hovered ? 0.7 : 0.45}
        />
      </mesh>


      {/* INNER CUBE */}

      <mesh scale={0.72}>
        <boxGeometry args={[1, 1, 1]} />

        <meshBasicMaterial
          color="#00ff66"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>


      {/* CENTER CORE */}

      <mesh scale={hovered ? 0.22 : 0.15}>
        <boxGeometry args={[1, 1, 1]} />

        <meshBasicMaterial
          color="#00ff66"
          transparent
          opacity={hovered ? 0.9 : 0.6}
        />
      </mesh>


      {/* LABEL */}

      <Text
        position={[0, -0.8, 0]}
        fontSize={0.22}
        color={hovered ? "#ffffff" : "#00ff66"}
        anchorX="center"
        anchorY="middle"
      >
        {hovered ? `OPEN // ${label}` : label}
      </Text>


      {/* OUTER RING */}

      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        scale={hovered ? 1.45 : 1.25}
      >
        <ringGeometry args={[0.95, 0.97, 64]} />

        <meshBasicMaterial
          color="#00ff66"
          transparent
          opacity={hovered ? 0.8 : 0.25}
          side={2}
        />
      </mesh>

    </group>
  );
}


/* =========================================================
   BINARY STREAM
========================================================= */

function BinaryStream({ progress }) {
  const groupRef = useRef();

const [binaryData] = useState(() => {
    const data = [];

    for (let i = 0; i < 380; i++) {
      data.push({
        value: Math.random() > 0.5 ? "0" : "1",
        x: (Math.random() - 0.5) * 26,
        y: (Math.random() - 0.5) * 18,
        z: -10 - Math.random() * 90,
        size: 0.3 + Math.random() * 0.5,
      });
    }

    return data;
  });

  useFrame(() => {
    if (!groupRef.current) return;

    const targetZ = progress * 45;

    groupRef.current.position.z +=
      (targetZ - groupRef.current.position.z) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {binaryData.map((bit, index) => (
        <Text
          key={index}
          position={[
            bit.x,
            bit.y,
            bit.z,
          ]}
          fontSize={bit.size}
          color="#00ff66"
          anchorX="center"
          anchorY="middle"
        >
          {bit.value}
        </Text>
      ))}
    </group>
  );
}


/* =========================================================
   DIGITAL WORLD
========================================================= */

function DigitalWorld({
  progress,
}) {
  const { size } = useThree();
  const isPhone = size.width <= 700;

  return (
    <>

      {/* PARTICLES */}

      <DigitalParticles />


      {/* BINARY */}

      <BinaryStream
        progress={progress}
      />


      {/* ADDITIONAL CLICKABLE STRUCTURE */}

      {/* CENTRAL USER PROFILE NODE */}

      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <InteractiveStructure
          position={isPhone ? [1.5, 0.2, -16] : [0, 0, -20]}
          scale={2}
          label="ABOUT"
        />
      </Float>


      {/* SKILLS NODE */}

      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <InteractiveStructure
          position={isPhone ? [-1.5, 1.1, -28] : [-6, 1, -38]}
          scale={2}
          label="SKILLS"
        />
      </Float>

          {/* EXPERIENCE NODE */}

      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <InteractiveStructure
          position={isPhone ? [1.3, -1.1, -61] : [-4, -3, -78]}
          scale={2}
          label="EXPERIENCE"
        />
      </Float>

      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <InteractiveStructure
          position={isPhone ? [1.5, -0.9, -39] : [6, -1, -48]}
          scale={2}
          label="Achievements"
        />
      </Float>
      {/* PROJECTS NODE */}

      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <InteractiveStructure
          position={isPhone ? [-1.4, 1, -50] : [4, 2, -58]}
          scale={2}
          label="PROJECTS"
        />
      </Float>

    </>
  );
}

/* =========================================================
   CAMERA CONTROLLER
========================================================= */

function CameraController({
  progress,
}) {
  const { size } = useThree();

  useFrame((state) => {
    const startZ = 5;
    const endZ = size.width <= 700 ? -53 : -70;

    const targetZ =
      startZ +
      (endZ - startZ) * progress;

    state.camera.position.z +=
      (targetZ - state.camera.position.z) * 0.08;

    state.camera.position.x +=
      (0 - state.camera.position.x) * 0.08;
  });

  return null;
}


/* =========================================================
   ABOUT SECTION

   FIX: JSX structure now matches the CSS structure.
   .about-window-content contains TWO direct children:
     1) .about-photo   (38% width, image)
     2) .about-left    (62% width, contains identity + info)
   .about-left contains BOTH .about-identity and .about-info
   stacked vertically, as the CSS expects.
========================================================= */

function AboutSection({
  onClose,
  aboutProgress,
  onWheel,
}) {

  const sectionRef = useRef(null);
  const aboutLeftRef = useRef(null);
  const onWheelRef = useRef(onWheel);
  const aboutProgressRef = useRef(aboutProgress);
  const touchStartY = useRef(null);
  const isPhone = window.matchMedia("(max-width: 700px)").matches;

  useEffect(() => {
    onWheelRef.current = onWheel;
  }, [onWheel]);

  useEffect(() => {
    aboutProgressRef.current = aboutProgress;
  }, [aboutProgress]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !onWheelRef.current) return;
    if (window.matchMedia("(max-width: 700px)").matches) return;

    const handleDelta = (deltaY) => {
  const contentEl = sectionRef.current?.querySelector(".about-left"); // was ".about-window-content"
  const scrollingDown = deltaY > 0;
  const atMax = aboutProgressRef.current >= 1;
  const contentScrollTop = contentEl ? contentEl.scrollTop : 0;
  const contentAtMax = contentEl
    ? contentScrollTop + contentEl.clientHeight >= contentEl.scrollHeight - 1
    : true;

  if (atMax && scrollingDown && contentEl && !contentAtMax) {
    contentEl.scrollTop += deltaY;
    return;
  }

  if (!scrollingDown && contentScrollTop > 0 && contentEl) {
    contentEl.scrollTop += deltaY;
    return;
  }

  onWheelRef.current(deltaY);
};

    const wheelHandler = (event) => {
      event.preventDefault();
      handleDelta(event.deltaY);
    };

    const touchStartHandler = (event) => {
      touchStartY.current = event.touches[0].clientY;
    };

    const touchMoveHandler = (event) => {
      if (touchStartY.current === null) return;

      event.preventDefault();

      const touchY = event.touches[0].clientY;
      const deltaY = (touchStartY.current - touchY) * 1.5;

      touchStartY.current = touchY;
      handleDelta(deltaY);
    };

    el.addEventListener("wheel", wheelHandler, { passive: false });
    el.addEventListener("touchstart", touchStartHandler, { passive: true });
    el.addEventListener("touchmove", touchMoveHandler, { passive: false });

    return () => {
      el.removeEventListener("wheel", wheelHandler);
      el.removeEventListener("touchstart", touchStartHandler);
      el.removeEventListener("touchmove", touchMoveHandler);
    };
  }, [onWheel]);

  /*
    aboutProgress

    0 → identity visible
    1 → paragraph visible
  */

  const identityOpacity = Math.max(
    0.25,
    1 - aboutProgress * 0.75
  );

  const identityShift =
    -aboutProgress * 12;

  const paragraphOpacity = Math.max(
    0.35,
    Math.min(
      1,
      (aboutProgress - 0.15) * 1.6
    )
  );

  const paragraphShift =
    (1 - paragraphOpacity) * 16;

  return (
    <section
      className="about-window"
      ref={sectionRef}
    >

      {/* =================================================
         HEADER
      ================================================= */}

      <div className="about-window-header">

        <span className="window-id">
          USER_PROFILE // 01
        </span>

        <button
          type="button"
          className="about-close"
          onClick={onClose}
          aria-label="Close about section"
        >
          ×
        </button>

      </div>


      {/* =================================================
         CONTENT
      ================================================= */}

      <div className="about-window-content">

        {/* =================================================
           PHOTO (sibling of .about-left, matches CSS)
        ================================================= */}

        <div className="about-photo">

          <img
            src="/purvi.jpg"
            alt="Purvi Bhatia"
          />

          <div className="about-photo-fade"></div>

          <div className="photo-overlay">

            <span>
              USER_001
            </span>

            <span>
              PROFILE_ACTIVE
            </span>

          </div>

          <div className="photo-scan"></div>

        </div>


        {/* =================================================
           RIGHT SIDE
           Identity + Bio stacked inside .about-left,
           exactly as the CSS flex-column expects.
        ================================================= */}

        <div
          className="about-left"
          ref={aboutLeftRef}
        >

          {/* IDENTITY */}

          <div
            className="about-identity"
            style={{
              opacity: isPhone ? 1 : identityOpacity,
              transform: isPhone
                ? "none"
                : `translateY(${identityShift}px)`,
            }}
          >

            <h2>
              PURVI
              <br />
              BHATIA
            </h2>

            <h3>
              Software Developer &amp; AI/ML Enthusiast 
            </h3>

            <span className="scroll-hint">
              scroll ↓
            </span>

          </div>


          {/* BIO */}

          <div className="about-info">

            <div className="about-line"></div>

            <div
              className="about-paragraphs"
              style={{
                opacity: isPhone ? 1 : paragraphOpacity,
                transform: isPhone
                  ? "none"
                  : `translateY(${paragraphShift}px)`,
              }}
            >

              <p>
                Full-stack developer and AI/ML enthusiast with hands-on experience building real products end-to-end —
                independently handling AI integration and the backend decision layer for an AI communication platform, and
                leading the AI component of a hackathon-winning project at my company. Continually curious about how AI can
                power smarter, more adaptive workflows
              </p>

            </div>


            {/* EDUCATION LOG */}

            <div
              className="about-education"
              style={{
                opacity: isPhone ? 1 : paragraphOpacity,
                transform: isPhone
                  ? "none"
                  : `translateY(${paragraphShift}px)`,
              }}
            >

              <span className="education-label">
                EDUCATION_LOG
              </span>

              <div className="education-item">

                <div className="education-row">

                  <strong>
                    B.Tech, Computer Science &amp; Engineering
                  </strong>

                  <span className="education-date">
                    2023 — 2026
                  </span>

                </div>

                <div className="education-row education-sub">

                  <span>
                    Silver Oak University
                  </span>

                  <span>
                    CGPA 8.7
                  </span>

                </div>

              </div>


              <div className="education-item">

                <div className="education-row">

                  <strong>
                    Diploma, Computer Engineering
                  </strong>

                  <span className="education-date">
                    2020 — 2023
                  </span>

                </div>

                <div className="education-row education-sub">

                  <span>
                    Tolani F.G. Polytechnic, Adipur
                  </span>

                  <span>
                    CGPA 8.6
                  </span>

                </div>

              </div>

            </div>


            {/* SYSTEM DATA */}

            <div className="about-data">

              <div className="data-item">

                <span>
                  STATUS
                </span>

                <strong>
                  ONLINE
                </strong>

              </div>


              <div className="data-item">

                <span>
                  ROLE
                </span>

                <strong>
                  DEVELOPER
                </strong>

              </div>


              <div className="data-item">

                <span>
                  MODE
                </span>

                <strong>
                  BUILDING
                </strong>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
         FOOTER
      ================================================= */}

      <div className="about-window-footer">

        <span>
          SYSTEM://USER_PROFILE
        </span>
      </div>

    </section>
  );
}

/* =========================================================
   SKILLS SECTION
========================================================= */

function SkillsSection({ onClose }) {

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(timeout);
  }, []);

  const skillGroups = [
    {
      label: "PROGRAMMING LANGUAGES",
      skills: [
        { name: "Python", level: 72 },
        { name: "Java", level: 95 },
        { name: "C", level: 75 },
        { name: "C++", level: 75 },
        { name: "JavaScript", level: 65 },
        { name: "PHP", level: 70 }, // set
      ],
    },
    {
      label: "FRONTEND DEVELOPMENT",
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 90 },
        { name: "React.js", level: 85 },
        { name: "Next.js", level: 65 },
      ],
    },
    {
      label: "BACKEND DEVELOPMENT",
      skills: [
        { name: "Laravel", level: 70 }, // set
        { name: "PHP", level: 70 }, // set
        { name: "REST APIs", level: 65 },
        { name: "CRUD Operations", level: 75 }, // set
        { name: "Eloquent ORM", level: 65 }, // set
        { name: "Query Builder", level: 65 }, // set
        { name: "AJAX", level: 65 }, // set
      ],
    },
    {
      label: "DATABASE MANAGEMENT",
      skills: [
        { name: "MySQL", level: 75 },
        { name: "Supabase", level: 80 },
        { name: "Database Design", level: 70 }, // set
        { name: "Database Relationships", level: 70 }, // set
      ],
    },
    {
      label: "AI & MACHINE LEARNING",
      skills: [
        { name: "AI Integration", level: 85 },
        { name: "Prompt Engineering", level: 88 },
        { name: "OpenClaw", level: 80 },
        { name: "Machine Learning Fundamentals", level: 60 }, // set
        { name: "Python Libraries", level: 65 },
      ],
    },
    {
      label: "TOOLS & IDEs",
      skills: [
        { name: "Visual Studio", level: 60 },
        { name: "Visual Studio Code", level: 80 }, // set
        { name: "Git", level: 70 }, // set
        { name: "GitHub", level: 70 }, // set
        { name: "Postman", level: 65 }, // set
      ],
    },
    {
      label: "FRAMEWORKS & TECHNOLOGIES",
      skills: [
        { name: ".NET", level: 60 },
        { name: "ASP.NET", level: 60 }, // set
        { name: "Yajra DataTables", level: 65 }, // set
      ],
    },
  ];
  return (
    <section className="about-window skills-window">

      <div className="about-window-header">

        <span className="window-id">
          SKILL_MATRIX // 02
        </span>

        <button
          type="button"
          className="about-close"
          onClick={onClose}
          aria-label="Close skills section"
        >
          ×
        </button>

      </div>


      <div className="skills-window-content">

        <div className="skills-intro">

          <span className="about-code">
            SYS.SKILLS.LOAD()
          </span>

          <h2>
            SKILL
            <br />
            MATRIX
          </h2>

          <p>
            A live readout of core competencies, ranked by proficiency.
          </p>

        </div>


        <div className="skills-groups">

          {skillGroups.map((group, groupIndex) => (

            <div className="skill-group" key={groupIndex}>

              <span className="skill-group-label">
                {group.label}
              </span>

              {group.skills.map((skill, skillIndex) => (

                <div className="skill-item" key={skillIndex}>

                  <div className="skill-item-top">

                    <span className="skill-name">
                      {skill.name}
                    </span>

                    <span className="skill-percent">
                      {animate ? skill.level : 0}%
                    </span>

                  </div>

                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: animate ? `${skill.level}%` : "0%",
                      }}
                    ></div>
                  </div>

                </div>

              ))}

            </div>

          ))}

        </div>

      </div>


      <div className="about-window-footer">

        <span>
          SYSTEM://SKILL_MATRIX
        </span>
      </div>

    </section>
  );
}

/* =========================================================
   ACHIEVEMENTS SECTION
========================================================= */

function AchievementsSection({ onClose }) {

  const achievements = [
    {
      tag: "WINNER",
      title: "Internal Company Hackathon",
      org: "Appsrow Solution",
      description:
        "Won the company hackathon for a repurposing AI tool connected to a Figma-to-Webflow pipeline — built the AI component using Jina.ai, Python, Supabase, and React.",
    },
    {
      tag: "SELECTED",
      title: "Dewang Mehta IT Award",
      org: "Project Recognition",
      description:
        "Project selected for the Dewang Mehta IT Award, for innovation in IT-driven work.",
    },
  ];

  return (
    <section className="about-window achievements-window">

      <div className="about-window-header">

        <span className="window-id">
          ACHIEVEMENT_LOG // 03
        </span>

        <button
          type="button"
          className="about-close"
          onClick={onClose}
          aria-label="Close achievements section"
        >
          ×
        </button>

      </div>


      <div className="achievements-window-content">

        <div className="achievements-intro">

          <span className="about-code">
            SYS.ACHIEVEMENTS.LOAD()
          </span>

          <h2>
            ACHIEVEMENTS
          </h2>

          <p>
            Milestones earned along the way — recognitions for building and shipping things that mattered.
          </p>

        </div>


        <div className="achievements-list">

          {achievements.map((item, index) => (

            <div className="achievement-item" key={index}>

              <div className="achievement-marker"></div>

              <div className="achievement-body">

                <span className="achievement-tag">
                  {item.tag}
                </span>

                <h3 className="achievement-title">
                  {item.title}
                </h3>

                <span className="achievement-org">
                  {item.org}
                </span>

                <p className="achievement-desc">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>


      <div className="about-window-footer">

        <span>
          SYSTEM://ACHIEVEMENT_LOG
        </span>
      </div>

    </section>
  );
}

/* =========================================================
   PROJECTS SECTION
========================================================= */

function ProjectsSection({ onClose }) {

  const projects = [
     {
      tag: "AI PLATFORM",
      title: "Repurposing AI Tool",
      bullets: [
        "Repurpose AI turns one piece of source content (URL, PDF, or pasted text) into platform-ready posts for Twitter/X, LinkedIn, Instagram, Newsletter, YouTube, and Blog — powered by GPT-4o, Jina AI, and optional Supabase storage."
      ],
      link: null, // e.g. "https://talos.yourdomain.com"
    },
    {
      tag: "AI PLATFORM",
      title: "Talos — AI Communication Intelligence Platform",
      bullets: [
        "Built an AI-powered communication platform integrating WhatsApp, Slack, and Microsoft Teams.",
        "Developed backend automation using Python and Supabase.",
        "Designed intelligent routing workflows to reduce manual communication.",
      ],
      link: null, // e.g. "https://talos.yourdomain.com"
    },
    {
      
      tag: "AI HYBRID CHAT",
      title: "Human Chatbot — AI Hybrid Chat Platform",
      bullets: [
        "Developed a platform enabling conversations with both AI assistants and human experts.",
        "Implemented AI-powered responses, authentication, and expert routing.",
      ],
      link: null,
    },
    {
      tag: "DESKTOP APP",
      title: "DK Store Management — .NET Desktop Application",
      bullets: [
        "Developed a Windows-based inventory and billing system with CRUD operations.",
      ],
      link: null,
    },
    {
      tag: "WEB APP",
      title: "Web Station — Responsive Web Application",
      bullets: [
        "Developed an admin panel to manage products, categories, size-wise stock, orders and invoices, with search and filtering.",
        "Implemented customer login, GST calculation and conditional shipping charges.",
      ],
      link: null,
    },
  ];
  return (
    <section className="about-window projects-window">

      <div className="about-window-header">

        <span className="window-id">
          PROJECT_ARCHIVE // 04
        </span>

        <button
          type="button"
          className="about-close"
          onClick={onClose}
          aria-label="Close projects section"
        >
          ×
        </button>

      </div>


      <div className="projects-window-content">

        <div className="projects-intro">

          <span className="about-code">
            SYS.PROJECTS.LOAD()
          </span>

          <h2>
            PROJECT
            <br />
            ARCHIVE
          </h2>

          <p>
            Things I've built, from desktop applications to AI platforms.
          </p>

        </div>


        <div className="projects-list">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div className="project-card-top">

                <span className="project-tag">
                  {project.tag}
                </span>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    VISIT LIVE →
                  </a>
                ) : (
                  <span className="project-link project-link-disabled">
                  </span>
                )}

              </div>

              <h3 className="project-title">{project.title}</h3>

              <ul className="project-bullets">
                {project.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>

            </div>

          ))}

        </div>

      </div>


      <div className="about-window-footer">

        <span>
          SYSTEM://PROJECT_ARCHIVE
        </span>
      </div>

    </section>
  );
}

/* =========================================================
   CONTACT SECTION
========================================================= */

function ContactFooter() {

  const channels = [
    {
      label: "EMAIL",
      value: "purvi.nb01@gmail.com",
      href: "mailto:purvi.nb01@gmail.com",
    },
    {
      label: "PHONE",
      value: "+91 81283 85702",
      href: "tel:+918128385702",
    },
    {
      label: "LOCATION",
      value: "Gandhidham, Kutch",
      href: null,
    },
    {
      label: "GITHUB",
      value: "github.com/PurviBhati",
      href: "https://github.com/PurviBhati",
    },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/purvibhatia",
      href: "https://www.linkedin.com/in/purvibhatia",
    },
  ];

  return (
    <footer className="journey-contact-footer" id="journey-contact">
      <div className="journey-footer-copy">
        <span className="world-eyebrow">CONTACT_LINK // 06</span>
        <h2>LET'S CONNECT</h2>
        <p>
          Open to opportunities, collaborations, and interesting problems. Reach out through any channel below.
        </p>
      </div>

      <div className="journey-footer-links">
        {channels.map((channel) => (
          <div className="journey-footer-item" key={channel.label}>
            <span className="contact-label">{channel.label}</span>
            {channel.href ? (
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {channel.value}
              </a>
            ) : (
              <span>{channel.value}</span>
            )}
          </div>
        ))}
      </div>
    </footer>
  );
}

/* =========================================================
   EXPERIENCE SECTION
========================================================= */

function ExperienceSection({ onClose }) {

  const roles = [
    {
      title: "Technical Support & Client Operations Executive",
      org: "Appsrow Solution",
      period: "Feb 2026 — Jun 2026",
      bullets: [
        "Built an AI-powered communication intelligence platform that automatically forwards client requests/approvals from WhatsApp and Slack to the appropriate team groups/chats—built using Supabase, Teams bot, Slack bot, WhatsApp session integration, React/Next.js, and Python.",
        "Promoted to Full Stack Developer Intern in recognition of this project, taking on end-to-end ownership of the AI integration and backend decision layer.",
        "Won an internal company hackathon for a project combining a repurposing AI tool with a Figma-to-Webflow connection; made the repurposing AI component, using Jina.ai, Python, Supabase, and React.",
        "Worked on real client projects, gaining hands-on production experience",
      ],
    },
    {
      title: ["Laravel Developer", "Backend Developer"],
      org: "Jatayu Technologies",
      period: "Sep 2026 — Present",
      bullets: [
      "Develop backend features for live client projects using Laravel, PHP and MySQL.",
      "Build server- side logic, manage databases and implement application functionality to meet client requirements.",
      "Quickly gained working proficiency in Laravel and applied it to real client projects.",
      ],
    },
  ];
  return (
    
    <section className="about-window experience-window">

      <div className="about-window-header">

        <span className="window-id">
          WORK_LOG // 06
        </span>

        <button
          type="button"
          className="about-close"
          onClick={onClose}
          aria-label="Close experience section"
        >
          ×
        </button>

      </div>


      <div className="experience-window-content">

        <div className="experience-intro">

          <span className="about-code">
            SYS.EXPERIENCE.LOAD()
          </span>

          <h2>
            WORK
            <br />
            LOG
          </h2>

          <p>
            A record of roles held and what was built along the way.
          </p>

        </div>


        <div className="experience-list">

          {roles.map((role, index) => (

            <div className="experience-item" key={index}>

              <div className="experience-marker"></div>

              <div className="experience-body">

                <div className="experience-top">

                  <h3 className="experience-title">
                    {Array.isArray(role.title)
                      ? role.title.join(" / ")
                      : role.title}
                  </h3>

                  <span className="experience-period">
                    {role.period}
                  </span>

                </div>

                <span className="experience-org">
                  {role.org}
                </span>

                <ul className="experience-bullets">

                  {role.bullets.map((bullet, bulletIndex) => (

                    <li key={bulletIndex}>
                      {bullet}
                    </li>

                  ))}

                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>


      <div className="about-window-footer">

        <span>
          SYSTEM://WORK_LOG
        </span>
      </div>

    </section>
  );
}

/* =========================================================
   MAIN APP
========================================================= */

const journeySections = [
  { id: "about", label: "Who Am I" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
];

function JourneyPage({ open, onClose }) {
  const pageRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const mobileCardRefs = useRef([]);
  const [stageProgress, setStageProgress] = useState(0);
  const sectionCount = journeySections.length;

  useEffect(() => {
    const page = pageRef.current;
    if (!open || !page || window.matchMedia("(max-width: 700px)").matches) return;

    let lastWheel = 0;
    let lastStep = 0;
    let target = 0;

    const stepCards = (event) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage || event.ctrlKey || event.deltaY === 0) return;

      const down = event.deltaY > 0;

      // Let long lists (like Skills) scroll to their end first
      const list = event.target.closest(
        ".about-left, .skills-groups, .achievements-list, .projects-list, .experience-list"
      );
      if (list) {
        const canScroll = down
          ? list.scrollTop + list.clientHeight < list.scrollHeight - 1
          : list.scrollTop > 0;
        if (canScroll) return;
      }

      const trackTop =
        track.getBoundingClientRect().top -
        page.getBoundingClientRect().top +
        page.scrollTop;
      const range = track.offsetHeight - stage.offsetHeight;
      const last = sectionCount - 1;
      const position = Math.max(0, ((page.scrollTop - trackTop) / range) * last);
      if (position > last + 0.05) return; // contact footer: normal scrolling

      const now = Date.now();
      const newGesture = now - lastWheel > 150;
      const moving = now - lastStep < 700;
      const from = moving ? target : position;
      const next = down ? Math.floor(from + 0.05) + 1 : Math.ceil(from - 0.05) - 1;
      if (next < 0 || next > last) return;

      event.preventDefault();
      lastWheel = now;
      if (!newGesture && moving) return; // one card per trackpad swipe

      lastStep = now;
      target = next;
      page.scrollTo({ top: trackTop + (range * next) / last, behavior: "smooth" });
    };

    page.addEventListener("wheel", stepCards, { passive: false });
    return () => page.removeEventListener("wheel", stepCards);
  }, [open, sectionCount]);
  useEffect(() => {
    if (!open) return undefined;
    const page = pageRef.current;
    if (!page) return undefined;

    let touchY = null;
    const canScrollInnerContent = (target) => {
      if (!(target instanceof Element)) return false;
      const scroller = target.closest(
        ".about-left, .skills-groups, .achievements-list, .projects-list, .experience-list"
      );
      return Boolean(scroller && scroller.scrollTop > 0);
    };

    const handleWheel = (event) => {
      if (
        page.scrollTop <= 1 &&
        event.deltaY < 0 &&
        !canScrollInnerContent(event.target)
      ) {
        event.preventDefault();
        onClose();
      }
    };

    const handleTouchStart = (event) => {
      touchY = event.touches[0].clientY;
    };

    const handleTouchMove = (event) => {
      if (touchY === null) return;
      const nextY = event.touches[0].clientY;
      const scrollingUp = nextY > touchY;
      touchY = nextY;
      if (
        page.scrollTop <= 1 &&
        scrollingUp &&
        !canScrollInnerContent(event.target)
      ) {
        event.preventDefault();
        onClose();
      }
    };

    const handleTouchEnd = () => {
      touchY = null;
    };

    page.addEventListener("wheel", handleWheel, { passive: false });
    page.addEventListener("touchstart", handleTouchStart, { passive: true });
    page.addEventListener("touchmove", handleTouchMove, { passive: false });
    page.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      page.removeEventListener("wheel", handleWheel);
      page.removeEventListener("touchstart", handleTouchStart);
      page.removeEventListener("touchmove", handleTouchMove);
      page.removeEventListener("touchend", handleTouchEnd);
    };
  }, [open, onClose]);

  const updateStageProgress = () => {
    const page = pageRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!page || !track || !stage) return;

    const trackTop =
      track.getBoundingClientRect().top -
      page.getBoundingClientRect().top +
      page.scrollTop;
    const scrollRange = Math.max(1, track.offsetHeight - stage.offsetHeight);
    const progress = (page.scrollTop - trackTop) / scrollRange;
    setStageProgress(Math.max(0, Math.min(1, progress)));
  };

  const scrollToSection = (index) => {
    const page = pageRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!page || !track || !stage) return;

    if (window.matchMedia("(max-width: 700px)").matches) {
      const card = mobileCardRefs.current[index];
      if (card) {
        const pageTop = page.getBoundingClientRect().top;
        const cardTop = card.getBoundingClientRect().top - pageTop + page.scrollTop;
        page.scrollTo({ top: cardTop - 16, behavior: "smooth" });
      }
      return;
    }

    const trackTop =
      track.getBoundingClientRect().top -
      page.getBoundingClientRect().top +
      page.scrollTop;
    const scrollRange = Math.max(0, track.offsetHeight - stage.offsetHeight);
    const sectionProgress = index / (sectionCount - 1);
    page.scrollTo({
      top: trackTop + scrollRange * sectionProgress,
      behavior: "smooth",
    });
  };

  const scrollToContact = () => {
    const page = pageRef.current;
    if (!page) return;
    page.scrollTo({
      top: page.scrollHeight - page.clientHeight,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`reading-view${open ? " open" : ""}`}
      ref={pageRef}
      onScroll={updateStageProgress}
      aria-hidden={!open}
    >
      <div className="journey-page">
        <header className="journey-topbar">
          <a
            className="journey-brand"
            href="#journey-top"
            onClick={(event) => {
              event.preventDefault();
              pageRef.current?.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            PURVI BHATIA <span> // PORTFOLIO</span>
          </a>
          <nav className="journey-menu" aria-label="Portfolio sections">
            {journeySections.map((section, index) => (
              <button
                type="button"
                key={section.id}
                onClick={() => scrollToSection(index)}
              >
                {section.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="journey-contact-link"
            onClick={scrollToContact}
          >
            Contact <span>↗</span>
          </button>
        </header>

        <div className="journey-body" id="journey-top">
          <aside className="journey-sidebar">
            <span className="world-eyebrow">PORTFOLIO_INDEX</span>
            <p>Building real products end-to-end, with a focus on AI integration and backend decision layers.</p>
            <ol>
              {journeySections.map((section, index) => (
                <li
                  className={Math.round(stageProgress * (sectionCount - 1)) === index ? "active" : ""}
                  key={section.id}
                >
                  <button type="button" onClick={() => scrollToSection(index)}>
                    <span>0{index + 1}</span> {section.label}
                  </button>
                </li>
              ))}
            </ol>
            <span className="journey-sidebar-foot">SCROLL TO EXPLORE ↓</span>
          </aside>

          <div className="journey-track" ref={trackRef}>
            <div className="journey-sticky-stage" ref={stageRef}>
              {journeySections.map((section, index) => {
                const offset = index - stageProgress * (sectionCount - 1);
                const scale = Math.max(0.76, 1 - Math.abs(offset) * 0.12);
                const hidden = Math.abs(offset) > 1.2;
                const cardStyle = {
                  opacity: hidden ? 0 : 1,
                  pointerEvents: Math.abs(offset) < 0.55 ? "auto" : "none",
                  transform: `translateX(${offset * 78}%) scale(${scale})`,
                  zIndex: sectionCount - Math.round(Math.abs(offset) * 10),
                };

                return (
                  <article
                    className="journey-card"
                    id={`journey-${section.id}`}
                    key={section.id}
                    ref={(element) => {
                      cardRefs.current[index] = element;
                    }}
                    style={cardStyle}
                    aria-label={section.label}
                  >
                    {section.id === "about" && (
                      <AboutSection aboutProgress={1} />
                    )}
                    {section.id === "skills" && <SkillsSection />}
                    {section.id === "experience" && <ExperienceSection />}
                    {section.id === "projects" && <ProjectsSection />}
                    {section.id === "achievements" && <AchievementsSection />}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="journey-mobile-sections">
          {journeySections.map((section, index) => (
            <article
              className="journey-mobile-card"
              id={`journey-mobile-${section.id}`}
              key={`mobile-${section.id}`}
              ref={(element) => { mobileCardRefs.current[index] = element; }}
            >
              {section.id === "about" && <AboutSection aboutProgress={1} />}
              {section.id === "skills" && <SkillsSection />}
              {section.id === "experience" && <ExperienceSection />}
              {section.id === "projects" && <ProjectsSection />}
              {section.id === "achievements" && <AchievementsSection />}
            </article>
          ))}
        </div>

        <ContactFooter />
      </div>
    </div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  const [entering, setEntering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [verticalOpen, setVerticalOpen] = useState(false);
  const [moreUsed, setMoreUsed] = useState(false);
  const progressRef = useRef(0);
  const journeyEndDispatched = useRef(false);
  const clamp = (value) => Math.max(0, Math.min(1, value));
  const nameFade = clamp(progress / 0.3);
  const grow = clamp((progress - 0.3) / 0.5);
  const panelFull = grow >= 0.8;

  const enterSystem = () => {
    setEntering(true);
    window.setTimeout(() => {
      setEntered(true);
      setEntering(false);
    }, 2500);
  };

  useEffect(() => {
    if (!entered) return undefined;

    let touchY = null;

    const advanceWorld = (delta) => {
      if (delta === 0) return;
      setHasScrolled(true);

      const nextProgress = Math.max(
        0,
        Math.min(1, progressRef.current + delta * 0.0015)
      );
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      // The about panel completes its reveal at progress 0.8. Keep the
      // remaining scroll available only after the one-time CTA is clicked.
      if (nextProgress >= 1 && moreUsed && !journeyEndDispatched.current) {
        journeyEndDispatched.current = true;
        window.dispatchEvent(new CustomEvent("portfolio-journey-end", { detail: { progress: 1 } }));
      }
    };

    const handleWheel = (event) => {
      if (verticalOpen) return;
      event.preventDefault();
      advanceWorld(event.deltaY || event.deltaX);
    };

    const handleTouchStart = (event) => {
      touchY = event.touches[0].clientY;
    };

    const handleTouchMove = (event) => {
      if (verticalOpen || touchY === null) return;
      event.preventDefault();
      const nextY = event.touches[0].clientY;
      const delta = (touchY - nextY) * 1.5;
      touchY = nextY;
      advanceWorld(delta);
    };

    const handleTouchEnd = () => {
      touchY = null;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [entered, verticalOpen, moreUsed]);

  return (
    <main className="portfolio">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <color attach="background" args={["#010302"]} />
        <DigitalWorld progress={progress} />
        <CameraController progress={progress} />
      </Canvas>

      <div className={`hud${entering ? " system-entering" : ""}`}>
        <div className="system-name">PURVI.EXE</div>

        {!entered && (
          <section className="hero">
            <div className="hero-label">DIGITAL PORTFOLIO</div>
            <PixelName />
            <h3>Software Developer</h3>
            <p>
              Building real products end-to-end, with a focus on AI integration with backend decision layers.
            </p>
            <button type="button" onClick={enterSystem}>Enter System</button>
          </section>
        )}

        {entered && !hasScrolled && (
          <div className="enter-screen">
            <div className="scroll-message">
              <span>SYSTEM ACCESS GRANTED</span>
              <strong>SCROLL TO ENTER</strong>
              <small>↓</small>
            </div>
          </div>
        )}
      </div>

      {entered && !verticalOpen && (
        <section className="world-screen" aria-label="Digital portfolio journey">
          <div
            className={`world-heading${progress >= 0.3 ? " is-hidden" : ""}`}
            style={{ opacity: 1 - nameFade, transform: `translateY(${-40 * nameFade}px)` }}
          >
            <span className="world-eyebrow">SYSTEM ACCESS GRANTED // SCROLL TO EXPLORE</span>
            <h1>PURVI <span className="name-accent">BHATIA</span></h1>
            <p>Software Developer &amp; AI/ML Enthusiast</p>
          </div>

          <aside
            className={`who-am-i-panel${panelFull ? " is-full" : ""}`}
            aria-label="Who am I?"
            style={{ "--grow": grow }}
          >
            <span className="world-eyebrow">WHO AM I?</span>
            <h2>Curious, hands-on builder.</h2>
            <p className="who-intro">
              I build real products end to end, and explore how AI can make everyday workflows smarter.
            </p>
            <dl className="who-facts">
              <div>
                <dt>By day</dt>
                <dd>Backend features for live client projects, using Laravel, PHP and MySQL.</dd>
              </div>
              <div>
                <dt>AI work</dt>
                <dd>Built the AI side of a communication platform and a hackathon-winning tool.</dd>
              </div>
            </dl>
            {!verticalOpen && (
              <button
                className="who-line line-3 who-more-button"
                type="button"
                onClick={() => {
                  setMoreUsed(true);
                  setVerticalOpen(true);
                }}
                disabled={!panelFull}
                aria-hidden={!panelFull}
              >
                Wanna know more about me?
              </button>
            )}
          </aside>
        </section>
      )}

      <JourneyPage
        open={verticalOpen}
        onClose={() => setVerticalOpen(false)}
      />
    </main>
  );
}


export default App;
