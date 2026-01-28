import { Layout } from 'antd'
import { Outlet } from 'react-router-dom'
import TheHeader from '../components/TheHeader'
import TheFooter from '../components/TheFooter'

const { Content } = Layout

/*
 * Layout public dùng cho các trang chưa đăng nhập (header + vùng nội dung)
 */
function PublicLayout() {
    return (
        <Layout className="min-h-screen bg-slate-50 font-inter">
            <TheHeader />
            <Content className="px-6 pt-4 lg:px-10">
                <Outlet />
            </Content>
            <TheFooter />
        </Layout>
    )
}

export default PublicLayout

