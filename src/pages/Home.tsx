import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import gsap from 'gsap';
import {
  awards,
  campusRoles,
  educationNodes,
  internships,
  navItems,
  profileCards,
  projects,
  skillGroups,
} from '../data/portfolio';

const StarfieldScene = lazy(() => import('../components/space/StarfieldScene'));

const A = `${import.meta.env.BASE_URL}space-assets/`;

const assets = {
  alien: `${A}alien-assistant-cut.png`,
  astronautFloating: `${A}astronaut-floating-cut.png`,
  moonLeft: `${A}moon-surface-left.png`,
  moonRight: `${A}moon-surface-right.png`,
  planetRing: `${A}planet-ring-cut.png`,
  satellite: `${A}satellite-cut.png`,
  ufo: `${A}ufo-cut.png`,
  ufoCow: `${A}ufo-cow-cut.png`,
  profileAstronaut: `${A}profile-astronaut-center-cut.png`,
  skillsAstronaut: `${A}skills-astronaut-center-cut.png`,
  trophyAstronaut: `${A}trophy-astronaut-cut.png`,
  educationPlanet1: `${A}education-planet-1-cut.png`,
  educationPlanet2: `${A}education-planet-2-cut.png`,
  projectGalactic: `${A}project-planet-galactic-cut.png`,
  projectBitemind: `${A}project-planet-bitemind-cut.png`,
  worksBack: `${A}works-astronaut-back-cut.png`,
  campusBack: `${A}campus-astronaut-back-cut.png`,
  internshipBack: `${A}internship-astronaut-back-cut.png`,
  baseBg: `${A}space-base-bg-cut.png`,
  cockpit: `${A}cockpit-bg-cut.png`,
  ufoTop: `${A}ufo-top-cut.png`,
};

type PageKey = 'home' | 'profile' | 'education' | 'skills' | 'awards' | 'internship' | 'campus' | 'works';
type DepthStyle = CSSProperties & { '--depth'?: number; '--tilt'?: number };

const allSections: { id: PageKey; label: string; english: string }[] = [
  { id: 'home', label: '首页', english: 'HOME' },
  ...navItems.map((item) => ({ id: item.id as PageKey, label: item.label, english: item.english })),
];

function useActiveSection() {
  const [active, setActive] = useState<PageKey>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id as PageKey);
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.12, 0.4, 0.7] },
    );
    document.querySelectorAll<HTMLElement>('.space-page').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

function useSectionSnap(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let locked = false;
    let releaseTimer: number | undefined;
    let initialHashTimer: number | undefined;
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    const scrollToSection = (section: HTMLElement, behavior: ScrollBehavior) => {
      const top = section.offsetTop;
      const scrollRoot = document.documentElement;
      const previousBehavior = scrollRoot.style.scrollBehavior;
      if (behavior === 'auto') scrollRoot.style.scrollBehavior = 'auto';
      window.scrollTo({ top, behavior });
      if (behavior === 'auto') {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top, behavior: 'auto' });
          scrollRoot.style.scrollBehavior = previousBehavior;
        });
      }
    };

    const scrollToHashSection = (behavior: ScrollBehavior) => {
      const id = window.location.hash.slice(1);
      if (!id) return;

      const section = Array.from(root.querySelectorAll<HTMLElement>('.space-page'))
        .find((item) => item.id === id);
      if (section) scrollToSection(section, behavior);
    };

    // Direct navigation must not get caught by mandatory snap points between sections.
    const handleHashChange = () => scrollToHashSection('auto');
    const handleInternalNavigation = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (!link) return;

      const id = link.hash.slice(1);
      const section = Array.from(root.querySelectorAll<HTMLElement>('.space-page'))
        .find((item) => item.id === id);
      if (!section) return;

      event.preventDefault();
      window.history.pushState(null, '', `#${id}`);
      scrollToSection(section, 'auto');
    };

    initialHashTimer = window.setTimeout(() => scrollToHashSection('auto'), 120);
    window.addEventListener('hashchange', handleHashChange);
    root.addEventListener('click', handleInternalNavigation);

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth <= 860 || event.ctrlKey || Math.abs(event.deltaY) < 12) return;
      if (event.target instanceof Element && event.target.closest('.alien-chat')) return;

      event.preventDefault();
      if (locked) return;

      const sections = Array.from(root.querySelectorAll<HTMLElement>('.space-page'));
      if (!sections.length) return;

      const viewportCenter = window.scrollY + window.innerHeight / 2;
      let currentIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((section, index) => {
        const sectionCenter = section.offsetTop + section.offsetHeight / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          currentIndex = index;
        }
      });

      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIndex = Math.max(0, Math.min(sections.length - 1, currentIndex + direction));
      if (nextIndex === currentIndex) return;

      locked = true;
      sections[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
      releaseTimer = window.setTimeout(() => {
        locked = false;
      }, 820);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('hashchange', handleHashChange);
      root.removeEventListener('click', handleInternalNavigation);
      window.history.scrollRestoration = previousScrollRestoration;
      if (releaseTimer) window.clearTimeout(releaseTimer);
      if (initialHashTimer) window.clearTimeout(initialHashTimer);
    };
  }, [rootRef]);
}

