import { useState } from 'react'
import { Input } from 'antd'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

/*
 * Trang đổi mật khẩu cho admin (render trong AdminLayout)
 */
function AdminChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async () => {
    setError('')
    setSuccess('')
    if (!currentPassword.trim()) {
      setError('Vui lòng nhập mật khẩu hiện tại.')
      return
    }
    if (!newPassword.trim()) {
      setError('Vui lòng nhập mật khẩu mới.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu mới và nhập lại không trùng khớp.')
      return
    }
    const token = localStorage.getItem(TOKEN_KEY)
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/Auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          currentPassword: currentPassword.trim(),
          newPassword: newPassword.trim(),
        }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok) {
        setSuccess('Đổi mật khẩu thành công.')
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
      } else {
        setError((data?.message ?? data?.title) || 'Đổi mật khẩu thất bại. Vui lòng thử lại.')
      }
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setError('')
    setSuccess('')
  }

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
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Mật khẩu hiện tại
              </label>
              <Input.Password
                aria-label="Mật khẩu hiện tại"
                placeholder="Nhập mật khẩu hiện tại"
                className="h-12 rounded-lg"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                disabled={loading}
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
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={loading}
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
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-blue-600 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-lg">save</span>
              {loading ? 'Đang xử lý...' : 'Lưu thay đổi'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="h-12 rounded-lg border border-slate-200 bg-white px-8 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 disabled:opacity-60"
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

