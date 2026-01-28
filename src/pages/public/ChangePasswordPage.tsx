import { Input } from 'antd'
import { Link } from 'react-router-dom'

/*
 * Trang đổi mật khẩu cho người dùng (layout public)
 */
function ChangePasswordPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] py-6 lg:py-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full flex-shrink-0 lg:w-64">
          <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-50 px-4 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <h4 className="text-sm font-bold">Alex Johnson</h4>
                <p className="text-xs text-slate-500">Khách hàng</p>
              </div>
            </div>

            <nav className="flex flex-col gap-1">
              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
              >
                <span className="material-symbols-outlined text-xl">
                  person_outline
                </span>
                <span className="text-sm font-semibold">Thông tin cá nhân</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
              >
                <span className="material-symbols-outlined text-xl">package_2</span>
                <span className="text-sm font-semibold">Đơn hàng của tôi</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
              >
                <span className="material-symbols-outlined text-xl">
                  done_outline
                </span>
                <span className="text-sm font-semibold">Danh sách yêu thích</span>
              </a>

              <Link
                to="/change-password"
                className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-xl">lock_reset</span>
                <span className="text-sm font-bold">Đổi mật khẩu</span>
              </Link>

              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
              >
                <span className="material-symbols-outlined text-xl">
                  location_on
                </span>
                <span className="text-sm font-semibold">Địa chỉ</span>
              </a>

              <div className="mt-4 border-t border-slate-50 pt-4">
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-red-500 transition-colors hover:bg-red-50"
                >
                  <span className="material-symbols-outlined text-xl">logout</span>
                  <span className="text-sm font-semibold">Đăng xuất</span>
                </a>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main */}
        <section className="flex-1">
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            <div className="p-6 lg:p-10">
              <div className="mb-8 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">lock_reset</span>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-black tracking-tight">
                    Đổi mật khẩu
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Cập nhật mật khẩu để bảo vệ tài khoản của bạn.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Mật khẩu hiện tại
                  </label>
                  <Input.Password
                    aria-label="Mật khẩu hiện tại"
                    placeholder="Nhập mật khẩu hiện tại"
                    className="h-12 rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Mật khẩu mới
                  </label>
                  <Input.Password
                    aria-label="Mật khẩu mới"
                    placeholder="Nhập mật khẩu mới"
                    className="h-12 rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Nhập lại mật khẩu mới
                  </label>
                  <Input.Password
                    aria-label="Nhập lại mật khẩu mới"
                    placeholder="Nhập lại mật khẩu mới"
                    className="h-12 rounded-lg"
                  />
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 border-t border-slate-50 pt-8 sm:flex-row">
                <button
                  type="button"
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-blue-600"
                >
                  <span className="material-symbols-outlined text-lg">save</span>
                  Lưu thay đổi
                </button>
                <button
                  type="button"
                  className="h-12 rounded-lg border border-slate-200 bg-white px-8 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-xl border border-blue-100 bg-blue-50 p-6">
            <span className="material-symbols-outlined text-primary">
              verified_user
            </span>
            <div>
              <h5 className="mb-1 text-sm font-bold text-slate-800">
                Bảo mật tài khoản
              </h5>
              <p className="text-xs leading-relaxed text-slate-600">
                Hãy sử dụng mật khẩu mạnh (ít nhất 8 ký tự, có chữ hoa, chữ thường,
                số và ký tự đặc biệt). Tìm hiểu thêm tại{' '}
                <a className="text-primary hover:underline" href="#">
                  Chính sách bảo mật
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ChangePasswordPage

