import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import { Button } from '../components/Button';
import { useRouter } from '../context/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { buildArticleSchema } from '../utils/seo';

export function BlogDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-28 text-center space-y-6">
        <SeoHead
          title="Article Not Found | The Graphix Den"
          description="The requested article could not be found on The Graphix Den blog."
          path={`/blog/${slug}`}
          robots="noindex, nofollow"
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Article Not Found
        </h1>
        <p className="text-base text-[#AAB4C3]">
          The requested editorial piece could not be found.
        </p>
        <Button to="/blog">Back to Blog</Button>
      </div>
    );
  }

  const articlePath = `/blog/${article.slug}`;

  return (
    <article className="bg-[#05070B]">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        keywords={article.seoKeywords}
        path={articlePath}
        image={article.coverImage}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path: articlePath },
        ]}
        structuredData={buildArticleSchema({
          title: article.title,
          description: article.seoDescription,
          category: article.category,
          keywords: article.seoKeywords,
          path: articlePath,
        })}
      />
      <header className="py-16 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-6">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-2 text-sm text-[#AAB4C3] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#AAB4C3]">
            <span className="text-[#00A8FF] font-medium">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#AAB4C3] leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </header>

      <div className="max-w-[920px] mx-auto px-4 sm:px-6 pt-12">
        <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#071426]">
          <img
            src={article.coverImage}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-14 lg:py-16 space-y-10">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-base text-[#AAB4C3] leading-[1.75]">
                {p}
              </p>
            ))}
          </section>
        ))}

        <div className="pt-8 border-t border-white/10 text-xs text-[#AAB4C3]">
          <span>Topics: </span>
          <span className="text-white">{article.seoKeywords.join(' · ')}</span>
        </div>

        <div className="bg-[#071426] border border-white/10 rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-white">
              Need Help Executing This for Your Brand?
            </h3>
            <p className="text-sm text-[#AAB4C3]">
              Partner with The Graphix Den for branding, website development, and digital marketing.
            </p>
          </div>
          <Button to="/contact" size="lg">
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
