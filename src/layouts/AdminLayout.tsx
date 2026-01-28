import { useState } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { Layout, Input, Badge, Avatar, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  InboxOutlined,
  UserOutlined,
  SearchOutlined,
  BellOutlined,
  LogoutOutlined,
  AppstoreOutlined,
} from '@ant-design/icons'

const { Sider, Header, Content } = Layout

/*
 * Layout admin với sidebar navigation và header
 */
function AdminLayout() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (path: string) => location.pathname === path

  const mainMenuItems = [
    {
      key: '/admin/dashboard',
      label: 'Dashboard',
      icon: <DashboardOutlined />,
      path: '/admin/dashboard',
    },
    {
      key: '/admin/orders',
      label: 'Đơn hàng',
      icon: <ShoppingCartOutlined />,
      path: '/admin/orders',
    },
    {
      key: '/admin/products',
      label: 'Sản phẩm',
      icon: <InboxOutlined />,
      path: '/admin/products',
    },
    {
      key: '/admin/categories',
      label: 'Danh mục',
      icon: <AppstoreOutlined />,
      path: '/admin/categories',
    },
    {
      key: '/admin/customers',
      label: 'Khách hàng',
      icon: <UserOutlined />,
      path: '/admin/customers',
    },
  ]

  const inventoryMenuItems = [
    {
      key: '/admin/stock',
      label: 'Mức tồn kho',
      icon: <InboxOutlined />,
      path: '/admin/stock',
    },
    {
      key: '/admin/analytics',
      label: 'Phân tích',
      icon: <DashboardOutlined />,
      path: '/admin/analytics',
    },
  ]

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: 'Hồ sơ',
      icon: <UserOutlined />,
    },
    {
      key: 'settings',
      label: 'Cài đặt',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Đăng xuất',
      icon: <LogoutOutlined />,
      danger: true,
    },
  ]

  return (
    <Layout className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sider
        width={256}
        collapsed={collapsed}
        className="fixed left-0 top-0 h-screen border-r border-slate-200 bg-white z-10"
        theme="light"
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-blue-500/20">
            <span className="material-symbols-outlined text-white">
              shopping_bag
            </span>
          </div>
          {!collapsed && (
            <span className="text-xl font-bold tracking-tight">
              Electro<span className="text-primary">Home</span>
            </span>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {/* Main Menu */}
          <div className="mb-4 pb-4">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Menu chính
            </p>
            <div className="space-y-1">
              {mainMenuItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all ${isActive(item.path)
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-500 hover:bg-slate-50 group'
                    }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Inventory Management */}
          <div className="pb-4">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quản lý kho
            </p>
            <div className="space-y-1">
              {inventoryMenuItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all ${isActive(item.path)
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-500 hover:bg-slate-50 group'
                    }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>


      </Sider>

      {/* Main Content */}
      <Layout className={`transition-all ${collapsed ? 'ml-20' : 'ml-64'}`}>
        {/* Header */}
        <Header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className='flex flex-col justify-center py-4 items-start'>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
                onClick={() => setCollapsed((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                title={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
              >
                <span className="material-symbols-outlined text-xl">menu</span>
              </button>
              <h1 className="text-2xl font-bold">Tổng quan bán hàng</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Input
              placeholder="Tìm kiếm đơn hàng, SKU..."
              prefix={<SearchOutlined className="text-slate-400" />}
              className="w-64 rounded-lg border-slate-200 bg-white text-sm"
            />
            <Badge count={1} size="small">
              <button
                type="button"
                aria-label="Thông báo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
                title="Thông báo"
              >
                <BellOutlined style={{ fontSize: 20 }} />
              </button>
            </Badge>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="text-right leading-tight">
                <p className="text-sm font-semibold mb-0">Quản trị viên</p>
                <p className="text-xs text-slate-500 mt-0">Quản lý cửa hàng</p>
              </div>
              <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                <Avatar
                  size={40}
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxHvyaRLl321g6L2eJJz3xPa3uFiRQ-Ga4YHs_Qwt0gGpa7Q8FMr9Mq-TgpeqT7npTPWsR5SZoNk7NhehNkNDLwnGhsfcdKZt_7NggujAi_S13fJ0Z5tW0J4QIgf_LlzVST2XYTjZPKDa5hSzIzKDeHmw0DvCS9KAWtLOZb4jMwJV0rbUeFcYI9BbWezxoQ0sVjeXv6YTAiwEij5-ZDZgO80BeNm-6h69m3-I1eRBY4OBb7SCa0UT3sAW3gVQmWbPDk2LmIycAdUgl"
                />
              </Dropdown>
            </div>
          </div>
        </Header>

        {/* Content */}
        <Content className="p-8">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default AdminLayout
