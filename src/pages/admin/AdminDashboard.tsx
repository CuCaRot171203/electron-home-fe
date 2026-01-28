import { Button, Select, Tag, Table } from 'antd'
import {
  DollarOutlined,
  ShoppingCartOutlined,
  RiseOutlined,
} from '@ant-design/icons'

/*
 * Trang dashboard admin hiển thị tổng quan bán hàng, biểu đồ và đơn hàng gần đây
 */
function AdminDashboard() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  const recentOrders = [
    {
      key: '1',
      orderId: '#ORD-2849',
      product: 'Đèn sạc LED 20W đa năng',
      customer: 'Nguyễn Văn A',
      amount: 299000,
      status: 'completed',
      date: '24 tháng 10, 2023',
    },
    {
      key: '2',
      orderId: '#ORD-2850',
      product: 'Ổ cắm điện 4 lỗ + 2 cổng USB (3m)',
      customer: 'Trần Thị B',
      amount: 138000,
      status: 'processing',
      date: '25 tháng 10, 2023',
    },
    {
      key: '3',
      orderId: '#ORD-2851',
      product: 'Đèn bàn chống cận LED',
      customer: 'Lê Văn C',
      amount: 249000,
      status: 'onHold',
      date: '25 tháng 10, 2023',
    },
  ]

  const columns = [
    {
      title: 'Mã đơn hàng',
      dataIndex: 'orderId',
      key: 'orderId',
      className: 'font-medium',
    },
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      key: 'product',
    },
    {
      title: 'Khách hàng',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => (
        <span className="font-bold">{formatPrice(amount)}</span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig: Record<string, { color: string; label: string }> =
        {
          completed: { color: 'green', label: 'Hoàn thành' },
          processing: { color: 'blue', label: 'Đang xử lý' },
          onHold: { color: 'orange', label: 'Tạm giữ' },
        }
        const config = statusConfig[status] || { color: 'default', label: status }
        return <Tag color={config.color}>{config.label}</Tag>
      },
    },
    {
      title: 'Ngày',
      dataIndex: 'date',
      key: 'date',
      className: 'text-slate-500',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Total Revenue */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
              <DollarOutlined className="text-xl" />
            </div>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-500">
              +12.5%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">Tổng doanh thu</p>
          <h3 className="mt-1 text-2xl font-bold">3.123.075.000 VNĐ</h3>
        </div>

        {/* Total Orders */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
              <ShoppingCartOutlined className="text-xl" />
            </div>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-500">
              +8.2%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">Tổng đơn hàng</p>
          <h3 className="mt-1 text-2xl font-bold">1.240</h3>
        </div>

        {/* Avg Order Value */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
              <RiseOutlined className="text-xl" />
            </div>
            <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-500">
              -2.4%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Giá trị đơn hàng trung bình
          </p>
          <h3 className="mt-1 text-2xl font-bold">2.511.250 VNĐ</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h4 className="text-lg font-bold">Xu hướng bán hàng</h4>
              <p className="text-sm text-slate-500">
                Phân tích hiệu suất theo tháng
              </p>
            </div>
            <Select
              defaultValue="6months"
              className="w-40"
              options={[
                { value: '6months', label: '6 tháng qua' },
                { value: '1year', label: '1 năm qua' },
              ]}
            />
          </div>
          <div className="flex h-64 items-end justify-between gap-2 pt-4">
            {[
              { month: 'Th1', height: '40%' },
              { month: 'Th2', height: '60%' },
              { month: 'Th3', height: '55%' },
              { month: 'Th4', height: '85%', highlight: true },
              { month: 'Th5', height: '70%' },
              { month: 'Th6', height: '90%' },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative w-full rounded-t-lg bg-slate-100"
                style={{ height: item.height }}
              >
                <div
                  className={`absolute inset-x-0 bottom-0 rounded-t-lg transition-all ${item.highlight
                    ? 'bg-primary group-hover:bg-blue-700'
                    : 'bg-primary/20 group-hover:bg-primary/30'
                    }`}
                  style={{ height: '100%' }}
                />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-400">
                  {item.month}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
              <div className="h-10 w-1.5 rounded-full bg-primary"></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-tight text-slate-500">
                  Danh mục bán chạy
                </p>
                <p className="font-semibold">Đèn bàn • Ổ cắm • Đèn ngủ</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
              <div className="h-10 w-1.5 rounded-full bg-emerald-500"></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-tight text-slate-500">
                  Tỷ lệ chuyển đổi
                </p>
                <p className="font-semibold">3.45%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="font-bold">Cảnh báo tồn kho thấp</h4>
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-500">
                3 Sản phẩm
              </span>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: 'lightbulb',
                  name: 'Đèn sạc LED 20W đa năng',
                  stock: 'Còn 5 sản phẩm',
                },
                {
                  icon: 'power',
                  name: 'Ổ cắm điện 3 lỗ kèm công tắc',
                  stock: 'Còn 3 sản phẩm',
                },
                {
                  icon: 'desk',
                  name: 'Đèn bàn chống cận LED',
                  stock: 'Còn 4 sản phẩm',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                    <span className="material-symbols-outlined text-sm text-slate-400">
                      {item.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.stock}</p>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">
                    Nhập kho
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="mb-4 font-bold">Hoạt động gần đây</h4>
            <div className="relative space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
              {[
                {
                  color: 'bg-green-500',
                  title: 'Đơn hàng #8492 đã xử lý',
                  time: '2 phút trước',
                },
                {
                  color: 'bg-blue-500',
                  title: 'Khách hàng mới đăng ký',
                  time: '1 giờ trước',
                },
                {
                  color: 'bg-amber-500',
                  title: 'Thanh toán đang chờ #8490',
                  time: '3 giờ trước',
                },
              ].map((activity, index) => (
                <div key={index} className="relative pl-8">
                  <span
                    className={`absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-white ${activity.color}`}
                  ></span>
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <h4 className="font-bold">Đơn hàng gần đây</h4>
          <Button type="link" className="font-bold text-primary">
            Xem tất cả
          </Button>
        </div>
        <Table
          columns={columns}
          dataSource={recentOrders}
          pagination={false}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-bold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-tbody>tr:hover]:bg-slate-50"
        />
      </div>
    </div>
  )
}

export default AdminDashboard
