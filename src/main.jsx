import React, { useEffect, useState } from 'react';
import AdminDashboard from './AdminDashboard';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Menu, X, Sun, Moon, Globe, Mail, Phone, Youtube,
  Instagram, Facebook, MessageCircle, FileSpreadsheet, FileText, Video,
  Megaphone, Settings, BriefcaseBusiness, Play, Eye, LockKeyhole,
  LogOut, Plus, Trash2, Save
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

const contact = {
  email: 'Hussainmahbub1187@gmail.com',
  phone: '+8801780833658',
  whatsapp: 'https://wa.me/8801780833658',
  facebook: 'https://www.facebook.com/Mahbubhussainmahbub58',
  instagram: 'https://www.instagram.com/mahbubhussain0/',
  youtube: 'https://www.youtube.com/@Mahbubhussainkng'
};

const content = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Services', 'Portfolio', 'Contact'],
    eyebrow: 'INDEPENDENT DIGITAL PROFESSIONAL',
    hello: "Hello, I'm",
    name: 'Mahbub Hussain',
    role: 'Digital Service Provider & Motion Graphics Designer',
    intro: 'I help people and businesses communicate better through digital services, creative motion videos, and practical online solutions.',
    contact: 'Let’s Talk',
    portfolio: 'Explore Portfolio',
    aboutTag: 'A LITTLE ABOUT ME',
    aboutTitle: 'Turning ideas into clear digital experiences.',
    aboutText: 'I work across digital services, document and spreadsheet tasks, and motion-based promotional content. My focus is on delivering useful, clear, and professional results.',
    skillsTag: 'WHAT I CAN DO',
    skillsTitle: 'Skills & Expertise',
    servicesTag: 'HOW I CAN HELP',
    servicesTitle: 'Services',
    portfolioTag: 'SELECTED WORK',
    portfolioTitle: 'Portfolio',
    portfolioText: 'A growing collection of creative and digital projects. Add your real work from the admin dashboard.',
    contactTag: 'GET IN TOUCH',
    contactTitle: 'Have a project in mind?',
    contactText: 'Tell me what you need. I’ll be happy to discuss how I can help.',
    send: 'Send an Email',
    footer: 'Designed with purpose. Built with care.',
    visitors: 'VISITORS',
    admin: 'Admin'
  },
  bn: {
    nav: ['হোম', 'পরিচিতি', 'দক্ষতা', 'সার্ভিস', 'পোর্টফোলিও', 'যোগাযোগ'],
    eyebrow: 'স্বাধীন ডিজিটাল প্রফেশনাল',
    hello: 'আসসালামু আলাইকুম, আমি',
    name: 'মাহবুব হোসাইন',
    role: 'ডিজিটাল সার্ভিস প্রোভাইডার ও মোশন গ্রাফিক্স ডিজাইনার',
    intro: 'ডিজিটাল সার্ভিস, সৃজনশীল মোশন ভিডিও এবং অনলাইন সমাধানের মাধ্যমে ব্যক্তি ও প্রতিষ্ঠানকে আরও সুন্দরভাবে উপস্থাপনে সহায়তা করি।',
    contact: 'যোগাযোগ করুন',
    portfolio: 'পোর্টফোলিও দেখুন',
    aboutTag: 'আমার সম্পর্কে',
    aboutTitle: 'ভাবনাকে রূপ দিই সুন্দর ডিজিটাল অভিজ্ঞতায়।',
    aboutText: 'আমি ডিজিটাল সার্ভিস, ডকুমেন্ট ও স্প্রেডশিটের কাজ এবং প্রচারণামূলক মোশন ভিডিও নিয়ে কাজ করি। উপকারী, সহজবোধ্য ও পেশাদার ফলাফল দেওয়াই আমার লক্ষ্য।',
    skillsTag: 'যেসব কাজে দক্ষ',
    skillsTitle: 'দক্ষতা ও অভিজ্ঞতা',
    servicesTag: 'যেভাবে সহায়তা করতে পারি',
    servicesTitle: 'আমার সার্ভিস',
    portfolioTag: 'নির্বাচিত কাজ',
    portfolioTitle: 'পোর্টফোলিও',
    portfolioText: 'সৃজনশীল ও ডিজিটাল কাজের সংগ্রহ। অ্যাডমিন ড্যাশবোর্ড থেকে নিজের বাস্তব কাজ যুক্ত করুন।',
    contactTag: 'যোগাযোগ করুন',
    contactTitle: 'আপনার কি কোনো কাজের পরিকল্পনা আছে?',
    contactText: 'আপনার প্রয়োজনের কথা জানান। কীভাবে সহযোগিতা করতে পারি, তা নিয়ে কথা বলতে ভালো লাগবে।',
    send: 'ইমেইল পাঠান',
    footer: 'পরিকল্পনায় সুন্দর, কাজে যত্নশীল।',
    visitors: 'ভিজিটর',
    admin: 'অ্যাডমিন'
  }
};

