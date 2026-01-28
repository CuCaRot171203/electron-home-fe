import { Link } from 'react-router-dom'
import { Button, Input } from 'antd'
import { MailOutlined } from '@ant-design/icons'

/*
 * Trang quên mật khẩu với form nhập email để nhận link reset
 */
function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3 md:px-40">
        <Link to="/" className="flex items-center gap-4 text-primary">
          <div className="flex h-6 w-6 items-center justify-center">
            <span className="material-symbols-outlined text-3xl text-primary">
              electric_bolt
            </span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-gray-900">
            ElectroHome
          </h2>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/support"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
          >
            Hỗ trợ
          </Link>
          <Link to="/login">
            <Button
              type="primary"
              className="h-10 min-w-[84px] rounded-lg bg-primary px-4 text-sm font-bold"
            >
              Đăng nhập
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-[480px] rounded-xl border border-gray-100 bg-white p-8 shadow-xl">
          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-4xl">
                lock_reset
              </span>
            </div>
          </div>

          {/* Header Text */}
          <div className="text-center">
            <h1 className="pb-3 text-3xl font-bold leading-tight tracking-tight text-gray-900">
              Quên mật khẩu?
            </h1>
            <p className="pb-8 text-base font-normal leading-relaxed text-gray-600">
              Nhập địa chỉ email liên kết với tài khoản của bạn và chúng tôi
              sẽ gửi cho bạn một liên kết để đặt lại mật khẩu.
            </p>
          </div>

          {/* Form Section */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="flex w-full flex-col">
                <p className="pb-2 text-sm font-semibold leading-normal text-gray-900">
                  Địa chỉ Email
                </p>
                <div className="relative">
                  <MailOutlined className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    className="h-14 rounded-lg border border-gray-200 bg-white pl-12 pr-4 text-base font-normal leading-normal transition-all focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </label>
            </div>

            <Button
              type="primary"
              className="flex h-14 w-full items-center justify-center rounded-lg bg-primary text-base font-bold shadow-lg shadow-primary/20 transition-colors hover:bg-primary/90"
            >
              <span className="truncate">Gửi liên kết đặt lại</span>
            </Button>

            {/* Back to login link */}
            <div className="flex flex-col items-center pt-2">
              <Link
                to="/login"
                className="group flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1">
                  arrow_back
                </span>
                Quay lại đăng nhập
              </Link>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-12 border-t border-gray-100 pt-8 text-center">
            <p className="text-xs text-gray-500">
              Gặp vấn đề?{' '}
              <Link
                to="/support"
                className="text-primary hover:underline"
              >
                Liên hệ đội ngũ hỗ trợ
              </Link>{' '}
              của chúng tôi để được trợ giúp.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-gray-400">
        <p>© 2024 ElectroHome. Mọi quyền được bảo lưu.</p>
      </footer>
    </div>
  )
}

export default ForgotPasswordPage