function usePageAnimation(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-rise]', {
        opacity: 0,
        y: 26,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
      gsap.to('[data-float]', {
        y: -12,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.28,
      });
      gsap.to('[data-spin]', {
        rotate: 360,
        duration: 34,
        repeat: -1,
        ease: 'none',
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}

function useUniverseParallax(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-depth]'));

    const handleMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      root.style.setProperty('--mx', String(x));
      root.style.setProperty('--my', String(y));

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        targets.forEach((target) => {
          const depth = Number(target.dataset.depth ?? 1);
          const tilt = Number(target.dataset.tilt ?? 0);
          gsap.to(target, {
            x: x * depth * 18,
            y: y * depth * 12,
            rotateX: -y * tilt,
            rotateY: x * tilt,
            duration: 0.55,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        });
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);
}

function Logo() {
  return (
    <a href="#home" className="brand-lockup" aria-label="回到首页">
      <span className="brand-planet">
        <span />
      </span>
      <span>
        <strong>LIXIAKUN</strong>
        <strong>PORTFOLIO</strong>
      </span>
    </a>
  );
}

function TopNav({ active }: { active: PageKey }) {
  return (
    <header className="portfolio-topbar">
      <Logo />
      <nav className="top-menu" aria-label="顶部导航">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-active' : ''}>
            {item.label}
          </a>
        ))}
      </nav>
      <a href="#works" className="work-cta">
        <span>查看作品</span>
        <i>→</i>
      </a>
    </header>
  );
}

function LeftRail({ active }: { active: PageKey }) {
  return (
    <aside className="side-rail" data-depth="0.25">
      <div className="rail-list">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-current' : ''}>
            <span>{item.number}</span>
            <strong>{item.label}</strong>
            <em>{item.english}</em>
          </a>
        ))}
      </div>
      <div className="rail-quote">
        <img src={active === 'awards' ? assets.alien : assets.planetRing} alt="" loading="lazy" decoding="async" />
        <strong>探索未知，创造可能。</strong>
        <span>EXPLORE THE UNKNOWN, CREATE POSSIBILITIES.</span>
      </div>
    </aside>
  );
}

function StatusBar() {
  return (
    <footer className="status-bar">
      <div>
        <b>LOCATION</b>
        <span>EARTH / SOLAR SYSTEM</span>
      </div>
      <div>
        <b>STATUS</b>
        <span>MISSION ONLINE</span>
      </div>
      <div className="coordinate">22°16&apos;N, 108.366°E</div>
      <div className="connect">
        <b>CONNECT WITH ME</b>
        <a href="mailto:2843453420@qq.com" aria-label="发送邮件">✉</a>
        <a href="#works" aria-label="查看作品">◎</a>
        <a href="#works" aria-label="LinkedIn">in</a>
        <a href="#works" aria-label="Behance">Bē</a>
      </div>
    </footer>
  );
}

