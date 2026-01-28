import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Button, Radio, Modal } from 'antd'
import { LockOutlined, ArrowLeftOutlined } from '@ant-design/icons'

/*
 * Trang thanh toán với các phương thức thanh toán và order summary
 */
function PaymentPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('qr')
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false)

  // Dữ liệu đơn hàng (tạm thời, sau này lấy từ API)
  const orderData = {
    items: [
      {
        id: 1,
        name: 'Đèn sạc LED 20W đa năng (Rạng Đông)',
        price: 299000,
        quantity: 1,
        image:
          'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
      },
      {
        id: 2,
        name: 'Ổ cắm điện 3 lỗ kèm công tắc (COMET)',
        price: 69000,
        quantity: 2,
        image:
          'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
      },
      {
        id: 3,
        name: 'Ấm siêu tốc inox 1.8L (SUNHOUSE)',
        price: 249000,
        quantity: 1,
        image:
          'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
      },
    ],
  }

  const subtotal = orderData.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const deliveryFee = 0
  const total = subtotal + deliveryFee

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price)
  }

  const handleConfirmPayment = () => {
    setIsConfirmModalVisible(true)
  }

  const handleModalOk = () => {
    setIsConfirmModalVisible(false)
    navigate(`/carts/${id}/payment/success`)
  }

  const handleModalCancel = () => {
    setIsConfirmModalVisible(false)
  }

  return (
    <main className="max-w-[1200px] mx-auto px-4 lg:px-10 py-10">
      {/* Progress Indicator */}
      <div className="mb-8 flex items-center justify-end">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
            1
          </span>
          <span>Giỏ hàng</span>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-xs">
            2
          </span>
          <span className="text-primary font-bold">Thanh toán</span>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs text-slate-400">
            3
          </span>
          <span className="text-slate-400">Hoàn thành</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-black tracking-tight">
          Lựa chọn phương thức thanh toán
        </h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          Thanh toán an toàn và được mã hóa
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Payment Methods */}
        <div className="flex-1 space-y-6">
          {/* QR Code Payment */}
          <div className="bg-white rounded-xl p-6 border-2 border-primary shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-6 items-center">
                <Radio
                  checked={paymentMethod === 'qr'}
                  onChange={() => setPaymentMethod('qr')}
                  className="[&_.ant-radio-inner]:border-slate-300 [&_.ant-radio-checked_.ant-radio-inner]:border-primary [&_.ant-radio-checked_.ant-radio-inner]:bg-primary"
                />
              </div>
              <div className="flex-1">
                <label
                  className="flex flex-col cursor-pointer"
                  onClick={() => setPaymentMethod('qr')}
                >
                  <span className="text-lg font-bold">
                    Thanh toán qua QR Code
                  </span>
                  <span className="text-sm text-slate-500 mt-1">
                    Quét mã QR ngân hàng để thanh toán ngay từ ứng dụng di động
                    của bạn.
                  </span>
                </label>
                <div className="mt-8 flex flex-col md:flex-row items-center gap-8 p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="w-48 h-48 bg-white p-2 rounded-lg shadow-inner border border-slate-200">
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center relative overflow-hidden group">
                      <span className="material-symbols-outlined text-6xl text-slate-300">
                        qr_code_2
                      </span>
                      <div className="absolute inset-0 border-2 border-primary/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <h4 className="font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">
                        info
                      </span>
                      Cách thanh toán
                    </h4>
                    <ol className="text-sm text-slate-600 space-y-3 list-decimal list-inside">
                      <li>
                        Mở ứng dụng ngân hàng hoặc ví điện tử ưa thích của bạn
                      </li>
                      <li>Chọn 'Quét QR' hoặc 'Thanh toán qua QR'</li>
                      <li>Quét mã QR hiển thị bên trái</li>
                      <li>
                        Xác nhận số tiền thanh toán:{' '}
                        <span className="font-bold text-[#111418]">
                          {formatPrice(total)} VNĐ
                        </span>
                      </li>
                      <li>Thanh toán của bạn sẽ được xác minh tự động</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COD Payment */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex h-6 items-center">
                <Radio
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="[&_.ant-radio-inner]:border-slate-300 [&_.ant-radio-checked_.ant-radio-inner]:border-primary [&_.ant-radio-checked_.ant-radio-inner]:bg-primary"
                />
              </div>
              <div className="flex-1">
                <label
                  className="flex flex-col cursor-pointer"
                  onClick={() => setPaymentMethod('cod')}
                >
                  <span className="text-lg font-bold">
                    Thanh toán khi nhận hàng (COD)
                  </span>
                  <span className="text-sm text-slate-500 mt-1">
                    Thanh toán bằng tiền mặt khi sản phẩm được giao đến tận cửa
                    nhà bạn.
                  </span>
                </label>
                <div className="mt-4 flex items-start gap-3 p-4 bg-amber-50 text-amber-700 rounded-lg text-sm">
                  <span className="material-symbols-outlined text-xl">
                    local_shipping
                  </span>
                  <p>
                    Một cuộc gọi xác minh bổ sung sẽ được thực hiện trước khi
                    gửi đơn hàng của bạn. Vui lòng đảm bảo có người sẵn sàng
                    nhận và thanh toán cho các sản phẩm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="w-full lg:w-[380px]">
          <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6">Tóm tắt đơn hàng</h2>
            <div className="space-y-4 mb-6">
              {orderData.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded flex-shrink-0 overflow-hidden">
                    <img
                      alt={item.name}
                      className="w-full h-full object-cover"
                      src={item.image}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      SL: {item.quantity} × {formatPrice(item.price)} VNĐ
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Tạm tính</span>
                <span className="font-semibold text-[#111418]">
                  {formatPrice(subtotal)} VNĐ
                </span>
              </div>
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Phí vận chuyển</span>
                <span className="font-semibold text-green-600">Miễn phí</span>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-lg font-bold">Tổng tiền</span>
                  <span className="text-2xl font-black text-primary">
                    {formatPrice(total)} VNĐ
                  </span>
                </div>
                <Button
                  type="primary"
                  size="large"
                  onClick={handleConfirmPayment}
                  className="w-full h-14 bg-primary text-white rounded-lg font-bold text-lg hover:bg-blue-600 transition-shadow shadow-lg shadow-primary/20 flex items-center justify-center gap-2 mb-4"
                  icon={<LockOutlined />}
                >
                  Xác nhận thanh toán
                </Button>
                <p className="text-center text-xs text-slate-400 flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-xs">
                    verified_user
                  </span>
                  Dữ liệu thanh toán của bạn được mã hóa hoàn toàn
                </p>
              </div>
            </div>
          </div>
          <Link
            to={`/carts/${id}`}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors"
          >
            <ArrowLeftOutlined />
            Quay lại giỏ hàng
          </Link>
        </aside>
      </div>

      {/* Confirm Payment Modal */}
      <Modal
        title={
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-2xl">lock</span>
            </div>
            <div>
              <h3 className="text-lg font-bold">Xác nhận thanh toán</h3>
              <p className="text-sm text-slate-500 font-normal">
                Vui lòng xác nhận thông tin thanh toán
              </p>
            </div>
          </div>
        }
        open={isConfirmModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Xác nhận"
        cancelText="Hủy"
        okButtonProps={{
          className: 'bg-primary hover:bg-blue-600',
          size: 'large',
        }}
        cancelButtonProps={{
          size: 'large',
        }}
        width={500}
      >
        <div className="py-4 space-y-4">
          <div className="bg-slate-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Phương thức thanh toán:</span>
              <span className="font-semibold">
                {paymentMethod === 'qr'
                  ? 'Thanh toán qua QR Code'
                  : 'Thanh toán khi nhận hàng (COD)'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Tổng tiền:</span>
              <span className="font-bold text-lg text-primary">
                {formatPrice(total)} VNĐ
              </span>
            </div>
          </div>
          {paymentMethod === 'qr' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <span className="material-symbols-outlined text-base align-middle mr-1">
                  info
                </span>
                Vui lòng quét mã QR và hoàn tất thanh toán trong ứng dụng ngân
                hàng của bạn.
              </p>
            </div>
          )}
          {paymentMethod === 'cod' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-sm text-amber-800">
                <span className="material-symbols-outlined text-base align-middle mr-1">
                  local_shipping
                </span>
                Bạn sẽ thanh toán khi nhận hàng. Vui lòng chuẩn bị đúng số
                tiền.
              </p>
            </div>
          )}
        </div>
      </Modal>
    </main>
  )
}

export default PaymentPage
