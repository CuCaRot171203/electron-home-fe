import { Link, useParams } from 'react-router-dom'
import { Button, Tag, Image } from 'antd'
import { DownloadOutlined, ArrowLeftOutlined } from '@ant-design/icons'

/*
 * Trang xem chi tiết đơn hàng của khách hàng
 */
function ViewOrderDetailPage() {
  const { id } = useParams()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price)
  }

  // Dữ liệu đơn hàng (tạm thời, sau này lấy từ API)
  const orderData = {
    orderId: 'EH-8492031-2024',
    orderDate: '20 tháng 10, 2024',
    status: 'ĐANG XỬ LÝ',
    shipping: {
      name: 'Nguyễn Văn A',
      phone: '+84 (555) 123-4567',
      address: {
        street: '123 Đường ABC, Phường XYZ',
        district: 'Quận 1',
        city: 'Thành phố Hồ Chí Minh',
        postalCode: '70000',
        country: 'Việt Nam',
      },
    },
    payment: {
      method: 'Thanh toán qua QR Code',
      status: 'verified',
    },
    items: [
      {
        id: 1,
        name: 'Đèn sạc LED 20W đa năng (Rạng Đông)',
        details: 'Mẫu: RD RL-22.LED | Công suất: 20W',
        quantity: 1,
        price: 299000,
        image:
          'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
      },
      {
        id: 2,
        name: 'Ổ cắm điện 3 lỗ kèm công tắc (COMET)',
        details: 'Dây 3m | Có cổng USB | Công tắc riêng',
        quantity: 2,
        price: 69000,
        image:
          'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
      },
      {
        id: 3,
        name: 'Ấm siêu tốc inox 1.8L (SUNHOUSE)',
        details: 'Dung tích: 1.8L | Inox 2 lớp | Tự ngắt khi sôi',
        quantity: 1,
        price: 249000,
        image:
          'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
      },
    ],
  }

  const subtotal = orderData.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const shippingFee = 0
  const tax = 0
  const total = subtotal + shippingFee + tax

  const timelineSteps = [
    {
      step: 1,
      title: 'Đặt hàng',
      date: '20 tháng 10, 10:24',
      status: 'completed',
    },
    {
      step: 2,
      title: 'Xác nhận',
      date: '20 tháng 10, 10:30',
      status: 'completed',
    },
    {
      step: 3,
      title: 'Đang xử lý',
      date: 'Đang tiến hành',
      status: 'active',
    },
    {
      step: 4,
      title: 'Vận chuyển',
      date: 'Chờ xử lý',
      status: 'pending',
    },
    {
      step: 5,
      title: 'Đã giao hàng',
      date: 'Dự kiến 24 tháng 10',
      status: 'pending',
    },
  ]

  return (
    <main className="max-w-[1000px] mx-auto px-4 lg:px-10 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link
          to={`/carts/${id}/payment/success`}
          className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-4 group"
        >
          <ArrowLeftOutlined className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Quay lại đơn hàng của tôi</span>
        </Link>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-3xl font-black tracking-tight">Chi tiết đơn hàng</h1>
          <div className="flex items-center gap-3">
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              className="px-6 h-11 bg-primary text-white rounded-lg font-bold text-sm hover:bg-blue-600 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              Tải hóa đơn
            </Button>
          </div>
        </div>
      </div>

      {/* Order Status Tracker */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8">
        <div className="flex flex-wrap md:flex-nowrap justify-between gap-4">
          {timelineSteps.map((step, index) => {
            const isCompleted = step.status === 'completed'
            const isActive = step.status === 'active'

            return (
              <div key={step.step} className="flex items-center flex-1 min-w-[100px]">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 ${isCompleted
                      ? 'bg-primary text-white'
                      : isActive
                        ? 'border-2 border-primary bg-white flex items-center justify-center'
                        : 'bg-slate-100 text-slate-400'
                      }`}
                  >
                    {isCompleted ? (
                      <span className="material-symbols-outlined text-lg font-bold">
                        check
                      </span>
                    ) : isActive ? (
                      <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                    ) : (
                      <span className="material-symbols-outlined text-lg font-bold">
                        {step.step === 4 ? 'local_shipping' : 'inventory_2'}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs font-bold text-center ${isCompleted || isActive ? 'text-primary' : 'text-slate-400'
                      }`}
                  >
                    {step.title}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1">{step.date}</span>
                </div>
                {index < timelineSteps.length - 1 && (
                  <div
                    className={`hidden md:block h-0.5 flex-grow mx-2.5 mt-3 ${isCompleted || isActive ? 'bg-primary' : 'bg-slate-200'
                      }`}
                  ></div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Order Summary & Shipping Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm h-full">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">
                  receipt_long
                </span>
                <h3 className="font-bold">Tóm tắt đơn hàng</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Mã đơn hàng</span>
                  <span className="font-bold">#{orderData.orderId}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Ngày đặt hàng</span>
                  <span className="font-bold">{orderData.orderDate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Trạng thái</span>
                  <Tag color="blue" className="text-[10px] font-bold uppercase">
                    {orderData.status}
                  </Tag>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <span className="font-bold">Tổng tiền</span>
                  <span className="text-xl font-black text-primary">
                    {formatPrice(total)} VNĐ
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm h-full">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">
                  local_shipping
                </span>
                <h3 className="font-bold">Thông tin giao hàng</h3>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-slate-500 mb-1">Tên người nhận</p>
                  <p className="font-bold">{orderData.shipping.name}</p>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">Số điện thoại</p>
                  <p className="font-bold">{orderData.shipping.phone}</p>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">Địa chỉ giao hàng</p>
                  <p className="font-medium text-slate-700 leading-relaxed">
                    {orderData.shipping.address.street}
                    <br />
                    {orderData.shipping.address.district}, {orderData.shipping.address.city}
                    <br />
                    {orderData.shipping.address.postalCode}
                    <br />
                    {orderData.shipping.address.country}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Items Ordered */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">inventory</span>
                <h3 className="font-bold">Sản phẩm đã đặt</h3>
              </div>
              <span className="text-sm font-medium text-slate-500">
                {orderData.items.length} Sản phẩm
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {orderData.items.map((item) => (
                <div
                  key={item.id}
                  className="p-8 flex flex-col sm:flex-row items-center gap-6"
                >
                  <div className="w-24 h-24 rounded-2xl bg-[#f0f2f4] flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      preview={false}
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                    <p className="text-slate-500 text-sm mb-2">{item.details}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <span className="text-sm px-2 py-0.5 bg-slate-100 rounded font-medium text-slate-600">
                        SL: {item.quantity}
                      </span>
                      <span className="font-bold text-primary">
                        {formatPrice(item.price)} VNĐ
                      </span>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-slate-400 mb-1">Tổng phụ</p>
                    <p className="font-black text-lg">
                      {formatPrice(item.price * item.quantity)} VNĐ
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Payment Info */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">payments</span>
              <h3 className="font-bold">Thông tin thanh toán</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">qr_code_2</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Phương thức
                  </p>
                  <p className="font-bold text-sm">{orderData.payment.method}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Tạm tính</span>
                  <span className="font-medium">
                    {formatPrice(subtotal)} VNĐ
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Vận chuyển</span>
                  <span className="font-medium text-green-600">Miễn phí</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Thuế</span>
                  <span className="font-medium">
                    {formatPrice(tax)} VNĐ
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 font-bold text-sm">
                  <span>Tổng</span>
                  <span className="text-primary">
                    {formatPrice(total)} VNĐ
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                <span className="text-xs font-bold">Thanh toán đã được xác minh thành công</span>
              </div>
            </div>
          </div>

          {/* Need Help */}
          <div className="bg-primary rounded-3xl p-8 text-white shadow-lg shadow-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-3xl">help_center</span>
              <h3 className="font-bold text-xl">Cần hỗ trợ?</h3>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              Nếu bạn có bất kỳ câu hỏi nào về đơn hàng hoặc cần hỗ trợ, đội ngũ hỗ trợ
              của chúng tôi luôn sẵn sàng 24/7.
            </p>
            <div className="space-y-3">
              <Link
                to="/support"
                className="flex items-center gap-3 w-full bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-xl"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span className="font-bold text-sm">Hỗ trợ trò chuyện trực tiếp</span>
              </Link>
              <Link
                to="/support"
                className="flex items-center gap-3 w-full bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-xl"
              >
                <span className="material-symbols-outlined text-lg">mail</span>
                <span className="font-bold text-sm">Liên hệ qua Email</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Return & Warranty Policy Link */}
      <div className="mt-12 text-center">
        <Link
          to="/support"
          className="text-slate-500 hover:text-primary font-medium text-sm flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">description</span>
          Đọc chính sách Đổi trả &amp; Bảo hành của chúng tôi
        </Link>
      </div>
    </main>
  )
}

export default ViewOrderDetailPage
