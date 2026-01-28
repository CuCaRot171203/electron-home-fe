import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button, Table, Tag, Select, Input, Avatar, Image } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PrinterOutlined, ArrowLeftOutlined } from '@ant-design/icons'

const { TextArea } = Input

/*
 * Trang chi tiết đơn hàng cho admin với timeline, thông tin đơn hàng và sản phẩm
 */
function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [orderStatus, setOrderStatus] = useState('processing')
  const [internalNote, setInternalNote] = useState('')

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  // Mock order data - trong thực tế sẽ fetch từ API dựa trên id
  const orderData = {
    orderId: `ORD-${id}`,
    orderDate: '12 tháng 10, 2023, 10:30',
    channel: 'Cửa hàng trực tuyến',
    customer: {
      name: 'Nguyễn Văn An',
      email: 'nguyenvanan@example.com',
      phone: '+84 (555) 012-3456',
      avatar: 'NV',
      shippingAddress: `842 Đường Thương Mại,
Quận Trung Tâm, Suite 400
Hà Nội, 100000, Việt Nam`,
    },
    products: [
      {
        key: '1',
        name: 'Đèn sạc LED 20W đa năng (Rạng Đông)',
        sku: 'LED-RD-20W',
        image:
          'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
        price: 299000,
        quantity: 1,
        total: 299000,
      },
      {
        key: '2',
        name: 'Ổ cắm điện 3 lỗ kèm công tắc (COMET)',
        sku: 'OC-COM-4L-USB',
        image:
          'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
        price: 69000,
        quantity: 2,
        total: 138000,
      },
      {
        key: '3',
        name: 'Ấm siêu tốc inox 1.8L (SUNHOUSE)',
        sku: 'AM-SH-18L',
        image:
          'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
        price: 249000,
        quantity: 1,
        total: 249000,
      },
    ],
    payment: {
      method: 'Thanh toán qua QR Code',
      transactionId: 'TXN_QR_882190',
      status: 'paid',
    },
    summary: {
      subtotal: 686000,
      shipping: 0,
      tax: 0,
      total: 686000,
    },
  }

  const timelineSteps = [
    {
      step: 1,
      title: 'Xác nhận đơn hàng',
      date: '12 tháng 10, 10:30',
      status: 'completed',
      icon: 'check',
    },
    {
      step: 2,
      title: 'Đang xử lý',
      date: 'Đang tiến hành',
      status: 'active',
      icon: '2',
    },
    {
      step: 3,
      title: 'Đã vận chuyển',
      date: 'Chờ xử lý',
      status: 'pending',
      icon: '3',
    },
    {
      step: 4,
      title: 'Đã giao hàng',
      date: 'Chờ xử lý',
      status: 'pending',
      icon: '4',
    },
  ]

  const productColumns: ColumnsType<typeof orderData.products[0]> = [
    {
      title: 'Sản phẩm',
      dataIndex: 'name',
      key: 'product',
      render: (name: string, record) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded bg-slate-100 overflow-hidden">
            <Image
              src={record.image}
              alt={name}
              className="w-full h-full object-cover"
              preview={false}
            />
          </div>
          <div>
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-[10px] text-slate-500">{record.sku}</p>
          </div>
        </div>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => (
        <span className="text-sm">{formatPrice(price)}</span>
      ),
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (qty: number) => <span className="text-sm">{qty}</span>,
    },
    {
      title: 'Tổng',
      dataIndex: 'total',
      key: 'total',
      align: 'right',
      render: (total: number) => (
        <span className="text-sm font-semibold">{formatPrice(total)}</span>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <div>
        <Link
          to="/admin/orders"
          className="text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit"
        >
          <ArrowLeftOutlined />
          <span className="text-sm font-medium">Quay lại đơn hàng</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Chi tiết đơn hàng: #{orderData.orderId}
        </h2>
        <div className="flex items-center gap-3">
          <Button
            icon={<PrinterOutlined />}
            className="border-slate-200 hover:bg-slate-50 font-semibold"
          >
            In hóa đơn
          </Button>
          <Select
            value={orderStatus}
            onChange={setOrderStatus}
            className="w-48 [&_.ant-select-selector]:bg-primary [&_.ant-select-selector]:border-none [&_.ant-select-selector]:text-white [&_.ant-select-selector]:font-semibold [&_.ant-select-selector]:rounded-lg"
            suffixIcon={
              <span className="material-symbols-outlined text-white text-xl">
                expand_more
              </span>
            }
            options={[
              { value: 'processing', label: 'Trạng thái: Đang xử lý' },
              { value: 'shipped', label: 'Trạng thái: Đã vận chuyển' },
              { value: 'delivered', label: 'Trạng thái: Đã giao hàng' },
              { value: 'cancelled', label: 'Trạng thái: Đã hủy' },
            ]}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-10 max-w-5xl mx-auto">
        <div className="flex items-center justify-between w-full relative">
          {/* Progress Line - Dynamic colors based on completion */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2 -z-0 flex">
            {timelineSteps.map((step, index) => {
              if (index === timelineSteps.length - 1) return null
              // Line segment is blue if current step is completed
              const isCompleted = step.status === 'completed'
              
              return (
                <div
                  key={`line-${index}`}
                  className={`flex-1 h-full ${
                    isCompleted ? 'bg-primary' : 'bg-slate-200'
                  }`}
                />
              )
            })}
          </div>
          
          {timelineSteps.map((step, index) => {
            const isCompleted = step.status === 'completed'
            const isActive = step.status === 'active'
            const isDone = isCompleted || isActive
            
            return (
              <div
                key={step.step}
                className="relative z-10 flex flex-col items-center flex-1"
              >
                <div
                  className={`size-8 rounded-full flex items-center justify-center font-semibold text-sm ring-4 ring-white ${
                    isDone
                      ? 'bg-primary text-white'
                      : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    step.step
                  )}
                </div>
                <p
                  className={`text-xs font-semibold mt-2 ${
                    isDone ? 'text-primary' : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-[10px] text-slate-400">{step.date}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Left Column */}
        <div className="col-span-1 space-y-6">
          {/* Order Info */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">info</span>
              Thông tin đơn hàng
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Mã đơn hàng</span>
                <span className="text-sm font-semibold">#{orderData.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Ngày đặt hàng</span>
                <span className="text-sm font-semibold">{orderData.orderDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Kênh</span>
                <Tag className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 uppercase border-0">
                  {orderData.channel}
                </Tag>
              </div>
            </div>
          </section>

          {/* Customer Details */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">person</span>
              Thông tin khách hàng
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <Avatar
                size={40}
                className="bg-slate-100 text-primary font-semibold"
              >
                {orderData.customer.avatar}
              </Avatar>
              <div>
                <p className="text-sm font-semibold">{orderData.customer.name}</p>
                <p className="text-xs text-slate-500">{orderData.customer.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1">
                  Số điện thoại
                </p>
                <p className="text-sm">{orderData.customer.phone}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1">
                  Địa chỉ giao hàng
                </p>
                <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {orderData.customer.shippingAddress}
                </p>
              </div>
            </div>
          </section>

          {/* Internal Notes */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">sticky_note_2</span>
              Ghi chú nội bộ
            </h3>
            <TextArea
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              placeholder="Thêm ghi chú cho nhân viên..."
              rows={6}
              className="mb-3"
            />
            <Button
              type="primary"
              className="w-full text-xs font-semibold bg-primary/5 text-primary hover:bg-primary/10 border-0"
            >
              Lưu ghi chú
            </Button>
          </section>
        </div>

        {/* Right Column */}
        <div className="col-span-2 space-y-6">
          {/* Product List */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">shopping_bag</span>
                Danh sách sản phẩm
              </h3>
            </div>
            <Table
              columns={productColumns}
              dataSource={orderData.products}
              pagination={false}
              className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-[10px] [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-semibold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-thead>tr>th]:px-6 [&_.ant-table-thead>tr>th]:py-4 [&_.ant-table-tbody>tr>td]:px-6 [&_.ant-table-tbody>tr>td]:py-4"
            />
          </section>

          {/* Payment Info & Order Summary */}
          <section className="grid grid-cols-2 gap-6">
            {/* Payment Info */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">payments</span>
                Thông tin thanh toán
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-500">
                    credit_card
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    {orderData.payment.method}
                  </p>
                  <p className="text-xs text-slate-500">
                    Mã giao dịch: {orderData.payment.transactionId}
                  </p>
                </div>
              </div>
              <Tag
                color="green"
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
              >
                <span className="size-1.5 rounded-full bg-green-500 inline-block mr-1"></span>
                Đã thanh toán đầy đủ
              </Tag>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tạm tính</span>
                  <span>{formatPrice(orderData.summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Vận chuyển</span>
                  <span>{formatPrice(orderData.summary.shipping)}</span>
                </div>
                <div className="flex justify-between text-sm border-b border-slate-100 pb-3">
                  <span className="text-slate-500">Thuế (8%)</span>
                  <span>{formatPrice(orderData.summary.tax)}</span>
                </div>
                <div className="flex justify-between items-end pt-1">
                  <span className="text-base font-semibold">Tổng cộng</span>
                  <span className="text-2xl font-semibold text-primary">
                    {formatPrice(orderData.summary.total)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminOrderDetailPage
