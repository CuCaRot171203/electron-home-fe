import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Form, Input, Switch, DatePicker, Upload } from 'antd'
import { ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons'
import type { UploadFile } from 'antd'
import dayjs from 'dayjs'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'
const { TextArea } = Input

/*
 * Trang sửa tin tức – GET /api/admin/news/:id (load form), PUT /api/admin/news/:id (submit)
 * Body PUT: title, content, publishedAt, isActive, imageFile (optional)
 */
function AdminNewsEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [error, setError] = useState('')
  const [form] = Form.useForm()
  const [imageFileList, setImageFileList] = useState<UploadFile[]>([])

  const fetchNews = useCallback(async () => {
    if (!id) return
    setFetchLoading(true)
    setError('')
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/news/${id}`, {
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data) {
        setError('Không tải được tin tức.')
        return
      }
      form.setFieldsValue({
        title: data.title ?? '',
        content: data.content ?? '',
        publishedAt: data.publishedAt ? dayjs(data.publishedAt) : dayjs(),
        isActive: data.isActive !== false,
      })
      if (data.imageUrl) {
        setImageFileList([
          {
            uid: '-1',
            name: 'image.png',
            status: 'done',
            url: data.imageUrl,
          } as UploadFile,
        ])
      }
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setFetchLoading(false)
    }
  }, [id, form])

  useEffect(() => {
    fetchNews()
  }, [fetchNews])

  const handleSubmit = async () => {
    if (!id) return
    try {
      await form.validateFields()
    } catch {
      return
    }
    setError('')
    setLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    const values = form.getFieldsValue()
    const formData = new FormData()
    formData.append('title', values.title?.trim() ?? '')
    formData.append('content', values.content ?? '')
    formData.append('publishedAt', values.publishedAt ? dayjs(values.publishedAt).toISOString() : '')
    formData.append('isActive', String(values.isActive !== false))
    const file = imageFileList[0]?.originFileObj
    if (file) formData.append('imageFile', file)

    try {
      const res = await fetch(`${API_BASE_URL}/admin/news/${id}`, {
        method: 'PUT',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      })
      const data = await res.json().catch(() => null)
      if (res.ok) {
        navigate(`/admin/blog/${id}`)
        return
      }
      setError((data?.message ?? data?.title) || 'Cập nhật thất bại. Vui lòng thử lại.')
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  if (fetchLoading) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[320px] text-slate-500">
        Đang tải...
      </div>
    )
  }

  if (error && !form.getFieldValue('title')) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <Link
          to="/admin/blog"
          className="text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit text-sm font-medium"
        >
          <ArrowLeftOutlined /> Quay lại danh sách tin tức
        </Link>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800">{error}</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        to={`/admin/blog/${id}`}
        className="text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit text-sm font-medium"
      >
        <ArrowLeftOutlined /> Quay lại chi tiết tin tức
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 p-6">
          <h1 className="text-xl font-bold text-slate-900">Chỉnh sửa tin tức</h1>
          <p className="text-sm text-slate-500 mt-1">Cập nhật thông tin và nội dung bài viết.</p>
        </div>
        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="title"
              label="Tiêu đề"
              rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
            >
              <Input placeholder="Tiêu đề bài viết" size="large" className="rounded-lg" />
            </Form.Item>

            <Form.Item
              name="content"
              label="Nội dung (trình soạn thảo)"
              rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
            >
              <TextArea
                placeholder="Viết nội dung bài viết tại đây."
                rows={16}
                className="rounded-lg font-sans resize-y min-h-[320px]"
              />
            </Form.Item>

            <Form.Item name="publishedAt" label="Ngày xuất bản">
              <DatePicker
                showTime
                format="DD/MM/YYYY HH:mm"
                className="w-full rounded-lg"
                needConfirm={false}
              />
            </Form.Item>

            <Form.Item name="isActive" label="Đang hiển thị" valuePropName="checked">
              <Switch />
            </Form.Item>

            <Form.Item label="Ảnh đính kèm">
              <Upload
                listType="picture-card"
                maxCount={1}
                fileList={imageFileList}
                onChange={({ fileList }) => setImageFileList(fileList)}
                beforeUpload={() => false}
                accept="image/*"
              >
                {imageFileList.length >= 1 ? null : (
                  <div>
                    <PlusOutlined />
                    <div className="mt-1 text-xs">Chọn ảnh (để trống giữ ảnh hiện tại)</div>
                  </div>
                )}
              </Upload>
            </Form.Item>

            <Form.Item className="mb-0 pt-4">
              <div className="flex gap-3">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  size="large"
                  className="rounded-lg font-semibold"
                >
                  Lưu thay đổi
                </Button>
                <Button size="large" className="rounded-lg" onClick={() => navigate(`/admin/blog/${id}`)}>
                  Hủy
                </Button>
              </div>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default AdminNewsEditPage
