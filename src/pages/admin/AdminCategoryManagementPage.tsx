import { useState } from 'react'
import { Button, Table, Tag, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

/*
 * Trang quản lý danh mục sản phẩm cho admin với bảng danh sách và filters
 */
function AdminCategoryManagementPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const categories = [
    {
      key: '1',
      name: 'Đèn sạc LED',
      icon: 'lightbulb',
      description:
        'Đèn sạc, đèn khẩn cấp dùng pin/ắc quy, chiếu sáng khi mất điện hoặc mang theo ngoài trời.',
      products: 32,
      status: 'active',
    },
    {
      key: '2',
      name: 'Ổ cắm - phích cắm',
      icon: 'power',
      description:
        'Ổ cắm, phích cắm, dây nối đa ổ, có công tắc, USB, chống quá tải và chống giật.',
      products: 27,
      status: 'active',
    },
    {
      key: '3',
      name: 'Đèn bàn/Đèn học',
      icon: 'desk',
      description:
        'Đèn bàn chống cận, đèn học LED, nhiều mức sáng, phù hợp bàn làm việc và bàn học.',
      products: 18,
      status: 'active',
    },
    {
      key: '4',
      name: 'Đèn ngủ & trang trí',
      icon: 'bedtime',
      description:
        'Đèn ngủ cảm biến, đèn trang trí phòng ngủ, ánh sáng dịu và tiết kiệm điện.',
      products: 21,
      status: 'active',
    },
    {
      key: '5',
      name: 'Đèn pin & chiếu sáng di động',
      icon: 'flashlight_on',
      description:
        'Đèn pin sạc, đèn đội đầu, đèn cầm tay công suất cao cho gia đình và dã ngoại.',
      products: 14,
      status: 'active',
    },
    {
      key: '6',
      name: 'Tủ điện & phụ kiện',
      icon: 'developer_board',
      description:
        'Tủ điện âm tường, aptomat, thanh ray và phụ kiện lắp đặt cho hệ thống điện dân dụng.',
      products: 9,
      status: 'inactive',
    },
  ]

  const columns: ColumnsType<typeof categories[0]> = [
    {
      title: 'Tên danh mục',
      dataIndex: 'name',
      key: 'name',
      width: '25%',
      render: (name: string, record) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
            <span className="material-symbols-outlined text-primary text-xl">
              {record.icon}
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
      width: '33%',
      render: (description: string) => (
        <p className="text-sm font-normal text-slate-500 leading-relaxed max-w-md">
          {description}
        </p>
      ),
    },
    {
      title: 'Sản phẩm',
      dataIndex: 'products',
      key: 'products',
      render: (products: number) => (
        <span className="text-sm font-semibold text-slate-900">{products}</span>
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
      render: () => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-slate-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
            title="Chỉnh sửa"
            size="small"
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            title="Xóa"
            size="small"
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
          dataSource={categories}
          pagination={{
            current: 1,
            total: 28,
            pageSize: 4,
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
    </div>
  )
}

export default AdminCategoryManagementPage
