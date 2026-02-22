import { Link, useParams, useNavigate } from 'react-router-dom'
import { getBlogPostById } from '../../data/blogPosts'

/*
 * Trang chi tiết bài viết blog - Route /blog/:id
 */
function BlogDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const post = id ? getBlogPostById(id) : undefined

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  if (!post) {
    return (
      <main className="max-w-[1200px] mx-auto px-4 lg:px-10 py-20 text-center">
        <p className="text-slate-600 mb-4">Không tìm thấy bài viết.</p>
        <Link
          to="/blog"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-bold text-white"
        >
          Về danh sách blog
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-[1200px] mx-auto px-4 lg:px-10 py-8 pb-20">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-primary transition-colors">
          Trang chủ
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/blog" className="hover:text-primary transition-colors">
          Blog
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-medium text-[#111418] line-clamp-1">{post.title}</span>
      </nav>

      {/* Hero Section */}
      <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-12">
        <figure className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        </figure>
        <div className="p-8 lg:p-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            {post.category}
          </div>
          <h1 className="text-3xl lg:text-5xl font-black leading-tight tracking-tight text-[#111418] mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
            <span>{formatDate(post.date)}</span>
            <span>•</span>
            <span>{post.readTime} đọc</span>
          </div>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Article Content */}
      <article className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 lg:p-12">
        <p className="text-slate-600 text-base leading-relaxed mb-10">
          {post.content.intro}
        </p>

        {post.content.sections.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold text-[#111418] mb-4 mt-10">
              {section.title}
            </h2>
            {section.image && (
              <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
                <img
                  src={section.image}
                  alt={section.imageAlt || section.title}
                  className="w-full aspect-[16/10] object-cover"
                />
                {section.imageCaption && (
                  <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
                    {section.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              {section.content}
            </p>
          </div>
        ))}

        <h3 className="text-xl font-bold text-[#111418] mb-4 mt-10">
          Kết luận
        </h3>
        <p className="text-slate-600 text-base leading-relaxed">
          {post.content.conclusion}
        </p>

        {/* CTA */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:opacity-90"
          >
            Xem sản phẩm điện dân dụng
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 font-bold text-[#111418] transition-colors hover:bg-slate-50"
          >
            Quay lại
          </button>
          <Link
            to="/blog"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 font-bold text-[#111418] transition-colors hover:bg-slate-50"
          >
            Xem tất cả bài viết
          </Link>
        </div>
      </article>
    </main>
  )
}

export default BlogDetailPage
