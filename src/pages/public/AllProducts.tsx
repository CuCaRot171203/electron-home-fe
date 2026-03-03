import { useState, useEffect, useCallback } from 'react'
import { Checkbox, Input, Select, Slider } from 'antd'
import { Link } from 'react-router-dom'
import { API_BASE_URL } from '../../config/env'

interface ProductApi {
  id: number
  name: string
  price: number
  label: string | null
  stockQuantity: number
  imageUrl: string
  description: string | null
  isDeleted: boolean
  categoryId: number
  categoryName: string
}

interface CategoryOption {
  id: number
  name: string
}

interface ProductDisplay {
  id: number
  brand: string
  name: string
  price: string
  oldPrice?: string
  rating?: number
  reviews?: number
  badge: { text: string; color: string } | null
  slug: string
  image: string
}

const LABEL_COLORS: Record<string, string> = {
  'Bán chạy': 'bg-primary',
  'Hot': 'bg-purple-500',
  'Mới': 'bg-primary',
  'Giá tốt': 'bg-accent-orange',
  'Popular': 'bg-accent-orange',
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('vi-VN').format(value)
}

function mapProduct(p: ProductApi): ProductDisplay {
  const badge = p.label
    ? { text: p.label, color: LABEL_COLORS[p.label] ?? 'bg-primary' }
    : null
  return {
    id: p.id,
    brand: p.categoryName ?? '',
    name: p.name ?? '-',
    price: formatPrice(p.price),
    badge,
    slug: String(p.id),
    image: p.imageUrl || '',
  }
}

/*
 * Trang danh sách sản phẩm với filters sidebar, sort và pagination – fetch từ GET /api/Products
 */
function AllProducts() {
  const [products, setProducts] = useState<ProductDisplay[]>([])
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [categoryId, setCategoryId] = useState<number | ''>('')
  const [search, setSearch] = useState('')
  const [searchApplied, setSearchApplied] = useState('')
  const [labelFilter, setLabelFilter] = useState<string>('')
  const [isCategoryOpen, setIsCategoryOpen] = useState(true)

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/Categories`)
      const data = await res.json().catch(() => [])
      if (res.ok && Array.isArray(data)) {
        setCategories(data.filter((c: { isDeleted?: boolean }) => !c.isDeleted).map((c: { id: number; name: string }) => ({ id: c.id, name: c.name })))
      }
    } catch {
      // ignore
    }
  }, [])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError('')
    const params = new URLSearchParams()
    if (categoryId !== '') params.set('categoryId', String(categoryId))
    if (searchApplied.trim()) params.set('search', searchApplied.trim())
    if (priceRange[0] > 0) params.set('minPrice', String(priceRange[0] * 1000))
    if (priceRange[1] < 5000) params.set('maxPrice', String(priceRange[1] * 1000))
    if (labelFilter) params.set('label', labelFilter)
    const query = params.toString()
    const url = `${API_BASE_URL}/Products${query ? `?${query}` : ''}`
    try {
      const res = await fetch(url)
      const data = await res.json().catch(() => [])
      if (!res.ok) {
        setError('Không tải được danh sách sản phẩm.')
        setProducts([])
        return
      }
      const list = Array.isArray(data) ? data : []
      setProducts(list.filter((p: ProductApi) => !p.isDeleted).map(mapProduct))
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [categoryId, searchApplied, priceRange, labelFilter])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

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

      {error && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm">
          {error}
        </div>
      )}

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
                  setPriceRange([0, 5000])
                  setCategoryId('')
                  setSearch('')
                  setSearchApplied('')
                  setLabelFilter('')
                }}
              >
                Đặt lại
              </button>
            </div>

            {/* Search */}
            <div className="mb-6">
              <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-400">
                Tìm kiếm
              </h4>
              <Input
                placeholder="Tên sản phẩm..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onPressEnter={() => setSearchApplied(search)}
                allowClear
                className="rounded-lg"
              />
              <button
                type="button"
                className="mt-2 w-full rounded-lg bg-primary py-2 text-sm font-semibold text-white hover:bg-blue-600"
                onClick={() => setSearchApplied(search)}
              >
                Áp dụng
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
                  <Checkbox
                    checked={categoryId === ''}
                    onChange={() => setCategoryId('')}
                  >
                    Tất cả danh mục
                  </Checkbox>
                  {categories.map((cat) => (
                    <Checkbox
                      key={cat.id}
                      checked={categoryId === cat.id}
                      onChange={() => setCategoryId(categoryId === cat.id ? '' : cat.id)}
                    >
                      {cat.name}
                    </Checkbox>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                Khoảng giá (nghìn VNĐ)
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
                    value={`${formatPrice(priceRange[0] * 1000)} VNĐ`}
                    readOnly
                    aria-label="Giá tối thiểu"
                  />
                  <span className="text-slate-400">-</span>
                  <input
                    className="h-9 w-full rounded border-none bg-[#f0f2f4] text-center text-xs"
                    type="text"
                    value={`${formatPrice(priceRange[1] * 1000)} VNĐ`}
                    readOnly
                    aria-label="Giá tối đa"
                  />
                </div>
              </div>
            </div>

            {/* Label */}
            <div className="mb-8">
              <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-400">
                Nhãn
              </h4>
              <Select
                value={labelFilter || undefined}
                placeholder="Tất cả nhãn"
                allowClear
                onChange={(v) => setLabelFilter(v ?? '')}
                className="w-full rounded-lg"
                options={[
                  { value: 'Bán chạy', label: 'Bán chạy' },
                  { value: 'Hot', label: 'Hot' },
                  { value: 'Mới', label: 'Mới' },
                  { value: 'Giá tốt', label: 'Giá tốt' },
                  { value: 'Popular', label: 'Popular' },
                ]}
              />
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
                {loading ? 'Đang tải...' : `Hiển thị ${products.length} sản phẩm`}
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
          {loading ? (
            <div className="flex min-h-[200px] items-center justify-center text-slate-500">
              Đang tải sản phẩm...
            </div>
          ) : viewMode === 'grid' ? (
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
                    <Link to={`/products/${product.slug}`}>
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>
                    <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-800 backdrop-blur transition-colors hover:text-primary">
                      <span className="material-symbols-outlined text-xl">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4">
                    {product.brand && (
                      <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {product.brand}
                      </p>
                    )}
                    <Link to={`/products/${product.slug}`}>
                      <h3 className="mb-2 line-clamp-1 text-base font-bold hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    {product.rating != null && (
                      <div className="mb-3 flex items-center gap-1">
                        {renderStars(product.rating)}
                        {product.reviews != null && (
                          <span className="text-[10px] text-slate-400">
                            ({product.reviews})
                          </span>
                        )}
                      </div>
                    )}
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
                    <Link to={`/products/${product.slug}`}>
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>
                    <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-800 backdrop-blur transition-colors hover:text-primary">
                      <span className="material-symbols-outlined text-xl">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      {product.brand && (
                        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {product.brand}
                        </p>
                      )}
                      <Link to={`/products/${product.slug}`}>
                        <h3 className="mb-2 text-lg font-bold hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      {product.rating != null && (
                        <div className="mb-3 flex items-center gap-1">
                          {renderStars(product.rating)}
                          {product.reviews != null && (
                            <span className="text-xs text-slate-400">
                              ({product.reviews} đánh giá)
                            </span>
                          )}
                        </div>
                      )}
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
