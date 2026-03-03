import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Button, Table, Tag, Select, DatePicker, Checkbox } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { EyeOutlined, ReloadOutlined } from '@ant-design/icons'
import type { Dayjs } from 'dayjs'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

export interface OrderApi {
  id: number
  orderCode?: string
  customerName?: string
  fullName?: string
  createdAt?: string
  orderDate?: string
  totalAmount?: number
  total?: number
  paymentStatus?: string
  status?: string
  [key: string]: unknown
}

interface OrderRow {
  key: string
  id: number
  orderId: string
  customerName: string
  date: string
  totalAmount: number
  payment: string
  orderStatus: string
}

function mapApiToRow(item: OrderApi): OrderRow {
  const id = item.id
  const orderId = item.orderCode ?? `ORD-${id}`
  const customerName = item.customerName ?? item.fullName ?? '-'
  const dateRaw = item.createdAt ?? item.orderDate ?? ''
  const date = dateRaw
    ? new Date(dateRaw).toLocaleString('vi-VN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '-'
  const totalAmount = item.totalAmount ?? item.total ?? 0
  const payment = (item.paymentStatus as string) ?? 'pending'
  const orderStatus = (item.status as string) ?? 'confirmed'
  return {
    key: String(id),
    id,
    orderId,
    customerName,
    date,
    totalAmount,
    payment,
    orderStatus,
  }
}

/*
 * Trang quản lý đơn hàng cho admin với bảng danh sách, stats cards và filters
 */
function AdminOrderManagementPage() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPayment, setSelectedPayment] = useState('all')
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null] | null>(null)
  const [orders, setOrders] = useState<OrderRow[]>([])
  const [loading, setLoading] = useState(true)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    const token = localStorage.getItem(TOKEN_KEY)
    const params = new URLSearchParams()
    if (selectedStatus !== 'all') params.set('status', selectedStatus)
    const [from, to] = dateRange ?? [null, null]
    if (from) params.set('fromDate', from.toISOString())
    if (to) params.set('toDate', to.toISOString())
    const url = `${API_BASE_URL}/admin/orders${params.toString() ? `?${params.toString()}` : ''}`
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      const data: OrderApi[] = await res.json().catch(() => [])
      if (!res.ok) {
        setOrders([])
        return
      }
      const rows = Array.isArray(data) ? data.map(mapApiToRow) : []
      setOrders(rows)
    } catch {
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [selectedStatus, dateRange])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const filteredByPayment =
    selectedPayment === 'all' ? orders : orders.filter((o) => o.payment === selectedPayment)

  const columns: ColumnsType<OrderRow> = [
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
      render: (orderId: string, record: OrderRow) => (
        <Link
          to={`/admin/orders/${record.id}`}
          className="text-sm font-semibold text-primary cursor-pointer hover:underline"
        >
          {orderId}
        </Link>
      ),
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
      render: (_: unknown, record: OrderRow) => (
        <Link to={`/admin/orders/${record.id}`}>
          <Button
            type="text"
            icon={<EyeOutlined />}
            className="text-slate-600 hover:bg-slate-200 rounded transition-colors"
            title="Xem chi tiết"
            size="small"
          />
        </Link>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  }

  const statsNewOrders = orders.filter(
    (o) => o.orderStatus === 'confirmed' || o.orderStatus === 'prepared'
  ).length
  const statsInTransit = orders.filter((o) => o.orderStatus === 'in_transit').length
  const statsCompleted = orders.filter(
    (o) => o.orderStatus === 'delivered' || o.orderStatus === 'payment_completed'
  ).length
  const statsFailed = orders.filter((o) => o.orderStatus === 'failed').length

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* New Orders */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Đơn hàng mới</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">{statsNewOrders}</p>
            <span className="text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded">
              Xác nhận / Chuẩn bị
            </span>
          </div>
        </div>

        {/* In Transit */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Đang vận chuyển</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">{statsInTransit}</p>
            <span className="text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded">
              Đang giao
            </span>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Hoàn thành</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">{statsCompleted}</p>
            <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">
              Đã giao / Đã thanh toán
            </span>
          </div>
        </div>

        {/* Failed Delivery */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium">Giao hàng thất bại</p>
          <div className="flex items-end justify-between mt-1">
            <p className="text-2xl font-bold tracking-tight text-slate-900">{statsFailed}</p>
            <span className="text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded">
              Thất bại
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
            <DatePicker.RangePicker
              value={dateRange ?? undefined}
              onChange={(dates) => setDateRange(dates as [Dayjs | null, Dayjs | null] | null)}
              className="w-full"
              placeholder={['Từ ngày', 'Đến ngày']}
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
          onClick={() => fetchOrders()}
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
            onClick={() => fetchOrders()}
          />
        </div>

        {/* Table */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={filteredByPayment}
          rowKey="id"
          loading={loading}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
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
