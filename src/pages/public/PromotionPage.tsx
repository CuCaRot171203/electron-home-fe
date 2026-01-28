import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'antd'
import { ShoppingCartOutlined } from '@ant-design/icons'

/*
 * Trang khuyến mãi và ưu đãi đặc biệt cho điện dân dụng
 */
function PromotionPage() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price)
  }

  // Dữ liệu sản phẩm khuyến mãi (điện dân dụng)
  const limitedTimeProducts = [
    {
      id: 1,
      name: 'Đèn sạc LED 20W đa năng',
      image:
        'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
      rating: 4.8,
      reviews: 128,
      price: 299000,
      originalPrice: 399000,
      badge: 'Giảm 25%',
      stockLeft: 12,
      countdown: '02:14:59',
    },
    {
      id: 2,
      name: 'Ấm siêu tốc inox 1.8L',
      image:
        'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
      rating: 4.9,
      reviews: 245,
      price: 249000,
      originalPrice: 329000,
      badge: 'Deal hôm nay',
      claimed: 75,
    },
    {
      id: 3,
      name: 'Ổ cắm điện 3 lỗ kèm công tắc',
      image:
        'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
      rating: 4.7,
      reviews: 92,
      price: 69000,
      originalPrice: 89000,
      badge: 'HOT',
    },
    {
      id: 4,
      name: 'Vợt muỗi kiêm đèn bắt muỗi',
      image:
        'https://tongkhoxiaomi.com/wp-content/images/2-6.jpg',
      rating: 5.0,
      reviews: 512,
      price: 159000,
      originalPrice: 189000,
      badge: 'Tiết kiệm bộ',
    },
    {
      id: 5,
      name: 'Đèn ngủ cảm biến ánh sáng',
      image:
        'https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg',
      rating: 4.9,
      reviews: 267,
      price: 119000,
      originalPrice: 159000,
      badge: 'Mới',
      claimed: 40,
    },
    {
      id: 6,
      name: 'Quạt cầm tay mini sạc USB',
      image:
        'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhedw3p3b46rec',
      rating: 5,
      reviews: 428,
      price: 129000,
      originalPrice: 189000,
      badge: 'Bán chạy',
      claimed: 55,
    },
    {
      id: 7,
      name: 'Tủ điện âm tường 8-12 module',
      image:
        'https://www.nguphuc.com.vn/Data/images/product/Tu%20dien%20-%20Thang%20mang%20cap/tu-dien-nhua-am-tuong-cua-mo-schneider1.png',
      rating: 5,
      reviews: 189,
      price: 459000,
      originalPrice: 559000,
      badge: 'Popular',
      claimed: 35,
    },
    {
      id: 8,
      name: 'Đèn pin sạc siêu sáng',
      image: 'https://stacom.vn/wp-content/uploads/2022/04/CRT344.jpg',
      rating: 5,
      reviews: 341,
      price: 89000,
      originalPrice: 129000,
      badge: 'New',
      claimed: 60,
    },
  ]

  const categories = [
    { name: 'Đèn sạc LED', icon: 'lightbulb', discount: 'Giảm đến 30%' },
    { name: 'Ổ cắm - phích cắm', icon: 'power', discount: 'Giảm đến 25%' },
    { name: 'Quạt điện', icon: 'mode_fan', discount: 'Giảm đến 35%' },
    { name: 'Ấm siêu tốc', icon: 'kettle', discount: 'Giảm đến 20%' },
  ]

  const limitedScrollRef = useRef<HTMLDivElement | null>(null)

  const scrollLimited = (direction: 'left' | 'right') => {
    const node = limitedScrollRef.current
    if (!node) return
    const scrollAmount = 320
    const delta = direction === 'left' ? -scrollAmount : scrollAmount
    node.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <main className="max-w-[1200px] mx-auto px-4 lg:px-10 py-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-4 text-[#111418]">
          Ưu đãi{' '}
          <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
            &amp; Khuyến mãi điện dân dụng
          </span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Tiết kiệm lớn cho các sản phẩm điện dân dụng: đèn chiếu sáng, ổ cắm,
          quạt, ấm siêu tốc, vợt muỗi... Ưu đãi theo mùa và combo giới hạn thời
          gian với mức giảm giá cực hấp dẫn.
        </p>
      </div>

      {/* Main Promotional Banners */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {/* Summer Sale Banner - Điện dân dụng mùa hè */}
        <div className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-slate-900 aspect-[16/9] md:aspect-auto md:h-[450px]">
          <img
            alt="Summer Sale Điện dân dụng"
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            src="https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center p-8 lg:p-12">
            <span className="inline-block px-4 py-1.5 bg-accent-orange text-white text-xs font-black rounded-full uppercase mb-4 w-fit">
              Siêu sale điện dân dụng
            </span>
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-4">
              Khuyến mãi:
              <br />
              Giảm đến 40% đèn &amp; ổ cắm
            </h2>
            <p className="text-slate-200 text-lg mb-8 max-w-sm">
              Nâng cấp hệ thống chiếu sáng, ổ cắm và thiết bị điện trong nhà với
              mức giá tốt nhất mùa hè này.
            </p>
            <Button
              size="large"
              className="px-8 h-14 bg-white text-black rounded-lg font-bold text-lg hover:bg-primary hover:text-white transition-all w-fit flex items-center gap-2"
            >
              Mua ngay{' '}
            </Button>
          </div>
        </div>

        {/* Combo điện dân dụng gia đình */}
        <div className="relative group overflow-hidden rounded-2xl bg-primary aspect-square md:aspect-auto">
          <img
            alt="Combo điện dân dụng"
            className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            src="https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-primary/90 to-transparent">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-black rounded uppercase mb-2 w-fit border border-white/20">
              Combo Tiết kiệm
            </span>
            <h2 className="text-3xl font-black text-white mb-3">
              Combo điện dân dụng gia đình
            </h2>
            <p className="text-white/90 text-sm mb-6">
              Mua combo ấm siêu tốc, ổ cắm và đèn ngủ để tiết kiệm thêm đến
              300.000đ cho mỗi đơn hàng.
            </p>
            <Button
              size="large"
              className="px-6 h-12 bg-white text-primary rounded-lg font-bold hover:bg-slate-100 transition-colors w-fit"
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </div>

        {/* Ưu đãi đặc biệt cho chiếu sáng & tủ điện */}
        <div className="relative group overflow-hidden rounded-2xl bg-black aspect-square md:aspect-auto lg:h-[300px]">
          <img
            alt="Ưu đãi chiếu sáng"
            className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
            src="https://www.nguphuc.com.vn/Data/images/product/Tu%20dien%20-%20Thang%20mang%20cap/tu-dien-nhua-am-tuong-cua-mo-schneider1.png"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-center text-center">
            <h3 className="text-white text-sm font-bold tracking-widest uppercase mb-2">
              Flash Sale cuối tuần
            </h3>
            <h2 className="text-4xl font-black text-white mb-4">
              Tủ điện &amp; đèn cao cấp
            </h2>
            <div className="text-white font-black text-2xl mb-6">
              Giảm đến 500.000đ
            </div>
            <Button
              size="large"
              className="px-6 h-12 border-2 border-white text-black rounded-lg font-bold hover:bg-white hover:text-black transition-all mx-auto"
            >
              Khám phá ưu đãi
            </Button>
          </div>
        </div>

        {/* Ưu đãi góc làm việc & học tập */}
        <div className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-slate-100 flex items-center lg:h-[300px]">
          <div className="w-1/2 p-8 lg:p-12 z-10">
            <span className="text-primary font-bold text-xs uppercase tracking-tighter mb-2 block">
              Nâng cấp góc học tập &amp; làm việc
            </span>
            <h2 className="text-3xl lg:text-4xl font-black mb-4">
              Đèn bàn &amp; quạt mini
            </h2>
            <p className="text-slate-500 mb-6 max-w-xs">
              Giảm 20% cho tất cả đèn bàn chống cận, quạt cầm tay và đèn ngủ
              trang trí trong tháng này.
            </p>
            <Button
              type="primary"
              size="large"
              className="px-6 h-12 bg-primary text-white rounded-lg font-bold hover:bg-blue-600 transition-colors"
            >
              Xem bộ sưu tập
            </Button>
          </div>
          <div className="w-1/2 h-full absolute right-0 top-0">
            <img
              alt="Đèn bàn và quạt mini"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://cdn.gumic.vn/storage/gumicvn/58458/4od39taq.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-100"></div>
          </div>
        </div>
      </section>

      {/* Limited Time Offers */}
      <section className="py-10 border-t border-slate-200">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent-red rounded-xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-3xl">timer</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-black tracking-tight">
              Ưu đãi có thời hạn
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-white border border-slate-200 px-6 py-3 rounded-xl shadow-sm">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Ưu đãi kết thúc sau:
            </span>
            <div className="flex gap-2">
              <div className="flex flex-col items-center">
                <span className="text-lg font-black text-accent-red">04</span>
                <span className="text-[8px] uppercase text-slate-400">Ngày</span>
              </div>
              <span className="text-lg font-black text-slate-300">:</span>
              <div className="flex flex-col items-center">
                <span className="text-lg font-black text-accent-red">12</span>
                <span className="text-[8px] uppercase text-slate-400">Giờ</span>
              </div>
              <span className="text-lg font-black text-slate-300">:</span>
              <div className="flex flex-col items-center">
                <span className="text-lg font-black text-accent-red">45</span>
                <span className="text-[8px] uppercase text-slate-400">Phút</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Slider */}
        <div className="relative">
          <div className="flex justify-end gap-2 mb-4">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={() => scrollLimited('left')}
              aria-label="Xem sản phẩm trước"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={() => scrollLimited('right')}
              aria-label="Xem sản phẩm tiếp theo"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>

          <div
            ref={limitedScrollRef}
            className="flex gap-6 overflow-x-auto pb-2 scroll-smooth elegant-scroll-x"
            aria-label="Danh sách ưu đãi có thời hạn"
          >
            {limitedTimeProducts.map((product) => (
              <div
                key={product.id}
                className={`group bg-white rounded-xl border overflow-hidden hover:shadow-xl transition-all relative flex-shrink-0 w-[260px] sm:w-[280px] lg:w-[300px] ${product.id === 1 || product.id === 4
                  ? 'border-2 border-accent-red/20 hover:border-accent-red'
                  : 'border border-slate-200'
                  }`}
              >
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-0 right-0 z-20">
                    <div
                      className={`text-white font-black text-sm px-4 py-2 rounded-bl-xl shadow-lg ${product.id === 1 || product.id === 4
                        ? 'bg-accent-red'
                        : product.id === 2
                          ? 'bg-accent-orange'
                          : 'bg-black'
                        }`}
                    >
                      {product.badge}
                    </div>
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-64 bg-slate-100 overflow-hidden">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={product.image}
                  />
                  {/* Stock Alert */}
                  {product.stockLeft && (
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center bg-white/90 backdrop-blur px-3 py-2 rounded-lg">
                      <div className="flex gap-2 items-center">
                        <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span>
                        <span className="text-[10px] font-bold text-accent-red uppercase">
                          Còn {product.stockLeft} sản phẩm
                        </span>
                      </div>
                      <div className="text-[10px] font-bold text-slate-600">
                        {product.countdown}
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-4">
                    <span className="material-symbols-outlined text-yellow-400 text-sm ms-fill">
                      star
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {product.rating} ({product.reviews} đánh giá)
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <span className="text-accent-red font-black text-2xl">
                        {formatPrice(product.price)} VNĐ
                      </span>
                      <span className="text-slate-400 text-sm line-through">
                        {formatPrice(product.originalPrice)} VNĐ
                      </span>
                    </div>
                    {product.claimed && (
                      <div className="flex flex-col items-end">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
                          <div
                            className={`h-full bg-accent-orange ${product.claimed
                              ? product.claimed === 75
                                ? 'w-[75%]'
                                : product.claimed === 55
                                  ? 'w-[55%]'
                                  : product.claimed === 60
                                    ? 'w-[60%]'
                                    : product.claimed === 40
                                      ? 'w-[40%]'
                                      : product.claimed === 35
                                        ? 'w-[35%]'
                                        : 'w-full'
                              : 'w-full'
                              }`}
                          ></div>
                        </div>
                        <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase">
                          Đã bán {product.claimed}%
                        </span>
                      </div>
                    )}
                  </div>
                  <Button
                    type={product.id === 2 || product.id === 4 ? 'primary' : 'default'}
                    className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${product.id === 4
                      ? 'bg-accent-orange text-white hover:bg-orange-600 shadow-lg shadow-accent-orange/20'
                      : product.id === 2
                        ? 'bg-primary text-white hover:bg-blue-600'
                        : 'bg-slate-100 text-slate-800 hover:bg-primary hover:text-white'
                      } transition-all`}
                    icon={
                      product.id === 2 ? (
                        <span className="material-symbols-outlined text-xl">bolt</span>
                      ) : product.id === 4 ? (
                        <span className="material-symbols-outlined text-xl">sell</span>
                      ) : (
                        <ShoppingCartOutlined />
                      )
                    }
                  >
                    {product.id === 2
                      ? 'Nắm bắt ưu đãi'
                      : product.id === 4
                        ? 'Combo &amp; Tiết kiệm'
                        : 'Thêm vào giỏ'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion by Category */}
      <section className="py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Khuyến mãi theo danh mục</h2>
          <Link
            to="/products"
            className="text-primary font-bold text-sm flex items-center gap-1"
          >
            Tất cả danh mục{' '}
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-all group cursor-pointer text-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">
                  {category.icon}
                </span>
              </div>
              <h4 className="font-bold mb-1">{category.name}</h4>
              <p className="text-accent-red text-xs font-black">{category.discount}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default PromotionPage
