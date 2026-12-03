import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, BlogCategory } from '../data/blogData';
import { useRouter } from '../context/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { buildAbsoluteUrl } from '../utils/seo';

export function BlogPage() {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat = activeCategory === 'All' || article.category === activeCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.seoKeywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Design, Branding & SEO Insights Blog | The Graphix Den"
        description="Explore insights on graphic design trends, branding strategies, website development, digital marketing, and creative technology."
        keywords={[
          'Graphic Design Trends',
          'Branding Strategies',
          'Website Development',
          'Digital Marketing',
          'Creative Digital Agency Blog',
        ]}
        path="/blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
        structuredData={{
          '@type': 'Blog',
          name: 'The Graphix Den Studio Journal',
          url: buildAbsoluteUrl('/blog'),
          blogPost: BLOG_ARTICLES.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            url: buildAbsoluteUrl(`/blog/${a.slug}`),
            articleSection: a.category,
          })),
        }}
      />
      {/* Header & Search */}
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Studio Journal &amp; Insights
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl leading-[1.08]">
            Ideas on Branding, Design, Web &amp; Digital Growth.
          </h1>
          <p className="text-base text-[#AAB4C3] max-w-2xl leading-relaxed">
            Practical perspectives from The Graphix Den covering graphic design trends, brand strategy, web development, SEO, and creative technology.
          </p>

          {/* Search Input */}
          <div className="max-w-md pt-2">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#AAB4C3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, trends, or keywords..."
                className="w-full rounded-lg bg-[#071426] border border-white/15 pl-11 pr-4 py-3 text-sm text-white placeholder-[#AAB4C3]/60 focus:outline-none focus:border-[#00A8FF] transition-colors"
              />
            </div>
          </div>

          {/* 7 Category Filters */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#087BFF] border-[#00A8FF] text-white'
                      : 'bg-[#071426] border-white/10 text-[#AAB4C3] hover:text-white hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Article List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="bg-[#071426]/60 border border-white/10 rounded-2xl p-10 text-center space-y-3">
              <p className="font-display text-xl font-semibold text-white">
                No matching articles found
              </p>
              <p className="text-sm text-[#AAB4C3]">
                Try clearing your search filter or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="text-sm font-medium text-[#00A8FF] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#071426]/75 border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#00A8FF]/50 hover:-translate-y-1"
                >
                  <div>
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/blog/${article.slug}`);
                      }}
                      className="block relative aspect-[16/10] w-full overflow-hidden bg-[#05070B] border-b border-white/10"
                    >
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#05070B]/70 via-transparent to-transparent pointer-events-none"
                      />
                    </a>

                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 text-xs text-[#AAB4C3] mb-3">
                        <span className="text-[#00A8FF] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-white tracking-tight mb-3 group-hover:text-[#00A8FF] transition-colors">
                        <a
                          href={`/blog/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/blog/${article.slug}`);
                          }}
                        >
                          {article.title}
                        </a>
                      </h2>
                      <p className="text-sm text-[#AAB4C3] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6">
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/blog/${article.slug}`);
                      }}
                      className="inline-flex items-center justify-between w-full text-sm font-medium text-white hover:text-[#00A8FF] transition-colors pt-4 border-t border-white/10"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
