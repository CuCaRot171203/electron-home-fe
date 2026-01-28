import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import { DeleteOutlined, PlusOutlined, MinusOutlined } from '@ant-design/icons'

/*
 * Trang giỏ hàng hiển thị danh sách sản phẩm, summary và sản phẩm gợi ý
 */
function CartPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      brand: 'Rạng Đông',
      name: 'Đèn sạc LED 20W đa năng',
      model: 'Mẫu: RD RL-22.LED',
      price: 299000,
      quantity: 1,
      image:
        'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
    },
    {
      id: 2,
      brand: 'COMET',
      name: 'Ổ cắm điện 3 lỗ kèm công tắc',
      model: 'Dây 3m, có cổng USB',
      price: 69000,
      quantity: 2,
      image:
        'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
    },
    {
      id: 3,
      brand: 'SUNHOUSE',
      name: 'Ấm siêu tốc inox 1.8L',
      model: 'Dung tích: 1.8L • Inox 2 lớp',
      price: 249000,
      quantity: 1,
      image:
        'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/Apro/Apro_product_33439/am-sieu-toc-inox-2-lop-sunhouse-shd1355-18-lit-main-324633.png',
    },
  ])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price)
  }

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems((items) =>
      items.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const removeItem = (itemId: number) => {
    setCartItems((items) => items.filter((item) => item.id !== itemId))
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shipping = 0 // Free
  const tax = 0
  const total = subtotal + shipping + tax

  const frequentlyBought = [
    {
      id: 101,
      name: 'Đèn ngủ cảm biến ánh sáng',
      price: 119000,
      image:
        'https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg',
    },
    {
      id: 102,
      name: 'Quạt cầm tay mini sạc USB',
      price: 129000,
      image:
        'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhedw3p3b46rec',
    },
    {
      id: 103,
      name: 'Vợt muỗi kiêm đèn bắt muỗi',
      price: 159000,
      image: 'https://tongkhoxiaomi.com/wp-content/images/2-6.jpg',
    },
    {
      id: 104,
      name: 'Đèn pin sạc siêu sáng',
      price: 89000,
      image: 'https://stacom.vn/wp-content/uploads/2022/04/CRT344.jpg',
    },
  ]

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 lg:px-10">
      {/* Header Section */}
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-black tracking-tight">
          Tổng quan giỏ hàng
        </h1>
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/products"
            className="group flex items-center gap-1 text-slate-500 transition-colors hover:text-primary"
          >
            <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">
              arrow_back
            </span>
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-6 sm:flex-row">
                {/* Product Image */}
                <div className="h-32 w-full flex-shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:w-32">
                  <img
                    alt={item.name}
                    className="h-full w-full object-cover"
                    src={item.image}
                  />
                </div>

                {/* Product Info */}
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase text-slate-500">
                        {item.brand}
                      </p>
                      <h3 className="text-lg font-bold">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.model}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-slate-400 transition-colors hover:text-red-500"
                      aria-label="Xóa sản phẩm khỏi giỏ hàng"
                      title="Xóa sản phẩm"
                    >
                      <DeleteOutlined />
                    </button>
                  </div>

                  {/* Quantity & Price */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center overflow-hidden rounded-lg border border-slate-200">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50"
                        aria-label="Giảm số lượng"
                        title="Giảm số lượng"
                      >
                        <MinusOutlined className="text-sm" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50"
                        aria-label="Tăng số lượng"
                        title="Tăng số lượng"
                      >
                        <PlusOutlined className="text-sm" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-primary">
                        {formatPrice(item.price * item.quantity)} VNĐ
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Sidebar */}
        <aside className="w-full lg:w-[380px]">
          <div className="sticky top-24 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">Tóm tắt</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-slate-600">
                <span>Tạm tính</span>
                <span className="font-semibold text-[#111418]">
                  {formatPrice(subtotal)} VNĐ
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Vận chuyển</span>
                <span className="font-semibold text-green-600">Miễn phí</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Thuế ước tính</span>
                <span className="font-semibold text-[#111418]">
                  {formatPrice(tax)} VNĐ
                </span>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <div className="mb-8 flex items-end justify-between">
                  <span className="text-lg font-bold">Tổng tiền</span>
                  <span className="text-2xl font-black text-primary">
                    {formatPrice(total)} VNĐ
                  </span>
                </div>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate(`/carts/${id}/payment`)}
                  className="mb-4 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-primary text-lg font-bold shadow-lg shadow-primary/20 transition-shadow hover:bg-blue-600"
                  icon={
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  }
                >
                  Tiến hành thanh toán
                </Button>
                <div className="flex items-center justify-center gap-4 py-2 opacity-50 grayscale">
                  <span className="material-symbols-outlined">credit_card</span>
                  <span className="material-symbols-outlined">payments</span>
                  <span className="material-symbols-outlined">
                    account_balance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Frequently Bought Together */}
      <section className="mt-20">
        <h2 className="mb-8 text-xl font-bold">Thường mua cùng nhau</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {frequentlyBought.map((product) => (
            <div
              key={product.id}
              className="group rounded-xl border border-slate-100 bg-white p-4 transition-all hover:shadow-lg"
            >
              <div className="mb-4 h-40 overflow-hidden rounded-lg bg-slate-100">
                <img
                  alt={product.name}
                  className="h-full w-full object-cover"
                  src={product.image}
                />
              </div>
              <h4 className="mb-1 text-sm font-bold">{product.name}</h4>
              <p className="font-black text-primary">
                {formatPrice(product.price)} VNĐ
              </p>
              <Button
                className="mt-3 w-full border border-primary text-primary hover:bg-primary hover:text-white"
                size="small"
              >
                Thêm vào giỏ
              </Button>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default CartPage
