import { useState, useEffect, useCallback } from 'react'
import { Button, Select, Table, Tag, Space, Image, Input, InputNumber, Modal, Form, Switch } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  DownloadOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  UploadOutlined,
} from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'
import defaultProductImage from '../../assets/images/PRODUCT.jpg'

const TOKEN_KEY = 'auth_token'
const LOW_STOCK_THRESHOLD = 15

export interface AdminProductApi {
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

interface ProductRow {
  key: string
  id: number
  product: { name: string; description: string; image: string }
  sku: string
  category: string
  price: number
  stock: number
  status: 'inStock' | 'lowStock' | 'outOfStock'
}

function getStatus(stock: number): 'inStock' | 'lowStock' | 'outOfStock' {
  if (stock === 0) return 'outOfStock'
  if (stock < LOW_STOCK_THRESHOLD) return 'lowStock'
  return 'inStock'
}

function mapApiToRow(item: AdminProductApi): ProductRow {
  return {
    key: String(item.id),
    id: item.id,
    product: {
      name: item.name,
      description: item.description ?? '',
      image: item.imageUrl || '',
    },
    sku: `#${item.id}`,
    category: item.categoryName,
    price: item.price,
    stock: item.stockQuantity,
    status: getStatus(item.stockQuantity),
  }
}

/*
 * Trang quản lý sản phẩm cho admin với bảng danh sách, filters và summary cards
 */
function AdminProductManagementPage() {
  const [products, setProducts] = useState<ProductRow[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [searchApplied, setSearchApplied] = useState('')
  const [label, setLabel] = useState<string>('all')
  const [minPrice, setMinPrice] = useState<number | null>(null)
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [addForm] = Form.useForm()
  const [addSubmitLoading, setAddSubmitLoading] = useState(false)
  const [addError, setAddError] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [editProductId, setEditProductId] = useState<number | null>(null)
  const [editProductData, setEditProductData] = useState<AdminProductApi | null>(null)
  const [editFetchLoading, setEditFetchLoading] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<ProductRow | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    const params = new URLSearchParams()
    if (selectedCategory !== 'all') params.set('categoryId', selectedCategory)
    if (searchApplied.trim()) params.set('search', searchApplied.trim())
    if (label !== 'all') params.set('label', label)
    if (minPrice != null && minPrice > 0) params.set('minPrice', String(minPrice))
    if (maxPrice != null && maxPrice > 0) params.set('maxPrice', String(maxPrice))
    const url = `${API_BASE_URL}/admin/products${params.toString() ? `?${params.toString()}` : ''}`
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data: AdminProductApi[] = await res.json().catch(() => [])
      if (!res.ok) {
        setProducts([])
        return
      }
      const rows = Array.isArray(data) ? data.map(mapApiToRow) : []
      setProducts(rows)
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [selectedCategory, searchApplied, label, minPrice, maxPrice])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    if (editProductData) {
      addForm.setFieldsValue({
        categoryId: editProductData.categoryId,
        name: editProductData.name,
        price: editProductData.price,
        label: editProductData.label ?? undefined,
        description: editProductData.description ?? '',
        stockQuantity: editProductData.stockQuantity ?? 0,
        isDeleted: editProductData.isDeleted ?? false,
      })
    }
  }, [editProductData, addForm])

  const getDefaultImageFile = useCallback(async (): Promise<File> => {
    const res = await fetch(defaultProductImage)
    const blob = await res.blob()
    return new File([blob], 'PRODUCT.jpg', { type: blob.type || 'image/jpeg' })
  }, [])

  const handleSubmitProduct = async () => {
    try {
      await addForm.validateFields()
    } catch {
      return
    }
    setAddError('')
    setAddSubmitLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    const values = addForm.getFieldsValue()
    const isEdit = editProductId != null
    try {
      const formData = new FormData()
      formData.append('CategoryId', String(values.categoryId))
      formData.append('Name', values.name)
      if (values.price != null && values.price !== '') formData.append('Price', String(values.price))
      if (values.label != null && values.label !== '') formData.append('Label', values.label)
      if (values.description != null && values.description !== '')
        formData.append('Description', values.description)
      if (values.stockQuantity != null && values.stockQuantity !== '')
        formData.append('StockQuantity', String(Math.floor(Number(values.stockQuantity))))
      formData.append('IsDeleted', values.isDeleted === true ? 'true' : 'false')
      if (imageFile) {
        formData.append('ImageFile', imageFile, imageFile.name)
      } else if (!isEdit) {
        const defaultFile = await getDefaultImageFile()
        formData.append('ImageFile', defaultFile, defaultFile.name)
      }
      const url = isEdit
        ? `${API_BASE_URL}/admin/products/${editProductId}`
        : `${API_BASE_URL}/admin/products`
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        setAddError(err.message || (isEdit ? 'Cập nhật thất bại.' : 'Thêm sản phẩm thất bại.'))
        return
      }
      closeProductModal()
      fetchProducts()
    } catch {
      setAddError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setAddSubmitLoading(false)
    }
  }

  const openAddModal = () => {
    setAddError('')
    setImageFile(null)
    setEditProductId(null)
    setEditProductData(null)
    addForm.resetFields()
    setAddModalOpen(true)
  }

  const openEditModal = useCallback(async (record: ProductRow) => {
    setAddError('')
    setImageFile(null)
    setEditProductId(record.id)
    setEditProductData(null)
    setAddModalOpen(true)
    setEditFetchLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/products/${record.id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data: AdminProductApi = await res.json().catch(() => null)
      if (!res.ok || !data) {
        setAddError('Không tải được thông tin sản phẩm.')
        return
      }
      setEditProductData(data)
    } catch {
      setAddError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setEditFetchLoading(false)
    }
  }, [])

  const closeProductModal = () => {
    setAddModalOpen(false)
    setEditProductId(null)
    setEditProductData(null)
    addForm.resetFields()
    setImageFile(null)
    setAddError('')
  }

  const openDeleteModal = (record: ProductRow) => {
    setProductToDelete(record)
    setDeleteModalOpen(true)
  }

  const handleDeleteProduct = async () => {
    if (!productToDelete) return
    setDeleteLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/products/${productToDelete.id}`, {
        method: 'DELETE',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        console.error(err.message || 'Xóa thất bại')
      }
      setDeleteModalOpen(false)
      setProductToDelete(null)
      fetchProducts()
    } catch {
      console.error('Lỗi kết nối')
    } finally {
      setDeleteLoading(false)
    }
  }

  const exportToExcel = () => {
    const data = filteredByStatus
    const statusLabels: Record<string, string> = {
      inStock: 'Còn hàng',
      lowStock: 'Sắp hết hàng',
      outOfStock: 'Hết hàng',
    }
    const headers = ['ID', 'Tên sản phẩm', 'Mô tả', 'SKU', 'Danh mục', 'Giá (VNĐ)', 'Tồn kho', 'Trạng thái']
    const rows = data.map((row) => [
      row.id,
      row.product.name,
      row.product.description,
      row.sku,
      row.category,
      row.price,
      row.stock,
      statusLabels[row.status] ?? row.status,
    ])
    const csvContent = [
      headers.join(','),
      ...rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')),
    ].join('\r\n')
    const BOM = '\uFEFF'
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    const today = new Date().toISOString().slice(0, 10)
    link.download = `danh-sach-san-pham-${today}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const filteredByStatus =
    selectedStatus === 'all'
      ? products
      : products.filter((p) => p.status === selectedStatus)

  const columns: ColumnsType<ProductRow> = [
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      key: 'product',
      render: (product: { name: string; description: string; image: string }) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
            <Image
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              preview={false}
            />
          </div>
          <div>
            <p className="text-sm font-semibold">{product.name}</p>
            <p className="text-xs text-slate-500">{product.description}</p>
          </div>
        </div>
      ),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (sku: string) => (
        <span className="text-sm font-mono text-slate-500">{sku}</span>
      ),
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => (
        <span className="text-sm text-slate-600">{category}</span>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => (
        <span className="text-sm font-bold text-primary">{formatPrice(price)}</span>
      ),
    },
    {
      title: 'Tồn kho',
      dataIndex: 'stock',
      key: 'stock',
      render: (stock: number) => (
        <span className="text-sm text-slate-600">{stock} đơn vị</span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig: Record<
          string,
          { color: string; label: string }
        > = {
          inStock: { color: 'green', label: 'Còn hàng' },
          lowStock: { color: 'orange', label: 'Sắp hết hàng' },
          outOfStock: { color: 'red', label: 'Hết hàng' },
        }
        const config = statusConfig[status] || {
          color: 'default',
          label: status,
        }
        return <Tag color={config.color}>{config.label}</Tag>
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: (_: unknown, record: ProductRow) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-slate-400 hover:text-primary"
            title="Chỉnh sửa"
            onClick={() => openEditModal(record)}
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="text-slate-400 hover:text-red-500"
            title="Xóa"
            onClick={() => openDeleteModal(record)}
          />
        </Space>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Quản lý kho sản phẩm</h2>
          <p className="text-sm text-slate-500">
            Quản lý kho hàng và danh sách sản phẩm của bạn
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            icon={<DownloadOutlined />}
            className="border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            onClick={exportToExcel}
          >
            Xuất file
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="shadow-lg shadow-primary/20"
            onClick={openAddModal}
          >
            Thêm sản phẩm mới
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Danh mục:</span>
          <Select
            value={selectedCategory}
            onChange={setSelectedCategory}
            className="w-48"
            options={[
              { value: 'all', label: 'Tất cả danh mục' },
              { value: '1', label: 'Thiết bị nhà bếp' },
              { value: '2', label: 'Thiết bị làm mát' },
            ]}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Tìm kiếm:</span>
          <Input
            placeholder="Tên sản phẩm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onPressEnter={() => setSearchApplied(search)}
            className="w-48"
            allowClear
          />
          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={() => setSearchApplied(search)}
          >
            Tìm
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Nhãn:</span>
          <Select
            value={label}
            onChange={setLabel}
            className="w-36"
            options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'Bán chạy', label: 'Bán chạy' },
              { value: 'Hot', label: 'Hot' },
            ]}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Giá:</span>
          <InputNumber
            placeholder="Từ"
            value={minPrice ?? undefined}
            onChange={(v) => setMinPrice(v ?? null)}
            min={0}
            className="w-28"
            formatter={(v) => (v ? `${Number(v).toLocaleString('vi-VN')} ₫` : '')}
            parser={(v) => (v ? Number(v.replace(/\./g, '').replace(/\s?₫/g, '').trim()) : 0)}
          />
          <span className="text-slate-400">–</span>
          <InputNumber
            placeholder="Đến"
            value={maxPrice ?? undefined}
            onChange={(v) => setMaxPrice(v ?? null)}
            min={0}
            className="w-28"
            formatter={(v) => (v ? `${Number(v).toLocaleString('vi-VN')} ₫` : '')}
            parser={(v) => (v ? Number(v.replace(/\./g, '').replace(/\s?₫/g, '').trim()) : 0)}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Trạng thái:</span>
          <Select
            value={selectedStatus}
            onChange={setSelectedStatus}
            className="w-40"
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'inStock', label: 'Còn hàng' },
              { value: 'lowStock', label: 'Sắp hết hàng' },
              { value: 'outOfStock', label: 'Hết hàng' },
            ]}
          />
        </div>
        <div className="ml-auto flex items-center gap-2 text-slate-400">
          <span className="text-xs">
            Hiển thị 1-{filteredByStatus.length} của {filteredByStatus.length} sản phẩm
          </span>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          dataSource={filteredByStatus}
          loading={loading}
          rowKey="key"
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} sản phẩm`,
            pageSizeOptions: ['10', '25', '50'],
            className: 'px-6 py-4',
          }}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-bold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-tbody>tr:hover]:bg-slate-50/50"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">category</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Tổng sản phẩm</p>
            <p className="text-xl font-bold">{products.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">warning</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Cảnh báo tồn kho thấp</p>
            <p className="text-xl font-bold">
              {products.filter((p) => p.status === 'lowStock' || p.status === 'outOfStock').length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Giá trị tồn kho</p>
            <p className="text-xl font-bold">
              {formatPrice(products.reduce((sum, p) => sum + p.price * p.stock, 0))}
            </p>
          </div>
        </div>
      </div>

      {/* Modal Thêm / Sửa sản phẩm */}
      <Modal
        title={editProductId != null ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}
        open={addModalOpen}
        onCancel={closeProductModal}
        footer={null}
        width={720}
        destroyOnClose
      >
        {editFetchLoading ? (
          <div className="flex items-center justify-center py-12">
            <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
          </div>
        ) : (
        <Form
          form={addForm}
          layout="vertical"
          initialValues={{
            categoryId: undefined,
            name: '',
            price: undefined,
            label: '',
            description: '',
            stockQuantity: 0,
            isDeleted: false,
          }}
        >
          {addError && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
              {addError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-6 gap-y-0">
            <Form.Item
              name="categoryId"
              label="Danh mục"
              rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
              className="mb-4"
            >
              <Select
                placeholder="Chọn danh mục"
                options={[
                  { value: 1, label: 'Thiết bị nhà bếp' },
                  { value: 2, label: 'Thiết bị làm mát' },
                ]}
              />
            </Form.Item>
            <Form.Item
              name="name"
              label="Tên sản phẩm"
              rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
              className="mb-4"
            >
              <Input placeholder="Nhập tên sản phẩm" />
            </Form.Item>
            <Form.Item name="price" label="Giá (VNĐ)" className="mb-4">
              <InputNumber
                placeholder="0"
                min={0}
                className="w-full"
                formatter={(v) => (v != null ? `${Number(v).toLocaleString('vi-VN')}` : '')}
                parser={((v: string | undefined) => (v ? Number(String(v).replace(/\./g, '').replace(/\s/g, '')) : 0)) as (displayValue: string | undefined) => number}
              />
            </Form.Item>
            <Form.Item name="label" label="Nhãn" className="mb-4">
              <Select
                placeholder="Chọn hoặc để trống"
                allowClear
                options={[
                  { value: 'Bán chạy', label: 'Bán chạy' },
                  { value: 'Hot', label: 'Hot' },
                ]}
              />
            </Form.Item>
            <Form.Item name="stockQuantity" label="Số lượng tồn kho" className="mb-4">
              <InputNumber placeholder="0" min={0} className="w-full" />
            </Form.Item>
            <Form.Item name="isDeleted" label="Ẩn sản phẩm" valuePropName="checked" className="mb-4">
              <Switch checkedChildren="Ẩn" unCheckedChildren="Hiện" />
            </Form.Item>
            <Form.Item name="description" label="Mô tả" className="mb-4 col-span-2">
              <Input.TextArea placeholder="Mô tả sản phẩm" rows={2} />
            </Form.Item>
            <Form.Item label="Hình ảnh" className="mb-4 col-span-2">
              <input
                type="file"
                accept="image/*"
                title="Chọn file ảnh sản phẩm"
                aria-label="Chọn file ảnh sản phẩm"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-white file:cursor-pointer hover:file:opacity-90"
              />
            <p className="mt-1 text-xs text-slate-400">
              {editProductId != null
                ? 'Để trống nếu giữ nguyên ảnh hiện tại.'
                : 'Không chọn file sẽ dùng ảnh mặc định (PRODUCT.jpg)'}
            </p>
          </Form.Item>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 mt-4">
            <Button onClick={closeProductModal}>Hủy</Button>
            <Button
              type="primary"
              loading={addSubmitLoading}
              onClick={handleSubmitProduct}
              icon={<UploadOutlined />}
            >
              {editProductId != null ? 'Cập nhật' : 'Thêm sản phẩm'}
            </Button>
          </div>
        </Form>
        )}
      </Modal>

      {/* Modal xác nhận xóa */}
      <Modal
        title="Xác nhận xóa sản phẩm"
        open={deleteModalOpen}
        onCancel={() => { setDeleteModalOpen(false); setProductToDelete(null) }}
        onOk={handleDeleteProduct}
        okText="Xóa"
        cancelText="Hủy"
        confirmLoading={deleteLoading}
        okButtonProps={{ danger: true }}
      >
        <p className="text-slate-600">
          Bạn có chắc muốn xóa sản phẩm{' '}
          <strong>{productToDelete?.product.name}</strong>? Thao tác này không thể hoàn tác.
        </p>
      </Modal>
    </div>
  )
}

export default AdminProductManagementPage
