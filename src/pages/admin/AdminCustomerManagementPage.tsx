import { useState, useEffect, useCallback } from 'react'
import { Button, Table, Tag, Space, Avatar, Select, Modal, Form, Input, Switch } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  UserAddOutlined,
  EditOutlined,
  BlockOutlined,
  CheckCircleOutlined,
  DownloadOutlined,
  FilterOutlined,
  DeleteOutlined,
} from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

interface UserApi {
  id: number
  fullName: string
  email: string
  phone: string | null
  address: string | null
  isActive: boolean
  roleId: number
  roleName: string
  createdAt: string
  updatedAt: string
}

interface UserRow {
  key: string
  id: number
  name: string
  email: string
  avatar: string | null
  role: string
  roleId: number
  regDate: string
  status: 'active' | 'suspended'
  isActive: boolean
  phone: string | null
  address: string | null
}

function formatRegDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

function getInitials(name: string) {
  const parts = (name || '').trim().split(/\s+/)
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  return (name || '?').slice(0, 2).toUpperCase()
}

/*
 * Trang quản lý khách hàng cho admin với bảng danh sách, stats cards và filters
 */
function AdminCustomerManagementPage() {
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [users, setUsers] = useState<UserRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editLoading, setEditLoading] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [form] = Form.useForm()

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError('')
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setError('Không tải được danh sách người dùng.')
        setUsers([])
        return
      }
      const list = Array.isArray(data) ? data : []
      setUsers(
        list.map((u: UserApi) => ({
          key: String(u.id),
          id: u.id,
          name: u.fullName || '-',
          email: u.email || '-',
          avatar: null,
          role: String(u.roleName || '').toLowerCase() === 'admin' ? 'admin' : 'customer',
          roleId: u.roleId,
          regDate: formatRegDate(u.createdAt || ''),
          status: u.isActive ? 'active' : 'suspended',
          isActive: u.isActive,
          phone: u.phone ?? null,
          address: u.address ?? null,
        }))
      )
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
      setUsers([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const filteredUsers = users.filter((u) => {
    if (selectedRole !== 'all' && u.role !== selectedRole) return false
    if (selectedStatus !== 'all' && u.status !== selectedStatus) return false
    return true
  })

  const statsTotal = users.length
  const statsActive = users.filter((u) => u.isActive).length
  const statsSuspended = users.filter((u) => !u.isActive).length

  const openEdit = async (id: number) => {
    const row = users.find((u) => u.id === id)
    if (row) {
      form.setFieldsValue({
        fullName: row.name,
        phone: row.phone ?? '',
        address: row.address ?? '',
        isActive: row.isActive,
        roleId: row.roleId,
      })
    }
    setEditingId(id)
    setEditModalOpen(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data) {
        form.setFieldsValue({
          fullName: data.fullName ?? '',
          phone: data.phone ?? '',
          address: data.address ?? '',
          isActive: data.isActive ?? true,
          roleId: data.roleId ?? 2,
        })
      } else {
        const row = users.find((u) => u.id === id)
        if (row) {
          form.setFieldsValue({
            fullName: row.name,
            phone: row.phone ?? '',
            address: row.address ?? '',
            isActive: row.isActive,
            roleId: row.roleId,
          })
        }
      }
    } catch {
      const row = users.find((u) => u.id === id)
      if (row) {
        form.setFieldsValue({
          fullName: row.name,
          phone: row.phone ?? '',
          address: row.address ?? '',
          isActive: row.isActive,
          roleId: row.roleId,
        })
      }
    }
  }

  const handleEditSubmit = async () => {
    if (editingId == null) return
    const values = await form.validateFields().catch(() => null)
    if (!values) return
    setEditLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          fullName: values.fullName,
          phone: values.phone ?? '',
          address: values.address ?? '',
          isActive: values.isActive,
          roleId: values.roleId,
        }),
      })
      if (res.ok) {
        setEditModalOpen(false)
        setEditingId(null)
        form.resetFields()
        fetchUsers()
      }
    } finally {
      setEditLoading(false)
    }
  }

  const toggleActive = async (id: number, currentActive: boolean) => {
    const row = users.find((u) => u.id === id)
    if (!row) return
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          fullName: row.name,
          phone: row.phone ?? '',
          address: row.address ?? '',
          isActive: !currentActive,
          roleId: row.roleId,
        }),
      })
      if (res.ok) fetchUsers()
    } catch {
      // silent
    }
  }

  const openDelete = (id: number) => {
    setDeletingId(id)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (deletingId == null) return
    setDeleteLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${deletingId}`, {
        method: 'DELETE',
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      if (res.ok) {
        setDeleteModalOpen(false)
        setDeletingId(null)
        fetchUsers()
      }
    } finally {
      setDeleteLoading(false)
    }
  }

  const exportCsv = () => {
    const headers = ['ID', 'Họ tên', 'Email', 'Vai trò', 'Ngày đăng ký', 'Trạng thái']
    const rows = filteredUsers.map((u) => [
      u.id,
      u.name,
      u.email,
      u.role === 'admin' ? 'Quản trị viên' : 'Khách hàng',
      u.regDate,
      u.status === 'active' ? 'Đang hoạt động' : 'Đã khóa',
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `users-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const columns: ColumnsType<UserRow> = [
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record) => (
        <div className="flex items-center gap-3">
          <Avatar src={record.avatar || undefined} size={40} className="bg-primary/20 text-primary font-semibold">
            {!record.avatar ? getInitials(record.name) : null}
          </Avatar>
          <div>
            <p className="font-bold text-sm text-slate-900">{name}</p>
            <p className="text-xs text-slate-500">{record.email}</p>
          </div>
        </div>
      ),
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        if (role === 'admin') {
          return (
            <Tag className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/20 text-primary border-0">
              Quản trị viên
            </Tag>
          )
        }
        return (
          <Tag className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border-0">
            Khách hàng
          </Tag>
        )
      },
    },
    {
      title: 'Ngày đăng ký',
      dataIndex: 'regDate',
      key: 'regDate',
      render: (date: string) => (
        <span className="text-sm text-slate-500">{date}</span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        if (status === 'active') {
          return (
            <div className="flex items-center gap-1.5 text-green-600">
              <span className="size-2 rounded-full bg-green-600"></span>
              <span className="text-xs font-bold">Đang hoạt động</span>
            </div>
          )
        }
        return (
          <div className="flex items-center gap-1.5 text-red-500">
            <span className="size-2 rounded-full bg-red-500"></span>
            <span className="text-xs font-bold">Đã khóa</span>
          </div>
        )
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-primary hover:bg-primary/10 rounded transition-colors"
            title="Chỉnh sửa"
            size="small"
            onClick={() => openEdit(record.id)}
          />
          {record.status === 'active' ? (
            <Button
              type="text"
              icon={<BlockOutlined />}
              className="text-red-500 hover:bg-red-50 rounded transition-colors"
              title="Khóa tài khoản"
              size="small"
              onClick={() => toggleActive(record.id, true)}
            />
          ) : (
            <Button
              type="text"
              icon={<CheckCircleOutlined />}
              className="text-green-600 hover:bg-green-50 rounded transition-colors"
              title="Kích hoạt lại"
              size="small"
              onClick={() => toggleActive(record.id, false)}
            />
          )}
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="text-red-500 hover:bg-red-50 rounded transition-colors"
            title="Xóa"
            size="small"
            onClick={() => openDelete(record.id)}
          />
        </Space>
      ),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Quản lý khách hàng
          </h1>
          <p className="text-slate-500">
            Xem, quản lý và kiểm tra tất cả người dùng và quản trị viên đã đăng
            ký.
          </p>
        </div>
        <Button
          type="primary"
          icon={<UserAddOutlined />}
          className="h-11 px-6 font-semibold text-sm shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
          size="large"
        >
          Thêm người dùng mới
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Registered Users */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Tổng người dùng đã đăng ký
              </p>
              <p className="text-3xl font-bold mt-1 text-slate-900">{statsTotal.toLocaleString('vi-VN')}</p>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl">groups</span>
            </div>
          </div>
        </div>

        {/* Active Customers */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Khách hàng đang hoạt động
              </p>
              <p className="text-3xl font-bold mt-1 text-slate-900">{statsActive.toLocaleString('vi-VN')}</p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <span className="material-symbols-outlined text-2xl">
                person_check
              </span>
            </div>
          </div>
        </div>

        {/* Suspended Accounts */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Tài khoản đã khóa
              </p>
              <p className="text-3xl font-bold mt-1 text-slate-900">{statsSuspended.toLocaleString('vi-VN')}</p>
            </div>
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <span className="material-symbols-outlined text-2xl">
                person_off
              </span>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm">
          {error}
        </div>
      )}

      {/* Table Container */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Select
              value={selectedRole}
              onChange={setSelectedRole}
              className="w-32"
              suffixIcon={<span className="material-symbols-outlined">keyboard_arrow_down</span>}
              options={[
                { value: 'all', label: 'Tất cả vai trò' },
                { value: 'admin', label: 'Quản trị viên' },
                { value: 'customer', label: 'Khách hàng' },
              ]}
            />
            <Select
              value={selectedStatus}
              onChange={setSelectedStatus}
              className="w-32"
              suffixIcon={<span className="material-symbols-outlined">keyboard_arrow_down</span>}
              options={[
                { value: 'all', label: 'Tất cả trạng thái' },
                { value: 'active', label: 'Đang hoạt động' },
                { value: 'suspended', label: 'Đã khóa' },
              ]}
            />
            <Button
              type="text"
              icon={<FilterOutlined />}
              className="text-primary font-medium hover:bg-primary/5"
            >
              Thêm bộ lọc
            </Button>
          </div>
          <Button
            icon={<DownloadOutlined />}
            className="bg-slate-100 text-slate-900 hover:bg-slate-200 font-medium"
            onClick={exportCsv}
          >
            Xuất CSV
          </Button>
        </div>

        {/* User Table */}
        <Table
          columns={columns}
          dataSource={filteredUsers}
          loading={loading}
          pagination={{
            total: filteredUsers.length,
            pageSize: 10,
            showTotal: (total, range) => (
              <span className="text-sm text-slate-500">
                Hiển thị {range[0]} đến {range[1]} của {total} người dùng
              </span>
            ),
            className: 'px-4 py-4 border-t border-slate-200',
            itemRender: (page, type, originalElement) => {
              if (type === 'prev') {
                return (
                  <button
                    className="px-3 py-1 bg-slate-100 rounded border border-slate-200 disabled:opacity-50 hover:bg-slate-200 transition-colors"
                    disabled={page === 1}
                    aria-label="Trang trước"
                  >
                    <span className="material-symbols-outlined text-sm">
                      chevron_left
                    </span>
                  </button>
                )
              }
              if (type === 'next') {
                return (
                  <button
                    className="px-3 py-1 bg-slate-100 rounded border border-slate-200 hover:bg-slate-200 transition-colors"
                    aria-label="Trang sau"
                  >
                    <span className="material-symbols-outlined text-sm">
                      chevron_right
                    </span>
                  </button>
                )
              }
              if (type === 'page') {
                return (
                  <button
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      page === 1
                        ? 'bg-primary text-white font-bold'
                        : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                )
              }
              return originalElement
            },
          }}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-bold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-thead>tr>th]:px-6 [&_.ant-table-thead>tr>th]:py-4 [&_.ant-table-tbody>tr>td]:px-6 [&_.ant-table-tbody>tr>td]:py-4 [&_.ant-table-tbody>tr:hover]:bg-slate-50/50 [&_.ant-table-tbody>tr]:transition-colors"
        />
      </div>

      {/* Edit User Modal */}
      <Modal
        title="Chỉnh sửa người dùng"
        open={editModalOpen}
        onCancel={() => { setEditModalOpen(false); setEditingId(null); form.resetFields() }}
        onOk={handleEditSubmit}
        confirmLoading={editLoading}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true, message: 'Nhập họ tên' }]}>
            <Input placeholder="Họ tên" />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại">
            <Input placeholder="Số điện thoại" />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ">
            <Input.TextArea placeholder="Địa chỉ" rows={2} />
          </Form.Item>
          <Form.Item name="isActive" label="Đang hoạt động" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item name="roleId" label="Vai trò" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 1, label: 'Quản trị viên' },
                { value: 2, label: 'Khách hàng' },
              ]}
              placeholder="Chọn vai trò"
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        title="Xác nhận xóa"
        open={deleteModalOpen}
        onCancel={() => { setDeleteModalOpen(false); setDeletingId(null) }}
        onOk={handleDeleteConfirm}
        confirmLoading={deleteLoading}
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <p>Bạn có chắc muốn xóa người dùng này? Hành động không thể hoàn tác.</p>
      </Modal>
    </div>
  )
}

export default AdminCustomerManagementPage
