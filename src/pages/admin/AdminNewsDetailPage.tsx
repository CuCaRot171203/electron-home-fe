import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Tag, Image, Spin, Button } from 'antd'
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

interface NewsDetail {
  id: number
  title: string
  content: string
  imageUrl: string | null
  publishedAt: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

/*
 * Trang xem chi tiết tin tức – GET /api/admin/news/:id
 */
function AdminNewsDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [news, setNews] = useState<NewsDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDetail = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError('')
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/news/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setError('Không tải được chi tiết tin tức.')
        setNews(null)
        return
      }
      setNews({
        id: data.id,
        title: data.title ?? '-',
        content: data.content ?? '',
        imageUrl: data.imageUrl ?? null,
        publishedAt: data.publishedAt ?? '',
        isActive: data.isActive ?? true,
        createdAt: data.createdAt ?? '',
        updatedAt: data.updatedAt ?? '',
      })
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
      setNews(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchDetail()
  }, [fetchDetail])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[320px]">
        <Spin size="large" tip="Đang tải..." />
      </div>
    )
  }

  if (error || !news) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Link
          to="/admin/blog"
          className="text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit text-sm font-medium"
        >
          <ArrowLeftOutlined /> Quay lại danh sách tin tức
        </Link>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800">
          {error || 'Không tìm thấy tin tức.'}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/admin/blog"
          className="text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit text-sm font-medium"
        >
          <ArrowLeftOutlined /> Quay lại danh sách tin tức
        </Link>
        <Link to={`/admin/blog/${id}/edit`}>
          <Button type="primary" icon={<EditOutlined />} className="rounded-lg font-semibold">
            Chỉnh sửa
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {news.imageUrl && (
          <div className="aspect-video w-full bg-slate-100">
            <Image
              src={news.imageUrl}
              alt={news.title}
              className="w-full h-full object-cover"
              preview
            />
          </div>
        )}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{news.title}</h1>
            {news.isActive ? (
              <Tag className="bg-green-50 text-green-700 border-0 rounded-full">Đang hiển thị</Tag>
            ) : (
              <Tag className="bg-slate-100 text-slate-500 border-0 rounded-full">Ẩn</Tag>
            )}
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            <span>Xuất bản: {formatDate(news.publishedAt)}</span>
            <span>Tạo: {formatDate(news.createdAt)}</span>
            <span>Cập nhật: {formatDate(news.updatedAt)}</span>
          </div>
          <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: news.content || '—' }}
          />
        </div>
      </div>
    </div>
  )
}

export default AdminNewsDetailPage
