import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Table, Tag, Select, DatePicker, Checkbox } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { EyeOutlined, ReloadOutlined } from '@ant-design/icons'

/*
 * Trang quản lý đơn hàng cho admin với bảng danh sách, stats cards và filters
 */
function AdminOrderManagementPage() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPayment, setSelectedPayment] = useState('all')
  const [dateRange, setDateRange] = useState<any>(undefined)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  const orders = [
    {
      key: '1',
      orderId: 'ORD-882190',
      customerName: 'Nguyễn Văn An',
      date: '24 tháng 10, 2023, 14:30',
      totalAmount: 686000, // Combo đèn sạc LED, ổ cắm và ấm siêu tốc
      payment: 'paid',
      orderStatus: 'payment_completed',
    },
    {
      key: '2',
      orderId: 'ORD-882191',
      customerName: 'Trần Thị Bình',
      date: '24 tháng 10, 2023, 15:15',
      totalAmount: 459000, // Tủ điện âm tường 8-12 module
      payment: 'pending',
      orderStatus: 'confirmed',
    },
    {
      key: '3',
      orderId: 'ORD-882192',
      customerName: 'Lê Hoàng Long',
      date: '23 tháng 10, 2023, 09:45',
      totalAmount: 278000, // Đèn ngủ cảm biến + đèn pin sạc
      payment: 'paid',
      orderStatus: 'in_transit',
    },
    {
      key: '4',
      orderId: 'ORD-882193',
      customerName: 'Phạm Minh Khoa',
      date: '22 tháng 10, 2023, 11:20',
      totalAmount: 159000, // Vợt muỗi kiêm đèn bắt muỗi
      payment: 'refunded',
      orderStatus: 'failed',
    },
    {
      key: '5',
      orderId: 'ORD-882194',
      customerName: 'Hoàng Lan Anh',
      date: '24 tháng 10, 2023, 16:00',
      totalAmount: 1128000, // 4 bộ đèn bàn chống cận LED
      payment: 'paid',
      orderStatus: 'prepared',
    },
    {
      key: '6',
      orderId: 'ORD-882195',
      customerName: 'Vũ Tiến Đạt',
      date: '23 tháng 10, 2023, 08:00',
      totalAmount: 499000, // Đèn sưởi nhà tắm 2 bóng
      payment: 'paid',
      orderStatus: 'delivered',
    },
  ]

  const columns: ColumnsType<typeof orders[0]> = [
    {
      title: '',
      key: 'checkbox',
      width: 50,
      render: () => <Checkbox />,
    },
    {
      title: 'Mã đơn hàng',
      dataIndex: 'orderId',
      key: 'orderId',
      render: (orderId: string) => {
        // Extract ID from orderId (e.g., "ORD-882190" -> "882190")
        const orderIdNumber = orderId.replace('ORD-', '')
        return (
          <Link
            to={`/admin/orders/${orderIdNumber}`}
            className="text-sm font-semibold text-primary cursor-pointer hover:underline"
          >
            {orderId}
          </Link>
        )
      },
    },
    {
      title: 'Tên khách hàng',
      dataIndex: 'customerName',
      key: 'customerName',
      render: (name: string) => (
        <span className="text-sm font-medium text-slate-900">{name}</span>
      ),
    },
    {
      title: 'Ngày',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => (
        <span className="text-sm text-slate-500">{date}</span>
      ),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount: number) => (
        <span className="text-sm font-bold text-slate-900">
          {formatPrice(amount)}
        </span>
      ),
    },
    {
      title: 'Thanh toán',
      dataIndex: 'payment',
      key: 'payment',
      render: (payment: string) => {
        const paymentConfig: Record<
          string,
          { color: string; label: string }
        > = {
          paid: { color: 'green', label: 'Đã thanh toán' },
          pending: { color: 'orange', label: 'Đang chờ' },
          refunded: { color: 'red', label: 'Đã hoàn tiền' },
        }
        const config = paymentConfig[payment] || {
          color: 'default',
          label: payment,
        }
        return (
          <Tag
            color={config.color}
            className="px-2 py-0.5 rounded-full text-[11px] font-bold"
          >
            {config.label}
          </Tag>
        )
      },
    },
    {
      title: 'Trạng thái đơn hàng',
      dataIndex: 'orderStatus',
      key: 'orderStatus',
      render: (status: string) => {
        const statusConfig: Record<
          string,
          { color: string; label: string }
        > = {
          confirmed: { color: 'blue', label: 'Xác nhận đơn' },
          prepared: { color: 'orange', label: 'Đã chuẩn bị' },
          in_transit: { color: 'purple', label: 'Đang giao' },
          delivered: { color: 'cyan', label: 'Giao hàng thành công' },
          payment_completed: { color: 'green', label: 'Thanh toán hoàn tất' },
          failed: { color: 'red', label: 'Giao hàng thất bại' },
        }
        const config = statusConfig[status] || {
          color: 'default',
          label: status,
        }
        return (
          <Tag
            color={config.color}
            className="px-2.5 py-1 rounded-full text-xs font-semibold"
          >
            {config.label}
          </Tag>
        )
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: (_, record) => {
        const orderIdNumber = record.orderId.replace('ORD-', '')
        return (
          <Link to={`/admin/orders/${orderIdNumber}`}>
            <Button
              type="text"
              icon={<EyeOutlined />}
              className="text-slate-600 hover:bg-slate-200 rounded transition-colors"
              title="Xem chi tiết"
              size="small"
            />
          </Link>
        )
      },
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* New Orders */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Đơn hàng mới</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">42</p>
            <span className="text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded">
              Hôm nay
            </span>
          </div>
        </div>

        {/* In Transit */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Đang vận chuyển</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">128</p>
            <span className="text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded">
              +12
            </span>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Hoàn thành</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              1,056
            </p>
            <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">
              Tháng
            </span>
          </div>
        </div>

        {/* Failed Delivery */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Giao hàng thất bại</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">04</p>
            <span className="text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded">
              -2%
            </span>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-4">
        <div className="flex-1 flex gap-4 min-w-[300px]">
          <div className="w-1/3">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              Bộ lọc trạng thái
            </label>
            <Select
              value={selectedStatus}
              onChange={setSelectedStatus}
              className="w-full"
              options={[
                { value: 'all', label: 'Tất cả trạng thái' },
                { value: 'confirmed', label: 'Xác nhận đơn' },
                { value: 'prepared', label: 'Đã chuẩn bị' },
                { value: 'in_transit', label: 'Đang giao' },
                { value: 'delivered', label: 'Giao hàng thành công' },
                { value: 'payment_completed', label: 'Thanh toán hoàn tất' },
                { value: 'failed', label: 'Giao hàng thất bại' },
              ]}
            />
          </div>
          <div className="w-1/3">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              Khoảng thời gian
            </label>
            <DatePicker
              value={dateRange}
              onChange={setDateRange}
              className="w-full"
              placeholder="Chọn ngày"
            />
          </div>
          <div className="w-1/3">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              Thanh toán
            </label>
            <Select
              value={selectedPayment}
              onChange={setSelectedPayment}
              className="w-full"
              options={[
                { value: 'all', label: 'Tất cả thanh toán' },
                { value: 'paid', label: 'Đã thanh toán' },
                { value: 'pending', label: 'Đang chờ' },
                { value: 'refunded', label: 'Đã hoàn tiền' },
              ]}
            />
          </div>
        </div>
        <Button
          className="px-4 py-1.5 text-sm font-medium bg-slate-100 hover:bg-slate-200"
        >
          Áp dụng bộ lọc
        </Button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Quản lý đơn hàng</h2>
          <Button
            type="text"
            icon={<ReloadOutlined />}
            className="text-slate-600 hover:bg-slate-100"
            title="Làm mới"
          />
        </div>

        {/* Table */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={orders}
          pagination={{
            current: 1,
            total: 824,
            pageSize: 6,
            showTotal: (total, range) => (
              <span className="text-sm text-slate-500">
                Hiển thị {range[0]} đến {range[1]} của {total} đơn hàng
              </span>
            ),
            className: 'px-6 py-4 border-t border-slate-200',
            itemRender: (page, type, originalElement) => {
              if (type === 'prev') {
                return (
                  <button
                    className="px-3 py-1 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition-colors"
                    disabled={page === 1}
                  >
                    Trước
                  </button>
                )
              }
              if (type === 'next') {
                return (
                  <button className="px-3 py-1 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                    Sau
                  </button>
                )
              }
              if (type === 'page') {
                return (
                  <button
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      page === 1
                        ? 'bg-primary text-white font-semibold'
                        : 'border border-slate-300 hover:bg-slate-50'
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

export default AdminOrderManagementPage
