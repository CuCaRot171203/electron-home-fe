import { Input } from 'antd'

/*
 * Trang đổi mật khẩu cho admin (render trong AdminLayout)
 */
function AdminChangePasswordPage() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined">lock_reset</span>
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-black tracking-tight text-slate-900">
                Đổi mật khẩu
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Cập nhật mật khẩu đăng nhập cho tài khoản quản trị.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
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

          <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row">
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
    </div>
  )
}

export default AdminChangePasswordPage