function PageShell({
  id,
  active,
  className = '',
  children,
}: {
  id: PageKey;
  active: PageKey;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`space-page ${className}`} data-page>
      <div className="screen-bezel" />
      <div className="hud-scan" />
      <TopNav active={active} />
      {id !== 'home' && <LeftRail active={active} />}
      <div className="page-content">{children}</div>
      <StatusBar />
    </section>
  );
}

function HudCard({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`hud-panel ${className}`} data-depth="0.38" data-rise>
      {children}
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  subtitle,
  copy,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  copy: string[];
}) {
  return (
    <div className="section-intro" data-rise data-depth="0.22">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <h3>{subtitle}</h3>
      <p className="dots">••••</p>
      {copy.map((line) => (
        <p key={line} className="copy-line">
          {line}
        </p>
      ))}
      <p className="dots">••••</p>
    </div>
  );
}

function AlienAssistant() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState('你好，我是 LIXI AI。点击下方指令，我可以带你浏览这座个人宇宙。');
  const assistantRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = assistantRef.current;
    if (!target) return;
    const ctx = gsap.context(() => {
      gsap.to('.alien-img', { y: -10, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.alien-glow', { opacity: 0.8, scale: 1.08, duration: 1.4, repeat: -1, yoyo: true });
    }, target);
    return () => ctx.revert();
  }, []);

  const replies = {
    个人信息: '李侠坤，25 岁，广西南宁。方向是 AI 产品运营、产品设计与数据分析。',
    浏览路线: '建议依次查看专业技能、实习经历、校园经历和作品星系，你会看到从数据到产品落地的能力轨迹。',
    推荐作品: '可以重点查看 BITEMIND，它更贴近 AI 产品方向；GALACTIC HUNTER 展示了交互实现和前端执行力。',
    联系方式: '邮箱：2843453420@qq.com，坐标：广西南宁。',
  };

  return (
    <div ref={assistantRef} className="alien-assistant" data-depth="-0.45">
      {open && (
        <HudCard className="alien-chat">
          <b>LIXI AI ASSISTANT</b>
          <p>{answer}</p>
          <div>
            {Object.entries(replies).map(([key, value]) => (
              <button key={key} type="button" onClick={() => setAnswer(value)}>
                {key}
              </button>
            ))}
          </div>
        </HudCard>
      )}
      <button
        type="button"
        className="alien-button"
        onClick={() => {
          setAnswer('这个地球人真是个天才');
          setOpen((value) => !value);
        }}
        aria-label="打开外星 AI 助手"
      >
        <span className="alien-glow" />
        <img className="alien-img" src={assets.alien} alt="外星 AI 助手" decoding="async" />
        <span className="alien-tip">LIXI AI ONLINE</span>
      </button>
    </div>
  );
}

function FloatingAstronaut() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [scan, setScan] = useState(false);
  const [online, setOnline] = useState(false);

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to('.hero-astronaut', {
      x: -x * 28,
      y: -y * 18,
      rotateY: x * 11,
      rotateX: -y * 8,
      rotate: x * 4,
      duration: 0.45,
      ease: 'power3.out',
    });
  }

  function handleClick() {
    setScan(true);
    setOnline(true);
    gsap.fromTo(
      '.scan-beam',
      { xPercent: -120, opacity: 0 },
      { xPercent: 160, opacity: 1, duration: 0.95, ease: 'power2.out', onComplete: () => setScan(false) },
    );
    gsap.fromTo(cardRef.current, { opacity: 0, y: 12, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, delay: 0.28 });
  }

  return (
    <div className="hero-astronaut-zone" onPointerMove={handleMove} data-depth="0.7" data-tilt="4">
      <button type="button" onClick={handleClick} className="hero-astronaut-button" aria-label="触发宇航员通讯">
        <img className="hero-astronaut" src={assets.astronautFloating} alt="漂浮宇航员" decoding="async" />
        {scan && <span className="scan-beam" />}
      </button>
      <div className={`hud-panel identity-card ${online ? 'is-online' : ''}`} ref={cardRef}>
        <b>MISSION ONLINE</b>
        <strong>LI XIAKUN</strong>
        <span>AI PRODUCT OPERATION</span>
        <span>PRODUCT DESIGN</span>
        <span>DATA ANALYSIS</span>
      </div>
    </div>
  );
}

