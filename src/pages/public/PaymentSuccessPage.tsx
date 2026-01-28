import { Link, useParams } from 'react-router-dom'
import { Button } from 'antd'

/*
 * Trang hiển thị kết quả thanh toán thành công
 */
function PaymentSuccessPage() {
  const { id } = useParams()

  // Dữ liệu đơn hàng (tạm thời, sau này lấy từ API)
  const orderData = {
    orderId: 'EH-8492031-2024',
    estimatedArrival: 'Thứ Năm, 24 tháng 10',
    deliveryAddress: {
      name: 'Nguyễn Văn A',
      street: '123 Đường ABC, Phường XYZ',
      district: 'Quận 1',
      city: 'Thành phố Hồ Chí Minh',
      postalCode: '70000',
      country: 'Việt Nam',
    },
    email: 'nguyenvana@example.com',
  }

  return (
    <main className="max-w-[800px] mx-auto px-4 lg:px-10 py-16">
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50 text-center">
        {/* Success Icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-6xl font-bold">
              check_circle
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
          Thanh toán thành công!
        </h1>
        <p className="text-slate-500 text-lg mb-10">
          Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đã được đặt và đang được xử
          lý.
        </p>

        {/* Order Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left border-t border-b border-slate-100 py-10 mb-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                Xác nhận đơn hàng
              </h3>
              <p className="text-lg font-bold">#{orderData.orderId}</p>
            </div>
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                Dự kiến giao hàng
              </h3>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  local_shipping
                </span>
                <p className="text-lg font-bold">{orderData.estimatedArrival}</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                Địa chỉ giao hàng
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {orderData.deliveryAddress.name}
                <br />
                {orderData.deliveryAddress.street}
                <br />
                {orderData.deliveryAddress.district}, {orderData.deliveryAddress.city}
                <br />
                {orderData.deliveryAddress.postalCode}
                <br />
                {orderData.deliveryAddress.country}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={`/carts/${id}/view-order-detail`}>
            <Button
              type="primary"
              size="large"
              className="px-8 h-14 bg-primary text-white rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 min-w-[220px]"
            >
              <span className="material-symbols-outlined">receipt_long</span>
              Xem chi tiết đơn hàng
            </Button>
          </Link>
          <Link to="/">
            <Button
              size="large"
              className="px-8 h-14 bg-slate-100 text-slate-700 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2 min-w-[220px]"
            >
              Tiếp tục mua sắm
            </Button>
          </Link>
        </div>

        {/* Email Confirmation */}
        <p className="mt-12 text-sm text-slate-400 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-base">mail</span>
          Email xác nhận đã được gửi đến {orderData.email}
        </p>
      </div>
    </main>
  )
}

export default PaymentSuccessPage
