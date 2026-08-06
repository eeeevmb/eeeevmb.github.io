import { useEffect, useMemo, useState } from "react";
import SpotlightCard from "./components/SpotlightCard";
import { categories, posts } from "./data/posts";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__blob ambient__blob--one" />
      <div className="ambient__blob ambient__blob--two" />
      <div className="ambient__blob ambient__blob--three" />
      <div className="ambient__grid" />
      <div className="ambient__noise" />
    </div>
  );
}

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header flex items-center justify-between">
      <a className="brand focus-ring" href="#top" aria-label="Northstar 首页">
        <span className="brand__mark">N</span>
        <span>NORTHSTAR</span>
      </a>

      <nav className="desktop-nav hidden items-center gap-8 md:flex" aria-label="主导航">
        <a href="#articles">文章</a>
        <a href="#about">关于</a>
        <a className="nav-cta" href="#subscribe">
          订阅更新
        </a>
      </nav>

      <button
        className="menu-button focus-ring"
        type="button"
        aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <MenuIcon open={menuOpen} />
      </button>

      <nav className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-label="移动端导航">
        <a href="#articles" onClick={() => setMenuOpen(false)}>文章</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>关于</a>
        <a href="#subscribe" onClick={() => setMenuOpen(false)}>订阅更新</a>
      </nav>
    </header>
  );
}

function Hero({ scrollY, onRead }) {
  const movement = Math.min(scrollY * 0.16, 88);
  const fade = Math.max(1 - scrollY / 720, 0.25);
  const scale = Math.max(1 - scrollY / 10000, 0.95);

  return (
    <section
      className="hero relative flex flex-col items-start justify-center"
      id="top"
      style={{
        "--hero-y": `${movement}px`,
        "--hero-opacity": fade,
        "--hero-scale": scale,
      }}
    >
      <div className="hero__eyebrow reveal reveal--one">
        <span className="status-dot" /> 独立开发者的公开笔记
      </div>
      <h1 className="hero__title reveal reveal--two">
        思考、设计，
        <span>然后动手创造。</span>
      </h1>
      <p className="hero__intro reveal reveal--three">
        记录我学习前端、打磨产品与独立创作的过程。把复杂的事情，讲得尽可能简单。
      </p>
      <div className="hero__actions reveal reveal--four flex items-center gap-6">
        <button className="primary-button focus-ring" type="button" onClick={onRead}>
          阅读最新文章 <ArrowIcon />
        </button>
        <a className="text-link focus-ring" href="#articles">浏览全部文章</a>
      </div>
      <div className="hero__orbit" aria-hidden="true">
        <span className="orbit orbit--outer" />
        <span className="orbit orbit--inner" />
        <span className="orbit__core">N</span>
      </div>
    </section>
  );
}

function ArticleCard({ post, onOpen, featured = false }) {
  return (
    <SpotlightCard
      className={
        featured
          ? "article-card article-card--featured flex flex-col justify-between"
          : "article-card flex flex-col justify-between"
      }
      onClick={() => onOpen(post)}
    >
      <div className="article-card__topline">
        <span>{post.category}</span>
        <span>{post.number}</span>
      </div>
      <div className="article-card__content">
        <p className="article-card__meta">{post.date} · {post.readTime}</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </div>
      <div className="article-card__footer">
        <span>阅读文章</span>
        <ArrowIcon />
      </div>
    </SpotlightCard>
  );
}

function ArticleDialog({ post, onClose }) {
  useEffect(() => {
    if (!post) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.body.classList.add("dialog-open");
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.classList.remove("dialog-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <article
        className="article-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close focus-ring" type="button" onClick={onClose} autoFocus>
          <span aria-hidden="true">×</span>
          <span className="sr-only">关闭文章</span>
        </button>
        <p className="article-dialog__label">{post.category} · {post.date}</p>
        <h2 id="dialog-title">{post.title}</h2>
        <p className="article-dialog__lead">{post.excerpt}</p>
        <div className="article-dialog__body">
          {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="article-dialog__end">NORTHSTAR · {post.readTime}</div>
      </article>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("全部");
  const [selectedPost, setSelectedPost] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    function updateScroll() {
      setScrollY(window.scrollY);
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const visiblePosts = useMemo(() => {
    if (activeCategory === "全部") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <AmbientBackground />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <Hero scrollY={scrollY} onRead={() => setSelectedPost(posts[0])} />

        <section className="articles-section" id="articles">
          <div className="section-heading grid items-end gap-12">
            <div>
              <p className="section-label">LATEST WRITING / 2026</p>
              <h2>最近写下的东西</h2>
            </div>
            <p>关于代码、设计，以及把想法变成真实产品的过程。</p>
          </div>

          <div className="category-list flex gap-2" aria-label="文章分类">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "is-active focus-ring" : "focus-ring"}
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="articles-grid">
            {visiblePosts.map((post, index) => (
              <ArticleCard
                key={post.id}
                post={post}
                onOpen={setSelectedPost}
                featured={activeCategory === "全部" && index === 0}
              />
            ))}
          </div>
        </section>

        <section className="about-section grid items-center" id="about">
          <div className="about-section__number">05</div>
          <div className="about-section__copy">
            <p className="section-label">ABOUT THIS BLOG</p>
            <h2>保持好奇，也保持诚实。</h2>
            <p>
              我是 Evan，一名正在持续学习的独立开发者。这里没有标准答案，只有经过实践的笔记、失败与小小的发现。
            </p>
          </div>
          <div className="about-section__terminal" aria-label="个人简介代码示例">
            <div className="terminal__bar">
              <span /><span /><span />
              <b>about.js</b>
            </div>
            <pre><code><i>const</i> me = {'{'}
  role: <em>"builder"</em>,
  learning: <i>true</i>,
  motto: <em>"stay curious"</em>
{'}'};</code></pre>
          </div>
        </section>

        <section className="subscribe-section" id="subscribe">
          <p className="section-label">NO SPAM. JUST NOTES.</p>
          <h2>偶尔发一封信，分享最近学到的事。</h2>
          <form className="subscribe-form flex" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="email">你的邮箱</label>
            <input id="email" type="email" placeholder="you@example.com" required />
            <button className="primary-button focus-ring" type="submit">订阅更新</button>
          </form>
          <p className="form-note">演示页面不会真的提交邮箱。</p>
        </section>
      </main>

      <footer className="flex items-center justify-between">
        <a className="brand focus-ring" href="#top"><span className="brand__mark">N</span> NORTHSTAR</a>
        <p>© 2026 · 用 React 与一点好奇心写成。</p>
        <a className="text-link focus-ring" href="#top">回到顶部 ↑</a>
      </footer>

      <ArticleDialog post={selectedPost} onClose={() => setSelectedPost(null)} />
    </>
  );
}

export default App;