function OrbitAsset({
  src,
  className,
  alt = '',
  depth = 0.35,
  href,
  spin = false,
}: {
  src: string;
  className: string;
  alt?: string;
  depth?: number;
  href?: string;
  spin?: boolean;
}) {
  const image = (
    <img
      src={src}
      alt={alt}
      className={`orbit-asset ${className}`}
      loading="lazy"
      decoding="async"
      data-float
      data-depth={depth}
      data-spin={spin ? true : undefined}
    />
  );

  if (!href) return image;
  return (
    <a className="orbit-link" href={href} aria-label={alt || '进入模块'}>
      {image}
    </a>
  );
}

function HeroPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="home" active={active} className="hero-page">
      <OrbitAsset src={assets.planetRing} className="hero-planet-left" href="#education" alt="进入教育背景" depth={-0.4} />
      <OrbitAsset src={assets.satellite} className="hero-satellite" href="#skills" alt="进入专业技能" depth={0.35} />
      <OrbitAsset src={assets.ufo} className="hero-ufo" href="#works" alt="进入作品星系" depth={0.65} />
      <img src={assets.moonLeft} alt="" className="hero-moon-left" decoding="async" data-depth="-0.18" />
      <img src={assets.moonRight} alt="" className="hero-moon-right" decoding="async" data-depth="-0.12" />
      <AlienAssistant />
      <FloatingAstronaut />

      <div className="hero-title-block" data-depth="0.2">
        <HudCard className="design-chip">
          DESIGN
          <span>CODE</span>
          <span>IDEA</span>
        </HudCard>
        <h1 data-rise>
          EXPLORE
          <span>THE LIXIAKUN&apos;S</span>
          <span>SPACE</span>
        </h1>
        <div className="hero-copy" data-rise>
          <b>你好，我是李侠坤</b>
          <p>我关注 AI 产品运营、用户行为数据分析与产品体验优化。</p>
          <p>欢迎进入我的个人宇宙，探索我如何把数据、需求和创意转化为真实产品价值。</p>
          <a href="#profile">
            开始探索 <span>→</span>
          </a>
        </div>
      </div>
    </PageShell>
  );
}

function ProfilePage({ active }: { active: PageKey }) {
  return (
    <PageShell id="profile" active={active} className="profile-page">
      <OrbitAsset src={assets.planetRing} className="profile-saturn" href="#education" depth={0.38} />
      <OrbitAsset src={assets.satellite} className="profile-satellite" href="#skills" depth={0.55} />
      <img src={assets.moonRight} alt="" className="profile-moon" loading="lazy" decoding="async" data-depth="-0.22" />
      <SectionIntro
        eyebrow="ABOUT ME"
        title="个人信息"
        subtitle="身份扫描系统"
        copy={['NASA IDENTITY DATABASE', '懂 AI、懂用户、懂数据，也能推动产品落地。']}
      />
      <a href="#works" className="download-cv" data-rise>
        DOWNLOAD CV <span>→</span>
      </a>
      <img className="profile-astronaut" src={assets.profileAstronaut} alt="个人信息宇航员" loading="lazy" decoding="async" data-float data-depth="0.5" />
      <div className="profile-cards">
        {profileCards.map((card, index) => (
          <HudCard key={card.label} className={`profile-card pc-${index + 1}`}>
            <i>{index + 1 < 10 ? `0${index + 1}` : index + 1}</i>
            <strong>{card.label}</strong>
            <b>{card.value}</b>
            <span>{card.meta}</span>
          </HudCard>
        ))}
      </div>
    </PageShell>
  );
}

function EducationPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="education" active={active} className="education-page">
      <SectionIntro
        eyebrow="EDUCATION ORBIT"
        title="教育轨道"
        subtitle="从管理学到产品"
        copy={['从信阳农林学院到广西大学，我持续训练组织协调、问题分析和公共事务理解能力。']}
      />
      <div className="education-orbit-line" />
      <img className="edu-planet edu-p1" src={assets.educationPlanet1} alt="本科阶段星球" loading="lazy" decoding="async" data-float data-depth="0.42" />
      <img className="edu-planet edu-p2" src={assets.educationPlanet2} alt="硕士阶段星球" loading="lazy" decoding="async" data-float data-depth="0.62" />
      <OrbitAsset src={assets.satellite} className="edu-satellite" href="#skills" depth={0.6} />
      <OrbitAsset src={assets.ufo} className="edu-rocket" href="#campus" depth={0.5} />
      {educationNodes.map((node, index) => (
        <HudCard key={node.period} className={`edu-card edu-card-${index + 1}`}>
          <small>{String(index + 1).padStart(2, '0')} ORBITAL NODE</small>
          <h3>{node.period}</h3>
          <b>{node.school}</b>
          <strong>{node.major}</strong>
          <span>{node.degree}</span>
          <hr />
          <em>ACHIEVEMENT</em>
          <ul>
            {node.achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </HudCard>
      ))}
      <HudCard className="education-database">
        <b>EDUCATION DATABASE</b>
        <p>2020-2024 信阳农林学院本科</p>
        <p>2024-2027 广西大学硕士</p>
      </HudCard>
    </PageShell>
  );
}

function SkillsPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="skills" active={active} className="skills-page">
      <img className="skills-ufo-top" src={assets.ufoTop} alt="" loading="lazy" decoding="async" data-float data-depth="-0.3" />
      <SectionIntro
        eyebrow="SKILL SYSTEM"
        title="能力装备舱"
        subtitle="宇航员装备系统"
        copy={['AI 与大模型、产品能力、数据能力和技术基础共同构成我的任务装备。']}
      />
      <img className="skills-astronaut" src={assets.skillsAstronaut} alt="技能页宇航员" loading="lazy" decoding="async" data-float data-depth="0.48" />
      <HudCard className="skill-status">
        <b>SKILL STATUS</b>
        <span>SYSTEM ONLINE</span>
        <span>ALL MODULES READY</span>
      </HudCard>
      <div className="skill-cards">
        {skillGroups.map((group, index) => (
          <HudCard key={group.title} className={`skill-card skill-card-${index + 1}`}>
            <span className="skill-scan" aria-hidden="true" />
            <h3>{String(index + 1).padStart(2, '0')} {group.title}</h3>
            <span>{group.english}</span>
            <div className="skill-orb">✓</div>
            {group.list.map((item) => (
              <p key={item}>→ {item}</p>
            ))}
          </HudCard>
        ))}
      </div>
      <CoreCompetencies />
    </PageShell>
  );
}

function AwardsPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="awards" active={active} className="awards-page">
      <SectionIntro
        eyebrow="MISSION ACHIEVEMENT"
        title="荣誉奖项"
        subtitle="阶段性任务徽章"
        copy={['每一份荣誉都是探索路上的节点，也记录了持续学习和稳定执行的能力。']}
      />
      <img className="trophy-astronaut" src={assets.trophyAstronaut} alt="举奖杯宇航员" loading="lazy" decoding="async" data-float data-depth="0.45" />
      <img className="awards-moon" src={assets.moonRight} alt="" loading="lazy" decoding="async" data-depth="-0.2" />
      <OrbitAsset src={assets.satellite} className="awards-satellite" depth={0.55} />
      <div className="award-list">
        {awards.map(([title, english, copy], index) => (
          <HudCard key={title} className="award-card">
            <i>{String(index + 1).padStart(2, '0')}</i>
            <div className="award-medal">{index === 3 ? 'CET-6' : '★'}</div>
            <h3>{title}</h3>
            <b>{english}</b>
            <p>{copy}</p>
          </HudCard>
        ))}
      </div>
    </PageShell>
  );
}

function InternshipPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="internship" active={active} className="internship-page">
      <SectionIntro
        eyebrow="MISSION EXPERIENCE"
        title="实习经历"
        subtitle="真实业务任务记录"
        copy={['重点能力：AI 产品运营、数据分析、产品思维、用户运营。', '所有经历均以独立 HTML 文本层展示，卡片优先保证可读性。']}
      />
      <img className="cockpit-bg" src={assets.cockpit} alt="" loading="lazy" decoding="async" data-depth="-0.25" />
      <img className="internship-astronaut" src={assets.internshipBack} alt="实习经历背影宇航员" loading="lazy" decoding="async" data-float data-depth="0.28" />
      <div className="mission-map">
        {internships.map((item, index) => (
          <a key={item.title} href={`#mission-${index + 1}`} className={`mission-node mn-${index + 1}`}>
            <span>MISSION 0{index + 1}</span>
            <b>{item.role}</b>
            <em>{item.year}</em>
          </a>
        ))}
      </div>
      <div className="mission-cards">
        {internships.map((item, index) => (
          <HudCard key={item.title} className="mission-card">
            <div id={`mission-${index + 1}`} className="mission-anchor" />
            <div className="card-headline">
              <small>MISSION 0{index + 1}</small>
              <time>{item.year}</time>
            </div>
            <h3>{item.title}</h3>
            <b>{item.role}</b>
            <div className="focus-tags">
              {item.focus.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <ul className="task-list">
              {item.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <div className="progress-strip"><span /></div>
          </HudCard>
        ))}
      </div>
    </PageShell>
  );
}

function CampusPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="campus" active={active} className="campus-page">
      <img className="campus-bg" src={assets.baseBg} alt="" loading="lazy" decoding="async" data-depth="-0.28" />
      <SectionIntro
        eyebrow="CAMPUS COMMAND"
        title="校园经历"
        subtitle="组织协调与学生服务"
        copy={['在广西大学，我同时承担兼职辅导员、班长与助教职责，持续训练项目管理、多方协调和需求洞察能力。']}
      />
      <HudCard className="commander-card">
        <small>CAMPUS COMMANDER</small>
        <h3>广西大学</h3>
        <b>兼职辅导员 / 班长 / 助教</b>
        <strong>TEAM SIZE: 70 MEMBERS</strong>
        <span>2025.09 - 至今</span>
      </HudCard>
      <img className="campus-astronaut" src={assets.campusBack} alt="校园经历背影宇航员" loading="lazy" decoding="async" data-float data-depth="0.3" />
      <div className="campus-cards">
        {campusRoles.map((item, index) => (
          <HudCard key={item.title} className="campus-card">
            <div className="card-headline">
              <small>MISSION 0{index + 1}</small>
              <time>{item.time}</time>
            </div>
            <h3>{item.title}</h3>
            <b>{item.org}</b>
            <div className="focus-tags">
              {item.focus.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <ul className="task-list">
              {item.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <div className="progress-strip"><span /></div>
          </HudCard>
        ))}
      </div>
    </PageShell>
  );
}

