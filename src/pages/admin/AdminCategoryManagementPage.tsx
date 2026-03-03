import { useState, useEffect, useCallback } from 'react'
import { Button, Table, Tag, Space, Modal, Form, Input, Switch, Popover } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'

const ICON_OPTIONS = [
  'category',
  'lightbulb',
  'power',
  'desk',
  'bedtime',
  'flashlight_on',
  'developer_board',
  'kitchen',
  'ac_unit',
  'electrical_services',
  'outlet',
  'sensor_door',
  'blender',
  'microwave',
  'local_fire_department',
]

const TOKEN_KEY = 'auth_token'

export interface CategoryApi {
  id: number
  name: string
  description: string
  isDeleted: boolean
}

interface CategoryRow {
  key: string
  id: number
  name: string
  description: string
  status: 'active' | 'inactive'
}

function mapApiToRow(item: CategoryApi): CategoryRow {
  return {
    key: String(item.id),
    id: item.id,
    name: item.name,
    description: item.description ?? '',
    status: item.isDeleted ? 'inactive' : 'active',
  }
}

/*
 * Trang quản lý danh mục sản phẩm cho admin với bảng danh sách và filters
 */
function AdminCategoryManagementPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [categories, setCategories] = useState<CategoryRow[]>([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [addForm] = Form.useForm()
  const [addSubmitLoading, setAddSubmitLoading] = useState(false)
  const [addError, setAddError] = useState('')
  const [selectedIcon, setSelectedIcon] = useState('category')
  const [editCategoryId, setEditCategoryId] = useState<number | null>(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryRow | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const fetchCategories = useCallback(async () => {
    setLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/Categories`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data: CategoryApi[] = await res.json().catch(() => [])
      if (!res.ok) {
        setCategories([])
        return
      }
      const rows = Array.isArray(data) ? data.map(mapApiToRow) : []
      setCategories(rows)
    } catch {
      setCategories([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  const openAddModal = () => {
    setAddError('')
    setSelectedIcon('category')
    setEditCategoryId(null)
    addForm.resetFields()
    setAddModalOpen(true)
  }

  const openEditModal = (record: CategoryRow) => {
    setAddError('')
    setEditCategoryId(record.id)
    addForm.setFieldsValue({
      name: record.name,
      description: record.description,
      isDeleted: record.status === 'inactive',
    })
    setAddModalOpen(true)
  }

  const closeCategoryModal = () => {
    setAddModalOpen(false)
    setEditCategoryId(null)
    addForm.resetFields()
    setSelectedIcon('category')
  }

  const openDeleteModal = (record: CategoryRow) => {
    setCategoryToDelete(record)
    setDeleteModalOpen(true)
  }

  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return
    setDeleteLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/Categories/${categoryToDelete.id}`, {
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
      setCategoryToDelete(null)
      fetchCategories()
    } catch {
      console.error('Lỗi kết nối')
    } finally {
      setDeleteLoading(false)
    }
  }

  const handleSubmitCategory = async () => {
    try {
      await addForm.validateFields()
    } catch {
      return
    }
    setAddError('')
    setAddSubmitLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    const values = addForm.getFieldsValue()
    const isEdit = editCategoryId != null
    const body = {
      id: isEdit ? editCategoryId : 0,
      name: values.name,
      description: values.description ?? '',
      isDeleted: values.isDeleted ?? false,
    }
    try {
      const url = isEdit
        ? `${API_BASE_URL}/Categories/${editCategoryId}`
        : `${API_BASE_URL}/Categories`
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        setAddError(err.message || (isEdit ? 'Cập nhật thất bại.' : 'Thêm danh mục thất bại.'))
        return
      }
      closeCategoryModal()
      fetchCategories()
    } catch {
      setAddError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setAddSubmitLoading(false)
    }
  }

  const filteredCategories =
    selectedFilter === 'all'
      ? categories
      : selectedFilter === 'active'
        ? categories.filter((c) => c.status === 'active')
        : categories.filter((c) => c.status === 'inactive')

  const columns: ColumnsType<CategoryRow> = [
    {
      title: 'Tên danh mục',
      dataIndex: 'name',
      key: 'name',
      width: '25%',
      render: (name: string) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
            <span className="material-symbols-outlined text-primary text-xl">
              category
            </span>
          </div>
          <span className="font-bold text-base text-slate-900">{name}</span>
        </div>
      ),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      width: '40%',
      render: (description: string) => (
        <p className="text-sm font-normal text-slate-500 leading-relaxed max-w-md">
          {description}
        </p>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        if (status === 'active') {
          return (
            <Tag
              color="green"
              className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            >
              Đang hoạt động
            </Tag>
          )
        }
        return (
          <Tag className="bg-slate-100 text-slate-500 border-0 rounded-full px-2.5 py-0.5 text-xs font-medium">
            Không hoạt động
          </Tag>
        )
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: (_: unknown, record: CategoryRow) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-slate-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
            title="Chỉnh sửa"
            size="small"
            onClick={() => openEditModal(record)}
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            title="Xóa"
            size="small"
            onClick={() => openDeleteModal(record)}
          />
        </Space>
      ),
    },
  ]

  const filterOptions = [
    { key: 'all', label: 'Tất cả danh mục' },
    { key: 'active', label: 'Đang hoạt động' },
    { key: 'inactive', label: 'Không hoạt động' },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
            Quản lý danh mục
          </h2>
          <p className="text-sm font-normal text-slate-500 leading-relaxed">
            Tổ chức và cấu trúc các nhóm sản phẩm của cửa hàng.
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          className="h-11 px-6 font-semibold text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
          size="large"
          onClick={openAddModal}
        >
          Thêm danh mục mới
        </Button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2.5">
        {filterOptions.map((option) => (
          <button
            key={option.key}
            onClick={() => setSelectedFilter(option.key)}
            className={`flex h-9 items-center justify-center rounded-full px-5 cursor-pointer transition-all duration-200 ${
              selectedFilter === option.key
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <span
              className={`text-sm ${
                selectedFilter === option.key ? 'font-semibold' : 'font-medium'
              }`}
            >
              {option.label}
            </span>
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          dataSource={filteredCategories}
          rowKey="id"
          loading={loading}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            showTotal: (total, range) => (
              <span className="text-sm text-slate-500 font-normal">
                Hiển thị <span className="font-medium">{range[0]}</span>-
                <span className="font-medium">{range[1]}</span> của{' '}
                <span className="font-medium">{total}</span> danh mục
              </span>
            ),
            className: 'px-6 py-4 bg-slate-50 border-t border-slate-200',
            itemRender: (page, type, originalElement) => {
              if (type === 'prev') {
                return (
                  <button
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                    aria-label="Trang trước"
                  >
                    <span className="material-symbols-outlined text-xl">
                      chevron_left
                    </span>
                  </button>
                )
              }
              if (type === 'next') {
                return (
                  <button
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                    aria-label="Trang sau"
                  >
                    <span className="material-symbols-outlined text-xl">
                      chevron_right
                    </span>
                  </button>
                )
              }
              if (type === 'page') {
                return (
                  <button
                    className={`size-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                      page === 1
                        ? 'bg-primary text-white font-bold shadow-sm'
                        : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                )
              }
              return originalElement
            },
          }}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-semibold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-thead>tr>th]:px-6 [&_.ant-table-thead>tr>th]:py-4 [&_.ant-table-tbody>tr>td]:px-6 [&_.ant-table-tbody>tr>td]:py-5 [&_.ant-table-tbody>tr:hover]:bg-slate-50/50 [&_.ant-table-tbody>tr]:transition-colors"
        />
      </div>

      {/* Modal Thêm / Sửa danh mục */}
      <Modal
        title={editCategoryId != null ? 'Cập nhật danh mục' : 'Thêm danh mục mới'}
        open={addModalOpen}
        onCancel={closeCategoryModal}
        footer={null}
        width={480}
        destroyOnClose
      >
        <Form
          form={addForm}
          layout="vertical"
          initialValues={{ name: '', description: '', isDeleted: false }}
        >
          {addError && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
              {addError}
            </div>
          )}
          <Form.Item label="Icon (xem trước)" className="mb-4">
            <Popover
              content={
                <div className="grid grid-cols-4 gap-2 w-64 p-1">
                  {ICON_OPTIONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setSelectedIcon(icon)}
                      className={`flex size-10 items-center justify-center rounded-lg transition-colors ${
                        selectedIcon === icon
                          ? 'bg-primary text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      title={icon}
                    >
                      <span className="material-symbols-outlined text-xl">{icon}</span>
                    </button>
                  ))}
                </div>
              }
              trigger="click"
              placement="bottomLeft"
            >
              <Button className="flex items-center gap-2 h-12 w-full justify-start border border-slate-200 rounded-xl">
                <span className="material-symbols-outlined text-primary text-2xl">
                  {selectedIcon}
                </span>
                <span className="text-slate-600">Chọn icon</span>
              </Button>
            </Popover>
          </Form.Item>
          <Form.Item
            name="name"
            label="Tên danh mục"
            rules={[{ required: true, message: 'Vui lòng nhập tên danh mục' }]}
            className="mb-4"
          >
            <Input placeholder="Nhập tên danh mục" />
          </Form.Item>
          <Form.Item name="description" label="Mô tả" className="mb-4">
            <Input.TextArea placeholder="Mô tả danh mục" rows={3} />
          </Form.Item>
          <Form.Item name="isDeleted" label="Ẩn danh mục" valuePropName="checked" className="mb-4">
            <Switch checkedChildren="Ẩn" unCheckedChildren="Hiện" />
          </Form.Item>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button onClick={closeCategoryModal}>Hủy</Button>
            <Button type="primary" loading={addSubmitLoading} onClick={handleSubmitCategory}>
              {editCategoryId != null ? 'Cập nhật' : 'Thêm danh mục'}
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Modal xác nhận xóa danh mục */}
      <Modal
        title="Xác nhận xóa danh mục"
        open={deleteModalOpen}
        onCancel={() => {
          setDeleteModalOpen(false)
          setCategoryToDelete(null)
        }}
        onOk={handleDeleteCategory}
        okText="Xóa"
        cancelText="Hủy"
        confirmLoading={deleteLoading}
        okButtonProps={{ danger: true }}
      >
        <p className="text-slate-600">
          Bạn có chắc muốn xóa danh mục <strong>{categoryToDelete?.name}</strong>? Thao tác này
          không thể hoàn tác.
        </p>
      </Modal>
    </div>
  )
}

export default AdminCategoryManagementPage