const skills = [
  ['Microsoft Word', 'ডকুমেন্ট তৈরি ও ফরম্যাটিং', FileText],
  ['Microsoft Excel', 'স্প্রেডশিট ও ডেটা এন্ট্রি', FileSpreadsheet],
  ['Motion Graphics', 'মোশন গ্রাফিক্স ভিডিও', Video],
  ['Motion Marketing', 'প্রমোশনাল ও মার্কেটিং ভিডিও', Megaphone],
  ['Facebook Monetization', 'মনিটাইজেশন সেটআপ সহায়তা', Settings],
  ['Online Digital Services', 'বিভিন্ন অনলাইন ডিজিটাল কাজ', BriefcaseBusiness]
];

const services = [
  ['Document & Office Services', 'Word documents, formatting, and professional office tasks.', 'ডকুমেন্ট তৈরি, ফরম্যাটিং ও অফিস-সংক্রান্ত কাজ।', FileText],
  ['Excel & Data Entry', 'Organized spreadsheets and accurate data-entry support.', 'গোছানো স্প্রেডশিট ও নির্ভুল ডেটা এন্ট্রি।', FileSpreadsheet],
  ['Motion Graphics Videos', 'Engaging motion videos for brands, pages, and campaigns.', 'ব্র্যান্ড, পেজ ও ক্যাম্পেইনের জন্য আকর্ষণীয় মোশন ভিডিও।', Video],
  ['Promotional Video Creation', 'Promotional and marketing videos for digital platforms.', 'ডিজিটাল প্ল্যাটফর্মের জন্য প্রচারণামূলক ভিডিও।', Megaphone],
  ['Facebook Monetization Setup', 'Guidance with Facebook monetization setup and requirements.', 'ফেসবুক মনিটাইজেশন সেটআপ ও প্রয়োজনীয় বিষয়ে সহায়তা।', Settings],
  ['Online Digital Services', 'Practical support for a range of online digital tasks.', 'বিভিন্ন অনলাইন ডিজিটাল কাজে প্রয়োজনীয় সহযোগিতা।', BriefcaseBusiness]
];

