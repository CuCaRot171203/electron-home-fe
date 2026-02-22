import { Link } from 'react-router-dom'
import { getAllBlogPosts } from '../../data/blogPosts'

/*
 * Trang danh sách blog - Hiển thị 10 bài viết về điện dân dụng
 */
function BlogListPage() {
  const posts = getAllBlogPosts()

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  return (
    <main className="max-w-[1200px] mx-auto px-4 lg:px-10 py-8 pb-20">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-primary transition-colors">
          Trang chủ
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-medium text-[#111418]">Blog</span>
      </nav>

      {/* Header */}
      <section className="mb-12">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          Điện dân dụng • Blog
        </div>
        <h1 className="text-3xl lg:text-5xl font-black leading-tight tracking-tight text-[#111418] mb-4">
          Bài viết về{' '}
          <span className="text-primary">điện dân dụng</span>
        </h1>
        <p className="text-slate-600 text-lg max-w-2xl">
          Cập nhật tin tức, xu hướng và mẹo hay về thiết bị điện dân dụng tại Việt Nam.
        </p>
      </section>

      {/* Blog Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="group bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all"
          >
            <figure className="aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </figure>
            <div className="p-5">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                {post.category}
              </span>
              <h2 className="mt-2 text-lg font-bold text-[#111418] line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <span>{formatDate(post.date)}</span>
                <span>•</span>
                <span>{post.readTime} đọc</span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}

export default BlogListPage
