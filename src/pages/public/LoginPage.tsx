import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Checkbox, Input } from 'antd'
import { MailOutlined, LockOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons'
import { API_BASE_URL } from '../../config/env'

const TOKEN_KEY = 'auth_token'

function getRoleFromToken(token: string): string | null {
    try {
        const payload = token.split('.')[1]
        const decoded = JSON.parse(
            atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
        )
        return (
            decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ??
            decoded.role ??
            null
        )
    } catch {
        return null
    }
}

/*
 * Trang đăng nhập với form email/password và đăng nhập bằng Google/Apple
 */
function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rememberMe, setRememberMe] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const res = await fetch(`${API_BASE_URL}/Auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                setError(data.message || 'Đăng nhập thất bại. Vui lòng kiểm tra email và mật khẩu.')
                return
            }
            const token = data.token
            if (!token) {
                setError('Phản hồi không hợp lệ từ máy chủ.')
                return
            }
            localStorage.setItem(TOKEN_KEY, token)
            const role = getRoleFromToken(token)
            if (role === 'Admin') {
                navigate('/admin/dashboard')
            } else {
                navigate('/')
            }
        } catch {
            setError('Lỗi kết nối. Vui lòng thử lại sau.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="flex min-h-screen flex-grow items-center justify-center px-4 py-12 lg:py-20">
            <div className="w-full max-w-[440px]">
                <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50 lg:p-10">
                    {/* Header */}
                    <div className="mb-10 text-center">
                        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-3xl">person</span>
                        </div>
                        <h1 className="mb-2 text-2xl font-black text-[#111418] lg:text-3xl">
                            Đăng nhập
                        </h1>
                        <p className="text-slate-500">
                            Đăng nhập để quản lý thiết bị và đơn hàng của bạn
                        </p>
                    </div>

                    {/* Login Form */}
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                                {error}
                            </div>
                        )}
                        {/* Email */}
                        <div className="space-y-2">
                            <label
                                className="block text-sm font-bold text-slate-700"
                                htmlFor="email"
                            >
                                Địa chỉ Email
                            </label>
                            <div className="relative">
                                <MailOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={loading}
                                    className="h-12 rounded-xl border-none bg-[#f0f2f4] pl-10 pr-4 text-sm transition-all focus:ring-2 focus:ring-primary"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label
                                    className="block text-sm font-bold text-slate-700"
                                    htmlFor="password"
                                >
                                    Mật khẩu
                                </label>
                                <Link
                                    to="/forgot-password"
                                    className="text-xs font-semibold text-primary hover:underline"
                                >
                                    Quên mật khẩu?
                                </Link>
                            </div>
                            <div className="relative">
                                <LockOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <Input.Password
                                    id="password"
                                    name="password"
                                    placeholder="Nhập mật khẩu của bạn"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={loading}
                                    className="h-12 rounded-xl border-none bg-[#f0f2f4] pl-10 pr-12 text-sm transition-all focus:ring-2 focus:ring-primary"
                                    iconRender={(visible) =>
                                        visible ? (
                                            <EyeOutlined className="text-slate-400" />
                                        ) : (
                                            <EyeInvisibleOutlined className="text-slate-400" />
                                        )
                                    }
                                />
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="remember"
                                name="remember"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="rounded text-primary focus:ring-primary"
                            >
                                <span className="text-sm font-medium text-slate-600 select-none">
                                    Ghi nhớ đăng nhập trong 30 ngày
                                </span>
                            </Checkbox>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            disabled={loading}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:bg-blue-600"
                            icon={
                                !loading && (
                                    <span className="material-symbols-outlined text-xl">
                                        arrow_forward
                                    </span>
                                )
                            }
                        >
                            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                        </Button>
                    </form>

                    {/* Social Login */}
                    <div className="mt-8">
                        <div className="relative mb-8 flex items-center">
                            <div className="flex-grow border-t border-slate-200"></div>
                            <span className="mx-4 flex-shrink text-xs font-bold uppercase tracking-widest text-slate-400">
                                Hoặc tiếp tục với
                            </span>
                            <div className="flex-grow border-t border-slate-200"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-bold transition-colors hover:bg-slate-50"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24">
                                    <path
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        fill="#4285F4"
                                    />
                                    <path
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        fill="#34A853"
                                    />
                                    <path
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                                        fill="#FBBC05"
                                    />
                                    <path
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        fill="#EA4335"
                                    />
                                </svg>
                                Google
                            </button>
                            <button
                                type="button"
                                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-bold transition-colors hover:bg-slate-50"
                            >
                                <svg className="h-5 w-5 fill-slate-900" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.96.95-2.06 1.18-3.1 1.18-1.12 0-2.05-.21-3.12-.21-1.04 0-2.12.21-3.12.21-1.05 0-2.2-.24-3.23-1.28C2.5 18.2 1.5 14.9 1.5 12c0-4.62 3.34-6.84 5.95-6.84 1.34 0 2.45.62 3.12.62.66 0 1.84-.7 3.32-.7 1.83 0 3.7.88 4.7 2.33-3.6 1.85-3.03 6.55.53 8.04-.63 1.8-1.7 3.48-3.07 4.83zM13.1 4c-.13-2.18 1.84-4.14 3.9-4.14.23 2.13-1.72 4.26-3.9 4.14z"></path>
                                </svg>
                                Apple
                            </button>
                        </div>
                    </div>

                    {/* Sign Up Link */}
                    <div className="mt-10 text-center">
                        <p className="text-sm text-slate-500">
                            Chưa có tài khoản?{' '}
                            <Link
                                to="/register"
                                className="font-bold text-primary hover:underline"
                            >
                                Đăng ký miễn phí
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Security Badges */}
                <div className="mt-8 flex items-center justify-center gap-4 opacity-50">
                    <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-slate-500">
                        <span className="material-symbols-outlined text-sm">
                            verified_user
                        </span>
                        Đăng nhập an toàn
                    </div>
                    <div className="h-1 w-1 rounded-full bg-slate-300"></div>
                    <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-slate-500">
                        <span className="material-symbols-outlined text-sm">lock</span>
                        256-Bit SSL
                    </div>
                </div>
            </div>
        </main>
    )
}

export default LoginPage