function App() {
  const [lang, setLang] = useState('en');
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [projects, setProjects] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("All");
const [profileImage, setProfileImage] = useState('');
const categories = [
  "All",
  ...new Set(
    projects
      .map(project => project.category || "Other")
      .filter(Boolean)
  )
];

const filteredProjects =
  selectedCategory === "All"
    ? projects
    : projects.filter(
        project => (project.category || "Other") === selectedCategory
      );
  const [visits, setVisits] = useState(0);
  const [admin, setAdmin] = useState(location.pathname === '/admin');
  const [session, setSession] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const t = content[lang];

 useEffect(() => {
  document.documentElement.lang = lang;

  const n = Number(localStorage.getItem('mh_visits') || 0) + 1;
  localStorage.setItem('mh_visits', n);
  setVisits(n);

  if (supabase) {
    // Load portfolio projects
    supabase
      .from('portfolio_projects')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          console.error('Projects load error:', error.message);
          return;
        }
        setProjects(data || []);
      });

    // Load profile image
    supabase
      .from('site_settings')
      .select('profile_image_url')
      .eq('id', 1)
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.error('Profile image load error:', error.message);
          return;
        }
        setProfileImage(data?.profile_image_url || '');
      });

    // Admin login session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, currentSession) => {
        setSession(currentSession);
      });

    return () => subscription.unsubscribe();
  } else {
    setProjects([]);
  }
}, []);

  useEffect(() => {
    const onPop = () => setAdmin(location.pathname === '/admin');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goAdmin = () => {
    history.pushState({}, '', '/admin');
    setAdmin(true);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    history.pushState({}, '', '/');
    setAdmin(false);
    window.scrollTo(0, 0);
  };

const saveProjects = async (items) => {
  if (!supabase) return;

  const oldIds = projects.map((p) => p.id);
  const newIds = items.map((p) => p.id);

  const deletedIds = oldIds.filter((id) => !newIds.includes(id));
  const addedItems = items.filter((p) => !oldIds.includes(p.id));

  if (deletedIds.length > 0) {
    const { error } = await supabase
      .from('portfolio_projects')
      .delete()
      .in('id', deletedIds);

    if (error) {
      alert('ডিলিট করা যায়নি: ' + error.message);
      return;
    }
  }

  if (addedItems.length > 0) {
    const { error } = await supabase
      .from('portfolio_projects')
   .insert(addedItems.map(({ title, url, type, category, description, thumbnail_url }) => ({
  title,
  url,
  type: type || 'image',
  category: category || 'Other',
  description: description || '',
  thumbnail_url: thumbnail_url || ''
})));
    if (error) {
      alert('প্রজেক্ট সেভ হয়নি: ' + error.message);
      return;
    }
  }

  const { data, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    alert(error.message);
    return;
  }

  setProjects(data || []);
};

  const signIn = async (event) => {
    event.preventDefault();
    setLoginError('');

    if (!supabase) {
      setLoginError('Supabase is not configured. Add your project URL and anon key to .env.local, then restart the app.');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPass
    });

    if (error) setLoginError(error.message);
    else setSession(data.session);
  };

  const addProject = () => {
    if (!newTitle.trim() || !newUrl.trim()) return;
    saveProjects([...projects, {
      id: Date.now(),
      title: newTitle.trim(),
      url: newUrl.trim()
    }]);
    setNewTitle('');
    setNewUrl('');
  };

  if (admin) {
    return (
      <div className="admin-shell">
        <div className="admin-top">
          <button className="brand" onClick={goHome}>MH<span>.</span></button>
          <span className="admin-label">ADMIN CONSOLE</span>
          <button className="outline-btn" onClick={goHome}>
            View website <ArrowUpRight size={15} />
          </button>
        </div>

        <main className="admin-main">
          {!session ? (
            <div className="login-card">
              <div className="admin-icon"><LockKeyhole /></div>
              <p className="eyebrow">SECURE ACCESS</p>
              <h1>Admin <em>Login</em></h1>
              <p className="muted">Sign in with your authorized Supabase administrator account.</p>

              <form onSubmit={signIn}>
                <label>Email address</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(event) => setLoginEmail(event.target.value)}
                  placeholder="admin@example.com"
                />

                <label>Password</label>
                <input
                  type="password"
                  required
                  value={loginPass}
                  onChange={(event) => setLoginPass(event.target.value)}
                  placeholder="Your password"
                />

                <button className="gold-btn full" type="submit">
                  Sign in <ArrowUpRight size={16} />
                </button>

                {loginError && <p className="error">{loginError}</p>}
              </form>

              {!supabase && (
                <p className="setup-note">
                  Setup required: configure Supabase before admin login.
                </p>
              )}
            </div>
          ) : (
            <AdminDashboard
              visits={visits}
              projects={projects}
              onSignOut={async () => {
                await supabase?.auth.signOut();
                setSession(null);
              }}
onAddProject={(title, url, type = "image", category = "Other", description = "", thumbnailUrl = "") => saveProjects([
  ...projects,
  {
    id: Date.now(),
    title,
    url,
    type,
    category,
    description,
    thumbnail_url: thumbnailUrl
  }
])}
            onDeleteProject={(id) => saveProjects(projects.filter((project) => project.id !== id))}
onSaveProfileImage={async (url) => {
  const { error } = await supabase
    .from('site_settings')
    .update({
      profile_image_url: url,
      updated_at: new Date().toISOString()
    })
    .eq('id', 1);

  if (error) {
    throw new Error(error.message);
  }

  setProfileImage(url);
}}
            />
          )}
        </main>
      </div>
    );
  }

  return (
    <div className={dark ? 'site dark' : 'site light'}>
      <header className="header">
        <a className="brand" href="#home">MH<span>.</span></a>

        <nav className={menu ? 'nav open' : 'nav'}>
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={['#home', '#about', '#skills', '#services', '#portfolio', '#contact'][index]}
              onClick={() => setMenu(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button aria-label="Change language" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>
            <Globe size={16} /> {lang === 'en' ? 'BN' : 'EN'}
          </button>
          <button aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>
            {menu ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="eyebrow"><span className="pulse" />{t.eyebrow}</div>
              <p className="hello">{t.hello}</p>
              <h1>{t.name}<span className="gold-dot">.</span></h1>
              <h2>{t.role}</h2>
              <p className="hero-intro">{t.intro}</p>
              <div className="hero-buttons">
                <a className="gold-btn" href="#contact">{t.contact}<ArrowUpRight size={17} /></a>
                <a className="text-btn" href="#portfolio">{t.portfolio}<ArrowUpRight size={17} /></a>
              </div>
              <div className="social-row">
                <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
                <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
                <a href={contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
              </div>
            </motion.div>

            <motion.div
              className="portrait-wrap"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="portrait-frame">
               <div className="portrait-placeholder">
  <img
   src={profileImage || ""}
    alt="Mahbub Hussain"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "inherit"
    }}
  />
</div>
              </div>
              <div className="portrait-caption">
                <span className="caption-line" /> DIGITAL • CREATIVE • PROFESSIONAL
              </div>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
            </motion.div>
          </div>
          <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></a>

          </section>

        <section className="section about" id="about">
          <div className="section-kicker">01 / {t.aboutTag}</div>
          <div className="about-grid">
            <h2 className="section-title">{t.aboutTitle}</h2>
            <div>
              <p className="body-copy">{t.aboutText}</p>
              <div className="mini-facts">
                <div><strong>06+</strong><span>CORE SKILL AREAS</span></div>
                <div><strong>02</strong><span>WORK LANGUAGES</span></div>
                <div><strong>24/7</strong><span>ONLINE PRESENCE</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
  <div className="section-kicker">02 / {t.skillsTag}</div>

  <div className="section-heading">
    <h2 className="section-title">
      {t.skillsTitle}<span className="gold-dot">.</span>
    </h2>
    <p className="muted">
      A practical mix of office, creative, and digital skills.
    </p>
  </div>
          <div className="skill-grid">
            {skills.map(([name, desc, Icon], index) => (
              <motion.article
                className="skill-card"
                key={name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="card-icon"><Icon /></div>
                <h3>{name}</h3>
                <p>
                  {lang === 'bn'
                    ? desc
                    : name === 'Microsoft Word'
                      ? 'Document creation and formatting'
                      : name === 'Microsoft Excel'
                        ? 'Spreadsheets and data entry'
                        : name === 'Motion Graphics'
                          ? 'Creative motion graphics videos'
                          : name === 'Motion Marketing'
                            ? 'Promotional and marketing videos'
                            : name === 'Facebook Monetization'
                              ? 'Monetization setup assistance'
                              : 'A range of online digital tasks'}
                </p>
                <span className="card-index">0{index + 1}</span>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-kicker">03 / {t.servicesTag}</div>
          <div className="section-heading">
            <h2 className="section-title">{t.servicesTitle}<span className="gold-dot">.</span></h2>
          </div>
          <div className="service-list">
            {services.map(([name, english, bengali, Icon], index) => (
              <article className="service-item" key={name}>
                <span className="service-no">0{index + 1}</span>
                <Icon className="service-icon" />
                <h3>{name}</h3>
                <p>{lang === 'bn' ? bengali : english}</p>
                <ArrowUpRight className="service-arrow" />
              </article>
            ))}
          </div>
        </section>

     
<section className="section portfolio" id="portfolio">
  <div className="section-kicker">04 / {t.portfolioTag}</div>

  <div className="section-heading">
    <h2 className="section-title">
      {t.portfolioTitle}<span className="gold-dot">.</span>
    </h2>
    <p className="muted">{t.portfolioText}</p>
  </div>
<div className="portfolio-grid">
  <div className="portfolio-card">
    <div
      className="portfolio-image"
      style={{
        minHeight: "220px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "12px",
        background: "linear-gradient(135deg, #171717, #30220c)"
      }}
    >
      <span style={{ fontSize: "55px" }}>📰</span>
      <h3 style={{ color: "#d6ad60" }}>CardGhor</h3>
      <span style={{ color: "#ffffff" }}>
        বাংলা নিউজ ফটোকার্ড স্টুডিও
      </span>
    </div>

    <div className="portfolio-card-info">
      <span className="portfolio-category">Web Tool</span>
      <h3>CardGhor – News Photo Card Studio</h3>
      <p>সহজেই তৈরি করুন আকর্ষণীয় বাংলা নিউজ ফটোকার্ড।</p>

      <a
        href="/cardghor/index.html"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        Open CardGhor ↗
      </a>
    </div>
  </div>
</div>
  <div className="portfolio-filters">
    {categories.map((cat) => (
      <button
        key={cat}
        className={`portfolio-filter ${selectedCategory === cat ? "active" : ""}`}
        onClick={() => setSelectedCategory(cat)}
      >
        {cat}
      </button>
    ))}
  </div>

  {filteredProjects.length > 0 ? (
    <div className="portfolio-grid">
      {filteredProjects.map((project) => (
        <div className="portfolio-card" key={project.id}>
          <div className="portfolio-image">
            {project.type === "video" ? (
              <video
                src={project.url}
poster={project.thumbnail_url || undefined}
                controls
                preload="metadata"
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
            ) : project.type === "youtube" ? (
              <iframe
                src={`https://www.youtube.com/embed/${project.url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^&?/]+)/)?.[1] || ""}`}
                title={project.title}
                allowFullScreen
                style={{
                  width: "100%",
                  height: "100%",
                  border: 0
                }}
              />
            ) : project.type === "facebook" ? (
              <div className="portfolio-link-preview">
                <Facebook size={35} />
                <span>View Facebook Project</span>
                <a href={project.url} target="_blank" rel="noreferrer">
                  Open Project
                </a>
              </div>
            ) : (
              <a href={project.url} target="_blank" rel="noreferrer">
                <img src={project.url} alt={project.title} />
              </a>
            )}
          </div>

          <div className="portfolio-card-info">
            <span className="portfolio-category">
              {project.category || "Other"}
            </span>

            <h3>{project.title}</h3>

            {project.description && (
              <p>{project.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="empty-portfolio">
      <div className="empty-icon"><Play /></div>
      <p>
        {projects.length > 0
          ? "NO PROJECTS IN THIS CATEGORY"
          : "YOUR CREATIVE WORK WILL APPEAR HERE"}
      </p>
      <span>
        {projects.length > 0
          ? "Try selecting another category."
          : "Portfolio gallery is ready for your first project."}
      </span>
    </div>
  )}
</section>
        <section className="section contact" id="contact">
          <div className="section-kicker">05 / {t.contactTag}</div>
          <div className="contact-grid">
            <div>
              <h2 className="section-title">
                {t.contactTitle}<span className="gold-dot">.</span>
              </h2>
              <p className="body-copy">{t.contactText}</p>
              <a className="gold-btn" href={`mailto:${contact.email}`}>
                {t.send}<ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-links">
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle /><span><small>WHATSAPP</small>+880 1780-833658</span><ArrowUpRight />
              </a>
              <a href={`tel:${contact.phone}`}>
                <Phone /><span><small>PHONE</small>+880 1780-833658</span><ArrowUpRight />
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail /><span><small>EMAIL</small>{contact.email}</span><ArrowUpRight />
              </a>
              <a href={contact.facebook} target="_blank" rel="noreferrer">
                <Facebook /><span><small>FACEBOOK</small>Mahbub Hussain</span><ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">MH<span>.</span></a>
        <p>© {new Date().getFullYear()} Mahbub Hussain. {t.footer}</p>
        <div className="footer-right">
          <span><Eye size={14} /> {t.visitors}: {visits}</span>
          <button onClick={goAdmin}><LockKeyhole size={13} /> {t.admin}</button>
        </div>
      </footer>

      <a className="whatsapp-float" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle />
      </a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);