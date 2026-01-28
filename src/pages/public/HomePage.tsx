/*
 * Trang chủ hiển thị hero, danh mục, ưu đãi và các dịch vụ chính (tiếng Việt)
 */
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

function HomePage() {
  const heroSlides = [
    'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
    'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
    'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
    'https://tongkhoxiaomi.com/wp-content/images/2-6.jpg',
    'https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg',
  ]

  return (
    <main className="max-w-[1200px] mx-auto pb-20">
      {/* Hero Section */}
      <section className="px-4 py-8">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex w-full flex-col gap-6 p-8 lg:w-1/2 lg:p-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                Điện dân dụng • Hàng mới 2026
              </div>
              <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight text-[#111418]">
                Giải pháp <br />
                <span className="text-primary">Điện dân dụng thông minh</span>
              </h1>
              <p className="text-slate-600 text-lg leading-relaxed">
                Đa dạng sản phẩm điện dân dụng: đèn chiếu sáng, ổ cắm – phích cắm,
                quạt, ấm siêu tốc, bàn ủi… Ưu đãi hấp dẫn mỗi tuần.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button className="inline-flex h-14 items-center justify-center rounded-lg bg-blue-600 px-8 text-lg font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-blue-700 hover:text-white">
                  Mua ngay
                </button>
                <button className="inline-flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white px-8 text-lg font-bold text-[#111418] transition-colors hover:bg-slate-50">
                  Xem ưu đãi
                </button>
              </div>
            </div>
            <div className="w-full lg:w-1/2 h-[400px] lg:h-[500px] overflow-hidden bg-slate-50">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                loop
                slidesPerView={1}
                spaceBetween={0}
                allowTouchMove
                speed={6000}
                autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                }}
                navigation
                pagination={{ clickable: true }}
                className="h-full hero-swiper"
              >
                {heroSlides.map((src) => (
                  <SwiperSlide key={src} className="h-full">
                    <div className="h-full w-full flex items-center justify-center">
                      <img
                        src={src}
                        alt="Banner điện dân dụng"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-10">
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-2xl font-bold">Danh mục điện dân dụng</h2>
          <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:text-blue-600 transition-colors">
            Xem tất cả
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            // Dùng icon đèn mặt trời để đại diện cho nhóm đèn bàn/đèn học/đọc sách
            { icon: 'light_mode', label: 'Đèn bàn/Đèn học/Đọc sách' },
            { icon: 'bug_report', label: 'Vợt muỗi/Đèn bắt muỗi' },
            { icon: 'flashlight_on', label: 'Đèn pin sạc' },
            { icon: 'lightbulb', label: 'Đèn sạc LED' },
            { icon: 'power', label: 'Ổ cắm - phích cắm' },
            { icon: 'bedtime', label: 'Đèn ngủ' },
            { icon: 'sanitizer', label: 'Đèn diệt khuẩn' },
            { icon: 'heat', label: 'Đèn sưởi' },
            { icon: 'kettle', label: 'Ấm siêu tốc' },
            { icon: 'mode_fan', label: 'Quạt cầm tay' },
            { icon: 'iron', label: 'Bàn ủi' },
            { icon: 'electric_bolt', label: 'Bút thử điện' },
            // Dùng icon quạt mặc định của Material Symbols
            { icon: 'mode_fan', label: 'Quạt' },
            { icon: 'developer_board', label: 'Tủ điện' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl border border-slate-100 hover:border-primary transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-blue-600 transition-colors">
                <span className="material-symbols-outlined text-3xl">
                  {item.icon}
                </span>
              </div>
              <span className="font-bold text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Hot Deals */}
      <section className="px-4 py-10">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold">Ưu đãi nổi bật</h2>
            <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-black rounded uppercase">
              Sắp kết thúc
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Product 1 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                -25%
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png"
                alt="Đèn sạc LED"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Rạng Đông
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn sạc LED 20W đa năng
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span
                  className="material-symbols-outlined text-slate-300 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="text-xs text-slate-400 ml-1">(128)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    299.000 VNĐ
                  </span>
                  <span className="text-slate-400 text-sm line-through">
                    399.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                Bán chạy
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png"
                alt="Ấm siêu tốc"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                SUNHOUSE
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Ấm siêu tốc inox 1.8L
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(245)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    249.000 VNĐ
                  </span>
                  <span className="text-slate-400 text-sm line-through">
                    329.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg"
                alt="Ổ cắm - phích cắm"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                COMET
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Ổ cắm điện 3 lỗ kèm công tắc
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span
                  className="material-symbols-outlined text-slate-300 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="text-xs text-slate-400 ml-1">(92)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    69.000 VNĐ
                  </span>
                  <span className="text-slate-400 text-sm line-through">
                    89.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                -15%
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://tongkhoxiaomi.com/wp-content/images/2-6.jpg"
                alt="Vợt muỗi"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Xiaomi
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Vợt muỗi kiêm đèn bắt muỗi
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(512)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    159.000 VNĐ
                  </span>
                  <span className="text-slate-400 text-sm line-through">
                    189.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="px-4">
        <div className="border-t border-slate-200"></div>
      </div>

      {/* Featured Products */}
      <section className="px-4 py-10">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold">Sản phẩm điện dân dụng nổi bật</h2>
            <span className="px-2 py-0.5 bg-primary text-white text-[10px] font-black rounded uppercase">
              Bán chạy
            </span>
          </div>
          <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:text-blue-600 transition-colors">
            Xem tất cả
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Product 1 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                Mới
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://cdn.gumic.vn/storage/gumicvn/58458/4od39taq.jpg"
                alt="Smart Refrigerator"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Samsung
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn bàn chống cận LED
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(312)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    249.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                Bán chạy
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhedw3p3b46rec"
                alt="Premium Air Conditioner"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Panasonic
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Quạt cầm tay mini sạc USB
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(428)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    129.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                Đánh giá c
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://cdn.tgdd.vn/Products/Images/1988/252732/AVA%20SW401-0-600x600.jpg"
                alt="Smart Microwave"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                COMET
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Bàn ủi hơi nước 1600W
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span
                  className="material-symbols-outlined text-slate-300 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="text-xs text-slate-400 ml-1">(156)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    399.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded">
                Hot
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg"
                alt="Robot Vacuum"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Điện Quang
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn ngủ cảm biến ánh sáng
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(267)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    119.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {/* Product 1 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                Popular
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://www.nguphuc.com.vn/Data/images/product/Tu%20dien%20-%20Thang%20mang%20cap/tu-dien-nhua-am-tuong-cua-mo-schneider1.png"
                alt="Smart Washer"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Schneider
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Tủ điện âm tường 8-12 module
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(189)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    459.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                Premium
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://ledmart.vn/upload/images/anh/bong-den-tia-cuc-tim-uv-diet-khuan-1.jpg"
                alt="Dishwasher"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Rạng Đông
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn diệt khuẩn UV (mini)
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(234)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    329.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                Giá tốt
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://densuoinhatamtot.com/wp-content/uploads/2015/09/den-suoi-nha-tam-sunhouse-shd3802-densuoinhatamtot.com_.jpg"
                alt="Induction Cooktop"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                SUNHOUSE
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn sưởi nhà tắm 2 bóng
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span
                  className="material-symbols-outlined text-slate-300 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="text-xs text-slate-400 ml-1">(98)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    499.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                New
              </div>
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://stacom.vn/wp-content/uploads/2022/04/CRT344.jpg"
                alt="Air Purifier"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-800 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                COMET
              </p>
              <h3 className="font-bold text-lg mb-2 line-clamp-1">
                Đèn pin sạc siêu sáng
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(341)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-primary font-black text-xl">
                    89.000 VNĐ
                  </span>
                </div>
                <button className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="material-symbols-outlined">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="px-4 pt-4 pb-[-10] grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">
              local_shipping
            </span>
          </div>
          <h3 className="text-xl font-bold">Giao hàng nhanh & miễn phí</h3>
          <p className="text-slate-600 max-w-xs">
            Miễn phí giao hàng cho mọi đơn từ 500.000 VNĐ trở lên trong vòng 24 giờ.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">
              verified_user
            </span>
          </div>
          <h3 className="text-xl font-bold">Thanh toán an toàn</h3>
          <p className="text-slate-600 max-w-xs">
            Dữ liệu được mã hóa, giao dịch bảo mật 100%.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">
              support_agent
            </span>
          </div>
          <h3 className="text-xl font-bold">Hỗ trợ chuyên gia</h3>
          <p className="text-slate-600 max-w-xs">
            Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ bạn 24/7.
          </p>
        </div>
      </section>
    </main>
  )
}

export default HomePage
