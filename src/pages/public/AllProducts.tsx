import { useState } from 'react'
import { Checkbox, Radio, Select, Slider } from 'antd'
import { Link } from 'react-router-dom'

/*
 * Trang danh sách sản phẩm với filters sidebar, sort và pagination
 */
function AllProducts() {
  const [priceRange, setPriceRange] = useState([200, 2500])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const categoryOptions = [
    'Đèn sạc LED',
    'Ổ cắm - phích cắm',
    'Quạt',
    'Ấm siêu tốc',
    'Đèn bàn/Đèn học/Đọc sách',
    'Đèn ngủ',
    'Đèn pin sạc',
    'Đèn diệt khuẩn',
    'Đèn sưởi',
    'Vợt muỗi',
    'Tủ điện',
    'Bàn ủi',
  ]

  const brandOptions = [
    'Rạng Đông',
    'COMET',
    'SUNHOUSE',
    'Schneider',
    'Xiaomi',
    'LED Mart',
    'Panasonic',
  ]

  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Đèn sạc LED',
    'Ổ cắm - phích cắm',
  ])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [ratingFilter, setRatingFilter] = useState<number>(4)
  const [isCategoryOpen, setIsCategoryOpen] = useState(true)
  const [isBrandOpen, setIsBrandOpen] = useState(true)

  const products = [
    {
      id: 1,
      brand: 'Rạng Đông',
      name: 'Đèn sạc LED cảm ứng 20W đa năng',
      price: '299.000',
      oldPrice: '399.000',
      rating: 4.5,
      reviews: 48,
      badge: { text: 'Giảm 25%', color: 'bg-accent-red' },
      slug: 'den-sac-led',
      image:
        'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
    },
    {
      id: 2,
      brand: 'SUNHOUSE',
      name: 'Ấm siêu tốc inox 1.8L SHD1355',
      price: '249.000',
      oldPrice: '329.000',
      rating: 5,
      reviews: 112,
      badge: { text: 'Bán chạy', color: 'bg-primary' },
      image:
        'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
    },
    {
      id: 3,
      brand: 'COMET',
      name: 'Ổ cắm điện 4 lỗ + 2 cổng USB (3m)',
      price: '69.000',
      oldPrice: '89.000',
      rating: 4.5,
      reviews: 29,
      badge: { text: 'Giá tốt', color: 'bg-accent-orange' },
      image:
        'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
    },
    {
      id: 4,
      brand: 'Xiaomi',
      name: 'Vợt muỗi kiêm đèn bắt muỗi',
      price: '159.000',
      oldPrice: '189.000',
      rating: 4.8,
      reviews: 512,
      badge: { text: 'Có hạn', color: 'bg-accent-red' },
      image:
        'https://tongkhoxiaomi.com/wp-content/images/2-6.jpg',
    },
    {
      id: 5,
      brand: 'Rạng Đông',
      name: 'Đèn ngủ cảm biến ánh sáng DN02',
      price: '119.000',
      rating: 4.6,
      reviews: 267,
      badge: { text: 'Hot', color: 'bg-purple-500' },
      image:
        'https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg',
    },
    {
      id: 6,
      brand: 'COMET',
      name: 'Đèn pin sạc siêu sáng CRT344',
      price: '89.000',
      oldPrice: '119.000',
      rating: 4.7,
      reviews: 341,
      badge: { text: 'Mới', color: 'bg-primary' },
      image:
        'https://stacom.vn/wp-content/uploads/2022/04/CRT344.jpg',
    },
    {
      id: 7,
      brand: 'SUNHOUSE',
      name: 'Đèn sưởi nhà tắm 2 bóng SHD3802',
      price: '499.000',
      rating: 4.4,
      reviews: 98,
      badge: { text: 'Giá tốt', color: 'bg-accent-red' },
      image:
        'https://densuoinhatamtot.com/wp-content/uploads/2015/09/den-suoi-nha-tam-sunhouse-shd3802-densuoinhatamtot.com_.jpg',
    },
    {
      id: 8,
      brand: 'Schneider',
      name: 'Tủ điện nhựa âm tường cửa mờ',
      price: '459.000',
      rating: 4.6,
      reviews: 189,
      badge: { text: 'Popular', color: 'bg-accent-orange' },
      image:
        'https://www.nguphuc.com.vn/Data/images/product/Tu%20dien%20-%20Thang%20mang%20cap/tu-dien-nhua-am-tuong-cua-mo-schneider1.png',
    },
    {
      id: 9,
      brand: 'LED Mart',
      name: 'Bóng đèn UV diệt khuẩn (mini)',
      price: '329.000',
      rating: 4.3,
      reviews: 234,
      badge: { text: 'Premium', color: 'bg-primary' },
      image:
        'https://ledmart.vn/upload/images/anh/bong-den-tia-cuc-tim-uv-diet-khuan-1.jpg',
    },
    {
      id: 10,
      brand: 'AVA',
      name: 'Bàn ủi hơi nước 1600W',
      price: '399.000',
      rating: 4.2,
      reviews: 156,
      badge: { text: 'Top Rated', color: 'bg-blue-500' },
      image: 'https://cdn.tgdd.vn/Products/Images/1988/252732/AVA%20SW401-0-600x600.jpg',
    },
    {
      id: 11,
      brand: 'Panasonic',
      name: 'Quạt cầm tay mini sạc USB',
      price: '129.000',
      rating: 4.5,
      reviews: 428,
      badge: { text: 'Bán chạy', color: 'bg-green-500' },
      image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhedw3p3b46rec',
    },
    {
      id: 12,
      brand: 'Rạng Đông',
      name: 'Đèn bàn chống cận LED',
      price: '249.000',
      rating: 4.7,
      reviews: 312,
      badge: { text: 'Mới', color: 'bg-primary' },
      image: 'https://cdn.gumic.vn/storage/gumicvn/58458/4od39taq.jpg',
      slug: 'den-ban-led',
    },
  ]

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    return (
      <div className="flex text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="material-symbols-outlined text-sm"
            style={{
              fontVariationSettings: i < fullStars ? "'FILL' 1" : "'FILL' 0",
            }}
          >
            star
          </span>
        ))}
      </div>
    )
  }

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-primary">
          Trang chủ
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/products" className="hover:text-primary">
          Điện dân dụng
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-medium text-[#111418]">
          Đèn • Ổ cắm • Quạt
        </span>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Filters */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold">Bộ lọc</h3>
              <button
                type="button"
                className="text-xs font-semibold text-primary"
                onClick={() => {
                  setPriceRange([200, 2500])
                  setSelectedCategories(['Đèn sạc LED', 'Ổ cắm - phích cắm'])
                  setSelectedBrands([])
                  setRatingFilter(4)
                }}
              >
                Đặt lại
              </button>
            </div>

            {/* Category */}
            <div className="mb-8">
              <button
                type="button"
                className="mb-2 flex w-full items-center justify-between text-left"
                onClick={() => setIsCategoryOpen((prev) => !prev)}
              >
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Danh mục
                </h4>
                <span
                  className={`material-symbols-outlined text-sm text-slate-500 transition-transform ${isCategoryOpen ? 'rotate-180' : ''
                    }`}
                >
                  expand_more
                </span>
              </button>
              {isCategoryOpen && (
                <div className="mt-2 flex max-h-56 flex-col gap-3 overflow-y-auto pr-1">
                  {categoryOptions.map((cat) => (
                    <Checkbox
                      key={cat}
                      checked={selectedCategories.includes(cat)}
                      onChange={() => {
                        setSelectedCategories((prev) =>
                          prev.includes(cat)
                            ? prev.filter((c) => c !== cat)
                            : [...prev, cat],
                        )
                      }}
                    >
                      {cat}
                    </Checkbox>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                Khoảng giá
              </h4>
              <div className="flex flex-col gap-4">
                <Slider
                  range
                  min={0}
                  max={5000}
                  value={priceRange}
                  onChange={setPriceRange}
                  className="accent-primary"
                />
                <div className="flex items-center gap-2">
                  <input
                    className="h-9 w-full rounded border-none bg-[#f0f2f4] text-center text-xs"
                    type="text"
                    value={`${priceRange[0] * 1000} VNĐ`}
                    readOnly
                    aria-label="Giá tối thiểu"
                  />
                  <span className="text-slate-400">-</span>
                  <input
                    className="h-9 w-full rounded border-none bg-[#f0f2f4] text-center text-xs"
                    type="text"
                    value={`${priceRange[1] * 1000} VNĐ`}
                    readOnly
                    aria-label="Giá tối đa"
                  />
                </div>
              </div>
            </div>

            {/* Brand */}
            <div className="mb-8">
              <button
                type="button"
                className="mb-2 flex w-full items-center justify-between text-left"
                onClick={() => setIsBrandOpen((prev) => !prev)}
              >
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Thương hiệu
                </h4>
                <span
                  className={`material-symbols-outlined text-sm text-slate-500 transition-transform ${isBrandOpen ? 'rotate-180' : ''
                    }`}
                >
                  expand_more
                </span>
              </button>
              {isBrandOpen && (
                <div className="mt-2 flex flex-col gap-3">
                  {brandOptions.map((brand) => (
                    <Checkbox
                      key={brand}
                      checked={selectedBrands.includes(brand)}
                      onChange={() => {
                        setSelectedBrands((prev) =>
                          prev.includes(brand)
                            ? prev.filter((b) => b !== brand)
                            : [...prev, brand],
                        )
                      }}
                    >
                      {brand}
                    </Checkbox>
                  ))}
                </div>
              )}
            </div>

            {/* Rating */}
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                Đánh giá
              </h4>
              <div className="flex flex-col gap-3">
                <Radio.Group
                  name="rating"
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                >
                  <Radio value={4}>
                    <div className="ml-2 flex items-center text-yellow-400">
                      {[...Array(4)].map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-base"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                      <span
                        className="material-symbols-outlined text-base"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                      >
                        star
                      </span>
                      <span className="ml-1 text-xs text-slate-500">
                        từ 4 sao trở lên
                      </span>
                    </div>
                  </Radio>
                </Radio.Group>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header with title, count, sort, view toggle */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="mb-1 text-3xl font-black tracking-tight">
                Điện dân dụng chính hãng
              </h1>
              <p className="text-sm text-slate-500">
                Hiển thị 1-12 trong tổng số 48 sản phẩm
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-500">
                  Sắp xếp:
                </span>
                <Select
                  defaultValue="newest"
                  className="h-10 w-40 rounded-lg text-sm"
                  options={[
                    { value: 'newest', label: 'Mới nhất' },
                    { value: 'price-low', label: 'Giá: Thấp đến cao' },
                    { value: 'price-high', label: 'Giá: Cao đến thấp' },
                    { value: 'popular', label: 'Phổ biến nhất' },
                  ]}
                />
              </div>
              <div className="flex overflow-hidden rounded-lg border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${viewMode === 'grid'
                    ? 'bg-slate-100 text-primary'
                    : 'bg-white text-slate-400 hover:text-primary'
                    }`}
                >
                  <span className="material-symbols-outlined">grid_view</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${viewMode === 'list'
                    ? 'bg-slate-100 text-primary'
                    : 'bg-white text-slate-400 hover:text-primary'
                    }`}
                >
                  <span className="material-symbols-outlined">view_list</span>
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    {product.badge && (
                      <div
                        className={`absolute left-3 top-3 z-10 rounded px-2 py-1 text-[10px] font-black uppercase tracking-wide text-white ${product.badge.color}`}
                      >
                        {product.badge.text}
                      </div>
                    )}
                    {product.slug ? (
                      <Link to={`/products/${product.slug}`}>
                        <img
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>
                    ) : (
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={product.image}
                        alt={product.name}
                      />
                    )}
                    <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-800 backdrop-blur transition-colors hover:text-primary">
                      <span className="material-symbols-outlined text-xl">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {product.brand}
                    </p>
                    {product.slug ? (
                      <Link to={`/products/${product.slug}`}>
                        <h3 className="mb-2 line-clamp-1 text-base font-bold hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                    ) : (
                      <h3 className="mb-2 line-clamp-1 text-base font-bold">
                        {product.name}
                      </h3>
                    )}
                    <div className="mb-3 flex items-center gap-1">
                      {renderStars(product.rating)}
                      <span className="text-[10px] text-slate-400">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-lg font-black text-primary">
                          {product.price} VNĐ
                        </span>
                        {product.oldPrice && (
                          <span className="text-xs text-slate-400 line-through">
                            {product.oldPrice} VNĐ
                          </span>
                        )}
                      </div>
                      <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-blue-600">
                        <span className="material-symbols-outlined text-xl">
                          add_shopping_cart
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition-all hover:shadow-xl sm:flex-row"
                >
                  <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:h-40 sm:w-40">
                    {product.badge && (
                      <div
                        className={`absolute left-3 top-3 z-10 rounded px-2 py-1 text-[10px] font-black uppercase tracking-wide text-white ${product.badge.color}`}
                      >
                        {product.badge.text}
                      </div>
                    )}
                    {product.slug ? (
                      <Link to={`/products/${product.slug}`}>
                        <img
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>
                    ) : (
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={product.image}
                        alt={product.name}
                      />
                    )}
                    <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-800 backdrop-blur transition-colors hover:text-primary">
                      <span className="material-symbols-outlined text-xl">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {product.brand}
                      </p>
                      {product.slug ? (
                        <Link to={`/products/${product.slug}`}>
                          <h3 className="mb-2 text-lg font-bold hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                      ) : (
                        <h3 className="mb-2 text-lg font-bold">
                          {product.name}
                        </h3>
                      )}
                      <div className="mb-3 flex items-center gap-1">
                        {renderStars(product.rating)}
                        <span className="text-xs text-slate-400">
                          ({product.reviews} đánh giá)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-xl font-black text-primary">
                          {product.price} VNĐ
                        </span>
                        {product.oldPrice && (
                          <span className="text-sm text-slate-400 line-through">
                            {product.oldPrice} VNĐ
                          </span>
                        )}
                      </div>
                      <button className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-white transition-colors hover:bg-blue-600">
                        <span className="material-symbols-outlined text-xl">
                          add_shopping_cart
                        </span>
                        <span className="text-sm font-semibold">Thêm vào giỏ</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:bg-slate-50">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-bold text-white">
              1
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 transition-colors hover:bg-slate-50">
              2
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 transition-colors hover:bg-slate-50">
              3
            </button>
            <span className="mx-1 text-slate-400">...</span>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 transition-colors hover:bg-slate-50">
              8
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:bg-slate-50">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default AllProducts