function WorksPage({ active }: { active: PageKey }) {
  return (
    <PageShell id="works" active={active} className="works-page">
      <img className="works-ufo-cow" src={assets.ufoCow} alt="" loading="lazy" decoding="async" data-float data-depth="-0.25" />
      <SectionIntro
        eyebrow="PROJECT GALAXY"
        title="作品星系"
        subtitle="PROJECT GALAXY"
        copy={['用代码与设计构建想法，让创意落地，解决真实问题。']}
      />
      <HudCard className="project-overview">
        <b>PROJECT OVERVIEW</b>
        <div><strong>2</strong><span>PROJECTS</span></div>
        <div><strong>100%</strong><span>DEPLOYED</span></div>
        <div><strong>AI ×</strong><span>VIBE CODING</span></div>
      </HudCard>
      <div className="project-galaxy">
        {projects.map((project, index) => (
          <div key={project.title} className={`project-orbit project-${index + 1}`} data-depth={index === 0 ? 0.42 : 0.62}>
            <img
              src={index === 0 ? assets.projectGalactic : assets.projectBitemind}
              alt={`${project.title} 星球`}
              loading="lazy"
              decoding="async"
              data-float
              data-spin
            />
            <h3>{project.title}</h3>
            <b>{project.subtitle}</b>
            <a href={project.url} target="_blank" rel="noreferrer">ENTER PROJECT <span>→</span></a>
          </div>
        ))}
      </div>
      <img className="works-astronaut" src={assets.worksBack} alt="作品星系背影宇航员" loading="lazy" decoding="async" data-float data-depth="0.32" />
      <ProjectInfoPanels />
      <CoreCompetencies />
    </PageShell>
  );
}

function ProjectInfoPanels() {
  return (
    <>
      {projects.map((project, index) => (
        <HudCard key={project.title} className={`project-info project-info-${index + 1}`}>
          <small>{project.number}</small>
          <h3>{project.title}</h3>
          <p><b>TYPE</b> {project.type}</p>
          <p><b>ROLE</b> {project.role}</p>
          <div>
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {project.features.map((feature) => <p key={feature}>✓ {feature}</p>)}
          <a href={project.url} target="_blank" rel="noreferrer">{index === 0 ? 'PLAY NOW' : 'TRY IT NOW'} →</a>
        </HudCard>
      ))}
      <HudCard className="project-database">
        <b>PROJECT DATABASE</b>
        <strong>2</strong>
        <span>PROJECTS</span>
        <em>AI × DESIGN × CODE</em>
      </HudCard>
    </>
  );
}

function CoreCompetencies() {
  const items = ['AI 产品运营', '产品思维', '用户体验', '需求洞察', '数据分析', '持续迭代'];
  return (
    <HudCard className="core-strip">
      {items.map((item) => (
        <div key={item}>
          <span>✓</span>
          <b>{item}</b>
          <em>{item === 'AI 产品运营' ? 'AI PRODUCT OPS' : 'CORE COMPETENCE'}</em>
        </div>
      ))}
    </HudCard>
  );
}

function SpacePortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection();

  usePageAnimation(rootRef);
  useUniverseParallax(rootRef);
  useSectionSnap(rootRef);

  const pages = useMemo(
    () => [
      <HeroPage key="home" active={active} />,
      <ProfilePage key="profile" active={active} />,
      <EducationPage key="education" active={active} />,
      <SkillsPage key="skills" active={active} />,
      <AwardsPage key="awards" active={active} />,
      <InternshipPage key="internship" active={active} />,
      <CampusPage key="campus" active={active} />,
      <WorksPage key="works" active={active} />,
    ],
    [active],
  );

  return (
    <div ref={rootRef} className="portfolio-universe" style={{ '--depth': 1 } as DepthStyle}>
      <div className="launch-loader">
        <span>MISSION LOADING</span>
      </div>
      <Suspense fallback={<div className="fixed inset-0 bg-[#f7f7f4]" />}>
        <StarfieldScene />
      </Suspense>
      <div className="mobile-jump">
        {allSections.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-active' : ''}>
            {item.label}
          </a>
        ))}
      </div>
      {pages}
    </div>
  );
}

export default function Home() {
  return <SpacePortfolio />;
}
