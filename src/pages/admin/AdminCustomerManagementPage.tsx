import { useState } from 'react'
import { Button, Table, Tag, Space, Avatar, Select } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  UserAddOutlined,
  EditOutlined,
  BlockOutlined,
  CheckCircleOutlined,
  DownloadOutlined,
  FilterOutlined,
} from '@ant-design/icons'

/*
 * Trang quản lý khách hàng cho admin với bảng danh sách, stats cards và filters
 */
function AdminCustomerManagementPage() {
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const users = [
    {
      key: '1',
      name: 'Nguyễn Minh Anh',
      email: 'minhanh.nguyen@example.com',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBDTjWPzCJGAB6DC22X9KW6vnsmjVuS9kkgkUegSeMwFBRqWgzBK_PZrmDzbWer8_jKuQgbd3uFlDO5MRUA8-BZFx7TUveKRuOx14AnM3qOWS1KDQyAxpHq3FmL61bT2UDkKLzj4c32OVeR5rjN2sxc7ft8T4KEck3HY5UKiz9-cG8jWZr-hesCAeLe5D55_TMgedJknM8qFlycFEH5RAcuyx6opYThdCJHvJU8k--UsSqruc-KWzmwxkrwGb4hblp9TZV0eC1Vh0B7',
      role: 'customer',
      regDate: '12 tháng 10, 2023',
      status: 'active',
    },
    {
      key: '2',
      name: 'Trần Quốc Dũng',
      email: 'quocdung.tran@corporate.com',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuANBCiv01a4nQqIzs6zUnnfP4wVHXJ4qq4V6NWkMVMzZFjfy-m1VAGI5uSw6spdXNFdT98QzE1OPtHBcRblV5CPEHJm9W0FVgsvKJQM9qo9teb6x8V5ljX4By2kDGCpPrgWpcGSQAtT3a_Y5_hnLEcBxKhHatsYHfVknbpc9wtQVSNA0_1TFEvTKvntvfhbdbtenJUo3XWEbMmH8yQNzS-4nYwCBjDKFAeNqDa6eQvW2f4lywJ9aD6GgiajwiLZpZnwklXPEieyOClU',
      role: 'admin',
      regDate: '05 tháng 1, 2023',
      status: 'active',
    },
    {
      key: '3',
      name: 'Lê Hoàng Long',
      email: 'hoanglong.le@webmail.com',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAPHYTk9QO-XAvCkSeM9mdcR_UirHuTu2Yb-1iEmYlbZeJQMfo5OztsJ6sgAqsDMOlhZSxOO1rJa8umSYIT3DjYpShfFqrXDzByBDnl0tmApQoq_wqSiXUqFXDQe0SvHJT3d-yKS1O6K6yOKjD_ruqHmtA1DzRbiJ3-Uec8l7lr0kHK0Z6Cije7gPu7RSlTJbH-Nof--_Y3rB9uNk_el7oiUrYGcsJW3jqFpB9fkMPDal6RwU7hIFuRQUrm6BiJ_jFYXaE2t9MyHzJJ',
      role: 'customer',
      regDate: '22 tháng 2, 2024',
      status: 'suspended',
    },
    {
      key: '4',
      name: 'Phạm Thu Hà',
      email: 'thuha.pham@provider.net',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDYyVHJOVRQ3oKjyzC2EJo2a8U5OLdal3nef2cnBw7CZml6rMgdIGvhUzYXpLph4H7JnoI-f1Um_K9zrYCmlpr_xkJtshVHPnlotL7j8wV1d-RX_3GZhKgAwLhEOwBSoD5uWmDAV7Tq89XWaKLyIQvYIMozIAw2vrEqSy5TSScH87I6PUiv77D-j8Qb-SocX9YBVP0KKPkXwKL6HUTYh5eLMUhLQjCPN6GXrlUJq4s2KpvxCYvQVOsm-Ho59TbT9VaBABBW78ccs01A',
      role: 'customer',
      regDate: '01 tháng 3, 2024',
      status: 'active',
    },
  ]

  const columns: ColumnsType<typeof users[0]> = [
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record) => (
        <div className="flex items-center gap-3">
          <Avatar src={record.avatar} size={40} />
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
          />
          {record.status === 'active' ? (
            <Button
              type="text"
              icon={<BlockOutlined />}
              className="text-red-500 hover:bg-red-50 rounded transition-colors"
              title="Khóa tài khoản"
              size="small"
            />
          ) : (
            <Button
              type="text"
              icon={<CheckCircleOutlined />}
              className="text-green-600 hover:bg-green-50 rounded transition-colors"
              title="Kích hoạt lại"
              size="small"
            />
          )}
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
              <p className="text-3xl font-bold mt-1 text-slate-900">1,248</p>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl">groups</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-green-600 font-bold">+12%</span>
            <span className="text-slate-500">so với tháng trước</span>
          </div>
        </div>

        {/* Active Customers */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Khách hàng đang hoạt động
              </p>
              <p className="text-3xl font-bold mt-1 text-slate-900">1,150</p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <span className="material-symbols-outlined text-2xl">
                person_check
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-green-600 font-bold">+5%</span>
            <span className="text-slate-500">tương tác cao</span>
          </div>
        </div>

        {/* Suspended Accounts */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Tài khoản đã khóa
              </p>
              <p className="text-3xl font-bold mt-1 text-slate-900">14</p>
            </div>
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <span className="material-symbols-outlined text-2xl">
                person_off
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-red-600 font-bold">-2%</span>
            <span className="text-slate-500">thấp hơn trung bình</span>
          </div>
        </div>
      </div>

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
          >
            Xuất CSV
          </Button>
        </div>

        {/* User Table */}
        <Table
          columns={columns}
          dataSource={users}
          pagination={{
            current: 1,
            total: 1248,
            pageSize: 4,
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
    </div>
  )
}

export default AdminCustomerManagementPage
