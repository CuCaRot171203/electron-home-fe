import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/public/HomePage'
import AllProducts from '../pages/public/AllProducts'
import ProductDetail from '../pages/public/ProductDetail'
import LoginPage from '../pages/public/LoginPage'
import RegisterPage from '../pages/public/RegisterPage'
import ForgotPasswordPage from '../pages/public/ForgotPasswordPage'
import CartPage from '../pages/public/CartPage'
import PaymentPage from '../pages/public/PaymentPage'
import PaymentSuccessPage from '../pages/public/PaymentSuccessPage'
import PromotionPage from '../pages/public/PromotionPage'
import SupportPage from '../pages/public/SupportPage'
import ViewOrderDetailPage from '../pages/public/ViewOrderDetailPage'
import ChangePasswordPage from '../pages/public/ChangePasswordPage'
import MyProfilePage from '../pages/public/MyProfilePage'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminChangePasswordPage from '../pages/admin/AdminChangePasswordPage'
import AdminMyProfilePage from '../pages/admin/AdminMyProfilePage'
import AdminProductManagementPage from '../pages/admin/AdminProductManagementPage'
import AdminCategoryManagementPage from '../pages/admin/AdminCategoryManagementPage'
import AdminCustomerManagementPage from '../pages/admin/AdminCustomerManagementPage'
import AdminOrderManagementPage from '../pages/admin/AdminOrderManagementPage'
import AdminOrderDetailPage from '../pages/admin/AdminOrderDetailPage'
import AdminNewsManagementPage from '../pages/admin/AdminNewsManagementPage'
import AdminNewsDetailPage from '../pages/admin/AdminNewsDetailPage'
import AdminNewsCreatePage from '../pages/admin/AdminNewsCreatePage'
import AdminNewsEditPage from '../pages/admin/AdminNewsEditPage'
import PublicLayout from '../layouts/PublicLayout'
import AdminLayout from '../layouts/AdminLayout'
import BlogListPage from '../pages/public/BlogListPage'
import BlogDetailPage from '../pages/public/BlogDetailPage'

/*
 * Định nghĩa route cấp cao, tách layout public và admin riêng
 */
export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<AllProducts />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="promotions" element={<PromotionPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="change-password" element={<ChangePasswordPage />} />
        <Route path="my-profile" element={<MyProfilePage />} />
        <Route path="carts/:id" element={<CartPage />} />
        <Route path="carts/:id/payment" element={<PaymentPage />} />
        <Route
          path="carts/:id/payment/success"
          element={<PaymentSuccessPage />}
        />
        <Route
          path="carts/:id/view-order-detail"
          element={<ViewOrderDetailPage />}
        />
        <Route path="blog" element={<BlogListPage />} />
        <Route path="blog/:id" element={<BlogDetailPage />} />
        {/* Có thể thêm các trang public khác tại đây */}
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProductManagementPage />} />
        <Route path="categories" element={<AdminCategoryManagementPage />} />
        <Route path="customers" element={<AdminCustomerManagementPage />} />
        <Route path="orders" element={<AdminOrderManagementPage />} />
        <Route path="orders/:id" element={<AdminOrderDetailPage />} />
        <Route path="blog" element={<AdminNewsManagementPage />} />
        <Route path="blog/new" element={<AdminNewsCreatePage />} />
        <Route path="blog/:id/edit" element={<AdminNewsEditPage />} />
        <Route path="blog/:id" element={<AdminNewsDetailPage />} />
        <Route path="change-password" element={<AdminChangePasswordPage />} />
        <Route path="my-profile" element={<AdminMyProfilePage />} />
        {/* Có thể thêm các trang admin khác tại đây */}
      </Route>
    </Routes>
  )
}

