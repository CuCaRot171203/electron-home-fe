import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Table, Tag, Select, Image, Button, Modal, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

interface NewsApi {
  id: number
  title: string
  content: string
  imageUrl: string | null
  publishedAt: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface NewsRow {
  key: string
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
 * Trang quản lý tin tức cho admin – danh sách bài viết từ API /api/admin/news
 */
function AdminNewsManagementPage() {
  const [isActiveFilter, setIsActiveFilter] = useState<string>('all')
  const [news, setNews] = useState<NewsRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [newsToDelete, setNewsToDelete] = useState<NewsRow | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const fetchNews = useCallback(async () => {
    setLoading(true)
    setError('')
    const token = localStorage.getItem(TOKEN_KEY)
    const params = new URLSearchParams()
    if (isActiveFilter === 'true') params.set('isActive', 'true')
    if (isActiveFilter === 'false') params.set('isActive', 'false')
    const query = params.toString()
    const url = `${API_BASE_URL}/admin/news${query ? `?${query}` : ''}`
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data = await res.json().catch(() => [])
      if (!res.ok) {
        setError('Không tải được danh sách tin tức.')
        setNews([])
        return
      }
      const list = Array.isArray(data) ? data : []
      setNews(
        list.map((item: NewsApi) => ({
          key: String(item.id),
          id: item.id,
          title: item.title ?? '-',
          content: item.content ?? '',
          imageUrl: item.imageUrl ?? null,
          publishedAt: item.publishedAt ?? '',
          isActive: item.isActive ?? true,
          createdAt: item.createdAt ?? '',
          updatedAt: item.updatedAt ?? '',
        }))
      )
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
      setNews([])
    } finally {
      setLoading(false)
    }
  }, [isActiveFilter])

  useEffect(() => {
    fetchNews()
  }, [fetchNews])

  const handleDeleteConfirm = async () => {
    if (!newsToDelete) return
    setDeleteLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/news/${newsToDelete.id}`, {
        method: 'DELETE',
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      if (res.ok) {
        setDeleteModalOpen(false)
        setNewsToDelete(null)
        fetchNews()
      }
    } finally {
      setDeleteLoading(false)
    }
  }

  const columns: ColumnsType<NewsRow> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 72,
      render: (id: number) => <span className="text-sm font-medium text-slate-600">{id}</span>,
    },
    {
      title: 'Ảnh',
      dataIndex: 'imageUrl',
      key: 'image',
      width: 80,
      render: (url: string | null, record) => (
        <div className="size-12 rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center">
          {url ? (
            <Image src={url} alt={record.title} width={48} height={48} className="object-cover" preview />
          ) : (
            <span className="text-slate-400 text-xs">—</span>
          )}
        </div>
      ),
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (title: string) => <span className="text-sm font-semibold text-slate-900">{title}</span>,
    },
    {
      title: 'Nội dung',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
      render: (content: string) => (
        <span className="text-sm text-slate-600 max-w-xs block truncate">{content || '—'}</span>
      ),
    },
    {
      title: 'Ngày xuất bản',
      dataIndex: 'publishedAt',
      key: 'publishedAt',
      width: 140,
      render: (v: string) => <span className="text-sm text-slate-500">{formatDate(v)}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (active: boolean) =>
        active ? (
          <Tag className="bg-green-50 text-green-700 border-0 rounded-full text-xs font-semibold">Đang hiển thị</Tag>
        ) : (
          <Tag className="bg-slate-100 text-slate-500 border-0 rounded-full text-xs font-semibold">Ẩn</Tag>
        ),
    },
    {
      title: 'Cập nhật',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 140,
      render: (v: string) => <span className="text-xs text-slate-400">{formatDate(v)}</span>,
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <Link to={`/admin/blog/${record.id}`}>
            <Button type="link" icon={<EyeOutlined />} size="small" className="px-0 text-primary font-medium">
              Xem chi tiết
            </Button>
          </Link>
          <Link to={`/admin/blog/${record.id}/edit`}>
            <Button type="link" icon={<EditOutlined />} size="small" className="px-0 font-medium">
              Sửa
            </Button>
          </Link>
          <Button
            type="link"
            icon={<DeleteOutlined />}
            size="small"
            danger
            className="px-0 font-medium"
            onClick={() => { setNewsToDelete(record); setDeleteModalOpen(true) }}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Quản lý tin tức</h1>
          <p className="text-slate-500">Xem và lọc danh sách bài viết tin tức.</p>
        </div>
        <Link to="/admin/blog/new">
          <Button type="primary" icon={<PlusOutlined />} size="large" className="rounded-lg font-semibold">
            Tạo tin tức mới
          </Button>
        </Link>
      </div>

      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <Select
            value={isActiveFilter}
            onChange={setIsActiveFilter}
            className="w-40"
            suffixIcon={<span className="material-symbols-outlined">keyboard_arrow_down</span>}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'true', label: 'Đang hiển thị' },
              { value: 'false', label: 'Ẩn' },
            ]}
          />
        </div>
        <Table
          columns={columns}
          dataSource={news}
          loading={loading}
          pagination={{
            pageSize: 10,
            showTotal: (total, range) => (
              <span className="text-sm text-slate-500">
                Hiển thị {range[0]} đến {range[1]} của {total} tin tức
              </span>
            ),
            className: 'px-4 py-4 border-t border-slate-200',
          }}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-bold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-thead>tr>th]:px-6 [&_.ant-table-thead>tr>th]:py-4 [&_.ant-table-tbody>tr>td]:px-6 [&_.ant-table-tbody>tr>td]:py-4 [&_.ant-table-tbody>tr:hover]:bg-slate-50/50 [&_.ant-table-tbody>tr]:transition-colors"
        />
      </div>

      <Modal
        title="Xác nhận xóa"
        open={deleteModalOpen}
        onCancel={() => { setDeleteModalOpen(false); setNewsToDelete(null) }}
        onOk={handleDeleteConfirm}
        confirmLoading={deleteLoading}
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <p>Bạn có chắc muốn xóa tin tức &quot;{newsToDelete?.title}&quot;? Hành động không thể hoàn tác.</p>
      </Modal>
    </div>
  )
}

export default AdminNewsManagementPage
