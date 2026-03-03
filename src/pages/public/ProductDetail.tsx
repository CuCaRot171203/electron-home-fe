import { useState, useEffect, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from 'antd'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

interface ProductDetailApi {
  id: number
  name: string
  label: string | null
  description: string | null
  imageUrl: string
  price: number
  stockQuantity: number
  categoryId: number
  categoryName: string
  createdAt: string
}

/*
 * Trang chi tiết sản phẩm – GET /api/admin/products/:id
 */
function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [product, setProduct] = useState<ProductDetailApi | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProduct = useCallback(async () => {
    if (!id) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data) {
        setError('Không tải được thông tin sản phẩm.')
        setProduct(null)
        return
      }
      setProduct({
        id: data.id,
        name: data.name ?? '-',
        label: data.label,
        description: data.description,
        imageUrl: data.imageUrl || '',
        price: Number(data.price) || 0,
        stockQuantity: Number(data.stockQuantity) || 0,
        categoryId: data.categoryId,
        categoryName: data.categoryName ?? '',
        createdAt: data.createdAt ?? '',
      })
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  const images = product?.imageUrl ? [product.imageUrl] : []

  const reviews = [
    {
      id: 1,
      author: 'Nguyễn Văn A',
      initials: 'NVA',
      rating: 5,
      date: '12 tháng 3, 2024',
      content:
        'Đèn sáng đều, không chói mắt và rất hợp để học/đọc sách buổi tối. Cần đèn chắc chắn, chỉnh góc linh hoạt.',
      helpful: 24,
    },
    {
      id: 2,
      author: 'Trần Thị B',
      initials: 'TTB',
      rating: 4,
      date: '28 tháng 2, 2024',
      content:
        'Thiết kế gọn đẹp, ánh sáng 3 mức. Điểm trừ nhỏ là dây hơi ngắn nhưng tổng thể rất đáng tiền.',
      helpful: 8,
    },
  ]

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price)
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`material-symbols-outlined text-yellow-400 text-xl ${i < rating ? 'ms-fill' : ''
              }`}
          >
            star
          </span>
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-[1200px] px-4 py-8 lg:px-10">
        <div className="flex min-h-[320px] items-center justify-center text-slate-500">
          Đang tải sản phẩm...
        </div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-[1200px] px-4 py-8 lg:px-10">
        <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-primary">Trang chủ</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <Link to="/products" className="hover:text-primary">Sản phẩm</Link>
        </nav>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800">
          {error || 'Không tìm thấy sản phẩm.'}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 lg:px-10">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-primary">
          Trang chủ
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/products" className="hover:text-primary">
          Điện dân dụng
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-medium text-slate-900">
          {product.categoryName || 'Sản phẩm'}
        </span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-medium text-slate-900 line-clamp-1">
          {product.name}
        </span>
      </nav>

      {/* Product Section */}
      <section className="mb-20 flex flex-col gap-12 lg:flex-row">
        {/* Image Gallery */}
        <div className="w-full space-y-4 lg:w-3/5">
          {/* Main Image */}
          <div className="aspect-square overflow-hidden rounded-2xl border border-slate-100 bg-white">
            <img
              alt={product.name}
              className="h-full w-full object-cover"
              src={images[selectedImage] || product.imageUrl}
            />
          </div>
          {/* Thumbnails */}
          {images.length > 0 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 bg-white transition-colors ${selectedImage === index
                    ? 'border-primary'
                    : 'border-slate-100 hover:border-primary'
                    }`}
                >
                  <img
                    alt={`Hình thu nhỏ ${index + 1}`}
                    className={`h-full w-full object-cover ${selectedImage !== index ? 'opacity-60' : ''
                      }`}
                    src={img}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex w-full flex-col gap-6 lg:w-2/5">
          <div>
            {product.categoryName && (
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
                {product.categoryName}
              </p>
            )}
            <h1 className="text-3xl font-black leading-tight text-[#111418] lg:text-4xl">
              {product.name}
            </h1>
          </div>

          {/* Label */}
          {product.label && (
            <div>
              <span className="rounded bg-primary px-2 py-1 text-xs font-bold text-white">
                {product.label}
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-black text-primary">
              {formatPrice(product.price)} VNĐ
            </span>
          </div>

          {/* Description */}
          {product.description && (
            <div className="space-y-2 border-y border-slate-100 py-6">
              <h4 className="text-sm font-bold text-slate-900">Mô tả:</h4>
              <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          {/* Stock */}
          <div className="text-sm text-slate-500">
            Còn lại: <span className="font-semibold text-slate-700">{product.stockQuantity}</span> sản phẩm
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Số lượng
                </label>
                <div className="flex h-12 items-center overflow-hidden rounded-lg border border-slate-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 transition-colors hover:bg-slate-50"
                  >
                    <span className="material-symbols-outlined text-sm">
                      remove
                    </span>
                  </button>
                  <input
                    className="w-12 border-none bg-transparent text-center font-bold focus:ring-0"
                    type="text"
                    value={quantity}
                    readOnly
                    aria-label="Số lượng"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-4 transition-colors hover:bg-slate-50 disabled:opacity-50"
                    disabled={quantity >= product.stockQuantity}
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="primary"
                size="large"
                className="flex-1 h-14 rounded-xl bg-primary text-lg font-bold shadow-lg shadow-primary/20"
                icon={<span className="material-symbols-outlined">shopping_cart</span>}
              >
                Thêm vào giỏ
              </Button>
              <Button
                className="h-14 w-14 rounded-xl border border-slate-200 text-slate-400 hover:border-red-500 hover:text-red-500"
                icon={<span className="material-symbols-outlined">favorite</span>}
              />
            </div>
          </div>

          {/* Shipping & Warranty */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="material-symbols-outlined text-primary">
                local_shipping
              </span>
              <div className="text-[10px] leading-tight">
                <p className="font-bold uppercase text-slate-900">
                  Giao hàng miễn phí
                </p>
                <p className="text-slate-500">Giao trong 24-48 giờ</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="material-symbols-outlined text-primary">verified</span>
              <div className="text-[10px] leading-tight">
                <p className="font-bold uppercase text-slate-900">
                  Bảo hành 12 tháng
                </p>
                <p className="text-slate-500">Đổi mới 7 ngày (nếu lỗi NSX)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="mb-20 border-t border-slate-100 pt-16">
        <h2 className="mb-8 text-2xl font-bold">
          Thông tin sản phẩm
        </h2>
        <div className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          <div className="divide-y divide-slate-100">
            <div className="flex justify-between py-4">
              <span className="text-sm text-slate-500">Mã sản phẩm</span>
              <span className="text-sm font-medium">#{product.id}</span>
            </div>
            <div className="flex justify-between py-4">
              <span className="text-sm text-slate-500">Danh mục</span>
              <span className="text-sm font-medium">{product.categoryName}</span>
            </div>
            <div className="flex justify-between py-4">
              <span className="text-sm text-slate-500">Tồn kho</span>
              <span className="text-sm font-medium">{product.stockQuantity}</span>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            <div className="flex justify-between py-4">
              <span className="text-sm text-slate-500">Giá</span>
              <span className="text-sm font-medium">{formatPrice(product.price)} VNĐ</span>
            </div>
            {product.label && (
              <div className="flex justify-between py-4">
                <span className="text-sm text-slate-500">Nhãn</span>
                <span className="text-sm font-medium">{product.label}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* User Reviews */}
      <section className="border-t border-slate-100 pt-16">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Đánh giá khách hàng</h2>
          <Button className="h-12 rounded-lg border border-slate-200 font-bold text-sm hover:bg-slate-50">
            Viết đánh giá
          </Button>
        </div>

        <div className="space-y-8">
          {reviews.map((review) => (
            <div key={review.id} className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 font-bold text-slate-500">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{review.author}</h4>
                    <div className="flex items-center gap-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                {review.content}
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <button className="flex items-center gap-1 hover:text-primary">
                  <span className="material-symbols-outlined text-sm">
                    thumb_up
                  </span>
                  Hữu ích ({review.helpful})
                </button>
                <button className="flex items-center gap-1 hover:text-primary">
                  <span className="material-symbols-outlined text-sm">flag</span>
                  Báo cáo
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="text-sm font-bold text-primary hover:underline">
            Xem tất cả 128 đánh giá
          </button>
        </div>
      </section>
    </main>
  )
}

export default ProductDetail
