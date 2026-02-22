import { Layout, Input, Button, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import {
    SearchOutlined,
    ShoppingCartOutlined,
    UserOutlined,
    LoginOutlined,
    UserAddOutlined,
} from '@ant-design/icons'

const ElecHomeLogo = "../src/assets/images/logo/ElecHomeLogo.png"

const { Header } = Layout

/*
 * Header trang chủ với logo, menu điều hướng và ô tìm kiếm
 */
function TheHeader() {
    const location = useLocation()
    const isActive = (path: string) => location.pathname === path

    const userMenuItems: MenuProps['items'] = [
        {
            key: 'login',
            label: <Link to="/login">Đăng nhập</Link>,
            icon: <LoginOutlined />,
        },
        {
            key: 'register',
            label: <Link to="/register">Tạo tài khoản mới</Link>,
            icon: <UserAddOutlined />,
        },
    ]

    return (
        <Header className="flex h-16 items-center justify-between bg-white px-4 shadow-sm lg:px-10">
            {/* Logo + nav */}
            <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand.blue text-white">
                        <img src={ElecHomeLogo} alt="" className="" />
                    </div>
                    <span className="text-lg font-semibold text-slate-900">
                        ElectroHome
                    </span>
                </Link>
                <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
                    <Link
                        to="/"
                        className={
                            isActive('/')
                                ? 'text-blue-600 font-semibold'
                                : 'hover:text-blue-600 transition-colors'
                        }
                    >
                        Trang chủ
                    </Link>
                    <Link
                        to="/products"
                        className={
                            isActive('/products')
                                ? 'text-blue-600 font-semibold'
                                : 'hover:text-blue-600 transition-colors'
                        }
                    >
                        Sản phẩm
                    </Link>
                    <Link
                        to="/promotions"
                        className={
                            isActive('/promotions')
                                ? 'text-blue-600 font-semibold'
                                : 'hover:text-blue-600 transition-colors'
                        }
                    >
                        Khuyến mãi
                    </Link>
                    <Link
                        to="/support"
                        className={
                            isActive('/support')
                                ? 'text-blue-600 font-semibold'
                                : 'hover:text-blue-600 transition-colors'
                        }
                    >
                        Hỗ trợ
                    </Link>
                    <Link
                        to="/blog"
                        className={
                            location.pathname.startsWith('/blog')
                                ? 'text-blue-600 font-semibold'
                                : 'hover:text-blue-600 transition-colors'
                        }
                    >
                        Tin tức
                    </Link>
                </nav>
            </div>

            {/* Search + actions */}
            <div className="flex flex-1 items-center justify-end gap-4">
                <div className="hidden w-full max-w-xs items-center lg:flex">
                    <Input
                        placeholder="Tìm kiếm sản phẩm..."
                        prefix={<SearchOutlined className="text-slate-400" />}
                        className="h-10 rounded-full bg-[#f0f2f4] text-sm"
                    />
                </div>
                <div className="flex items-center gap-2 lg:gap-3">
                    <Button
                        type="text"
                        icon={<ShoppingCartOutlined />}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f4] text-slate-700"
                    />
                    <Dropdown
                        menu={{ items: userMenuItems }}
                        placement="bottomRight"
                        trigger={['click']}
                    >
                        <Button
                            type="text"
                            icon={<UserOutlined />}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f4] text-slate-700"
                        />
                    </Dropdown>
                </div>
            </div>
        </Header>
    )
}

export default TheHeader