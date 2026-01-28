import { Link, useLocation } from 'react-router-dom'
import { Button } from 'antd'

/*
 * Trang xem thông tin profile của người dùng với sidebar navigation
 */
function MyProfilePage() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  const menuItems = [
    {
      path: '/my-profile',
      label: 'Thông tin cá nhân',
      icon: 'person_outline',
    },
    {
      path: '/my-orders',
      label: 'Đơn hàng của tôi',
      icon: 'package_2',
    },
    {
      path: '/wishlist',
      label: 'Yêu thích',
      icon: 'done_outline',
    },
    {
      path: '/change-password',
      label: 'Đổi mật khẩu',
      icon: 'lock_reset',
    },
    {
      path: '/addresses',
      label: 'Địa chỉ',
      icon: 'location_on',
    },
  ]

  return (
    <div className="max-w-[1200px] mx-auto py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
            {/* User Info */}
            <div className="flex items-center gap-3 px-4 py-6 border-b border-slate-50 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Alex Johnson</h4>
                <p className="text-xs text-slate-500">Khách hàng</p>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex flex-col gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {item.icon}
                  </span>
                  <span
                    className={`text-sm ${
                      isActive(item.path) ? 'font-bold' : 'font-semibold'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}

              {/* Logout */}
              <div className="mt-4 pt-4 border-t border-slate-50">
                <button className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
                  <span className="material-symbols-outlined text-xl">
                    logout
                  </span>
                  <span className="text-sm font-semibold">Đăng xuất</span>
                </button>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 lg:p-10">
              {/* Header Section */}
              <div className="mb-10 flex flex-col md:flex-row md:items-end gap-6">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border-2 border-slate-50">
                    <span className="material-symbols-outlined text-5xl">
                      person
                    </span>
                  </div>
                  <button
                    aria-label="Đổi ảnh đại diện"
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg font-bold">
                      photo_camera
                    </span>
                  </button>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-black mb-2 tracking-tight">
                    Thông tin cá nhân
                  </h1>
                  <p className="text-slate-500 text-sm">
                    Xem và quản lý thông tin cá nhân và địa chỉ giao hàng mặc
                    định của bạn.
                  </p>
                </div>
              </div>

              {/* Profile Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Họ và tên
                  </label>
                  <p className="text-base font-semibold text-slate-800 py-3 px-4 bg-slate-50 rounded-lg border border-slate-100">
                    Alex Johnson
                  </p>
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Địa chỉ email
                  </label>
                  <p className="text-base font-semibold text-slate-800 py-3 px-4 bg-slate-50 rounded-lg border border-slate-100">
                    alex.johnson@example.com
                  </p>
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Số điện thoại
                  </label>
                  <p className="text-base font-semibold text-slate-800 py-3 px-4 bg-slate-50 rounded-lg border border-slate-100">
                    +1 (555) 000-1234
                  </p>
                </div>

                {/* Account Type */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Loại tài khoản
                  </label>
                  <p className="text-base font-semibold text-slate-800 py-3 px-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Khách hàng tiêu chuẩn
                  </p>
                </div>

                {/* Default Shipping Address */}
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Địa chỉ giao hàng mặc định
                  </label>
                  <div className="text-base font-semibold text-slate-800 py-4 px-4 bg-slate-50 rounded-lg border border-slate-100">
                    123 Appliance Way, Suite 400
                    <br />
                    Silicon Valley, CA 94025
                    <br />
                    United States
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 pt-8 border-t border-slate-50 flex flex-col sm:flex-row gap-4">
                <Button
                  type="primary"
                  size="large"
                  icon={
                    <span className="material-symbols-outlined text-lg">
                      edit
                    </span>
                  }
                  className="h-12 px-8 font-bold shadow-lg shadow-primary/20"
                >
                  Chỉnh sửa hồ sơ
                </Button>
                <Button
                  size="large"
                  className="h-12 px-8 font-bold border-slate-200"
                >
                  Quản lý địa chỉ
                </Button>
              </div>
            </div>
          </div>

          {/* Privacy Protection Section */}
          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100 flex gap-4 items-start">
            <span className="material-symbols-outlined text-primary">
              verified_user
            </span>
            <div>
              <h5 className="font-bold text-sm text-slate-800 mb-1">
                Bảo mật thông tin
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dữ liệu cá nhân của bạn được mã hóa và bảo mật. Chúng tôi chỉ
                sử dụng thông tin của bạn để cung cấp trải nghiệm mua sắm tốt
                nhất và để thực hiện đơn hàng của bạn. Để biết thêm chi tiết,
                xem{' '}
                <a
                  href="#"
                  className="text-primary hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  Chính sách bảo mật
                </a>{' '}
                của chúng tôi.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MyProfilePage
