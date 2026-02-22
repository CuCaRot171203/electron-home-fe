import { Link } from 'react-router-dom'

/*
 * Trang blog - Bài viết về điện dân dụng ở Việt Nam
 */
function BlogPage() {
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

      {/* Hero Section */}
      <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-12">
        <figure className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src="https://images.unsplash.com/photo-1473341304170-971eccb5ac1e?w=1200&q=80"
            alt="Lưới điện và cơ sở hạ tầng điện"
            className="h-full w-full object-cover"
          />
        </figure>
        <div className="p-8 lg:p-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            Điện dân dụng • Việt Nam
          </div>
          <h1 className="text-3xl lg:text-5xl font-black leading-tight tracking-tight text-[#111418] mb-4">
            Điện Dân Dụng ở{' '}
            <span className="text-primary">Việt Nam</span>
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
            Khám phá tình hình phát triển, thách thức và cơ hội trong ngành điện dân dụng tại Việt Nam hiện nay.
          </p>
        </div>
      </section>

      {/* Article Content */}
      <article className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 lg:p-12">
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          Điện dân dụng là một phần thiết yếu trong cuộc sống hàng ngày của người dân Việt Nam. Nó không chỉ phục vụ
          cho việc chiếu sáng mà còn hỗ trợ các hoạt động gia đình như nấu ăn, giải trí và công việc. Mặc dù đã có
          nhiều tiến bộ trong việc cung cấp điện, thách thức vẫn còn tồn tại ở nhiều vùng miền.
        </p>
        <figure className="my-10 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
            alt="Thiết bị điện dân dụng trong gia đình"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Thiết bị điện dân dụng phục vụ đời sống hàng ngày
          </figcaption>
        </figure>

        <h2 className="text-2xl font-bold text-[#111418] mb-4 mt-10">
          Tình hình cung cấp điện hiện tại
        </h2>
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1559302504-64aae0ca2e3c?w=800&q=80"
            alt="Hệ thống cung cấp điện"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Mở rộng phạm vi tiếp cận điện tới mọi vùng miền
          </figcaption>
        </figure>
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          Việt Nam đã đạt được những bước tiến đáng kể trong việc mở rộng phạm vi tiếp cận điện, với khoảng 99% dân số
          được sử dụng điện. Tuy nhiên, vẫn còn sự chênh lệch giữa khu vực thành thị và nông thôn. Các vùng nông thôn,
          miền núi thường gặp khó khăn về nguồn cung không ổn định và công tác bảo trì.
        </p>

        <h2 className="text-2xl font-bold text-[#111418] mb-4 mt-10">
          Các vấn đề đang gặp phải
        </h2>
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
            alt="Quá tải và nhu cầu điện tăng cao"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Nhu cầu điện tăng cao đặt áp lực lên hệ thống lưới điện
          </figcaption>
        </figure>
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          Hệ thống điện ở Việt Nam đang gặp nhiều thách thức: quá tải, lưới điện chưa đồng bộ và rủi ro an ninh năng
          lượng. Tiêu thụ điện tăng cao trong những năm gần đây thường xuyên dẫn đến cắt điện, đặc biệt vào mùa hè khi
          nhu cầu sử dụng điều hòa, quạt tăng đột biến.
        </p>

        <h2 className="text-2xl font-bold text-[#111418] mb-4 mt-10">
          Giải pháp cải thiện
        </h2>
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80"
            alt="Điện mặt trời - năng lượng tái tạo"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Điện mặt trời và năng lượng tái tạo là hướng đi bền vững
          </figcaption>
        </figure>
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          Để giải quyết các vấn đề này, Chính phủ và các tổ chức liên quan cần thực hiện giải pháp đồng bộ: đầu tư lưới
          điện thông minh, khuyến khích năng lượng tái tạo như điện mặt trời và điện gió, cải thiện cơ sở hạ tầng và
          nâng cao ý thức tiết kiệm điện trong cộng đồng.
        </p>

        <h2 className="text-2xl font-bold text-[#111418] mb-4 mt-10">
          Định hướng tương lai
        </h2>
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&q=80"
            alt="Phát triển điện lực bền vững"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Tương lai điện lực xanh và bền vững
          </figcaption>
        </figure>
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          Phát triển bền vững là ưu tiên hàng đầu trong lĩnh vực điện dân dụng. Việc nâng cao hiệu quả sử dụng năng
          lượng, bảo vệ môi trường và ứng dụng công nghệ thông minh sẽ là yếu tố then chốt trong chiến lược phát triển
          điện lực Việt Nam giai đoạn tới.
        </p>

        <h3 className="text-xl font-bold text-[#111418] mb-4 mt-10">
          Kết luận
        </h3>
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80"
            alt="Hạ tầng điện và phát triển đô thị"
            className="w-full aspect-[16/10] object-cover"
          />
          <figcaption className="bg-slate-50 px-4 py-3 text-sm text-slate-500 text-center">
            Hệ thống điện an toàn, bền vững cho mọi người dân
          </figcaption>
        </figure>
        <p className="text-slate-600 text-base leading-relaxed">
          Điện dân dụng không chỉ là nguồn năng lượng quan trọng mà còn là nền tảng cho phát triển kinh tế – xã hội tại
          Việt Nam. Với sự đầu tư đúng hướng và ý thức sử dụng tiết kiệm, chúng ta có thể xây dựng một hệ thống điện
          an toàn, bền vững và hiệu quả cho mọi người dân.
        </p>

        {/* CTA */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:opacity-90"
          >
            Xem sản phẩm điện dân dụng
          </Link>
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 font-bold text-[#111418] transition-colors hover:bg-slate-50"
          >
            Về trang chủ
          </Link>
        </div>
      </article>
    </main>
  )
}

export default BlogPage
