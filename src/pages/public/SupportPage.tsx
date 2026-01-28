import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input, Button, Collapse } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import type { CollapseProps } from 'antd'

/*
 * Trang hỗ trợ khách hàng với FAQ, quick links và các phương thức liên hệ
 */
function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const quickLinks = [
    {
      title: 'Theo dõi đơn hàng',
      icon: 'local_shipping',
      link: '#',
    },
    {
      title: 'Đổi trả & Hoàn tiền',
      icon: 'assignment_return',
      link: '#',
    },
    {
      title: 'Thông tin bảo hành',
      icon: 'verified',
      link: '#',
    },
    {
      title: 'Hướng dẫn sử dụng',
      icon: 'menu_book',
      link: '#',
    },
    {
      title: 'Liên hệ chúng tôi',
      icon: 'support_agent',
      link: '#',
    },
  ]

  const popularTopics = [
    { label: 'Trạng thái bảo hành', link: '#' },
    { label: 'Nhãn đổi trả', link: '#' },
    { label: 'Hướng dẫn lắp đặt', link: '#' },
  ]

  const faqItems: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Làm thế nào để theo dõi trạng thái giao hàng?',
      children: (
        <p className="text-slate-600">
          Bạn có thể theo dõi đơn hàng bằng cách nhấp vào danh mục "Theo dõi đơn hàng" ở trên hoặc đăng nhập vào tài khoản của bạn và truy cập phần "Lịch sử đơn hàng". Bạn cũng sẽ nhận được email với số theo dõi sau khi thiết bị của bạn đã được vận chuyển.
        </p>
      ),
    },
    {
      key: '2',
      label: 'Chính sách đổi trả của bạn cho thiết bị lớn là gì?',
      children: (
        <p className="text-slate-600">
          Thiết bị lớn có thể được đổi trả trong vòng 30 ngày kể từ ngày giao hàng nếu chúng còn trong tình trạng ban đầu. Xin lưu ý rằng có thể áp dụng phí lưu kho cho các mặt hàng đã được lắp đặt.
        </p>
      ),
    },
    {
      key: '3',
      label: 'Bạn có cung cấp dịch vụ lắp đặt không?',
      children: (
        <p className="text-slate-600">
          Có, chúng tôi cung cấp dịch vụ lắp đặt chuyên nghiệp cho tất cả tủ lạnh, máy giặt và tivi. Bạn có thể chọn lắp đặt khi thanh toán hoặc liên hệ hỗ trợ để lên lịch cho ngày sau.
        </p>
      ),
    },
    {
      key: '4',
      label: 'Làm thế nào để đăng ký sản phẩm của tôi để bảo hành?',
      children: (
        <p className="text-slate-600">
          Truy cập phần "Thông tin bảo hành" và nhập số seri sản phẩm và ngày mua để đăng ký. Điều này đảm bảo dịch vụ nhanh hơn nếu bạn cần sửa chữa.
        </p>
      ),
    },
  ]

  const contactMethods = [
    {
      title: 'Trò chuyện trực tiếp',
      icon: 'forum',
      description: 'Thời gian phản hồi trung bình: 2 phút',
      buttonText: 'Bắt đầu trò chuyện',
      action: () => console.log('Start chat'),
    },
    {
      title: 'Hỗ trợ Email',
      icon: 'mail',
      description: 'Thời gian phản hồi trung bình: 24h',
      buttonText: 'Gửi Email',
      action: () => console.log('Send email'),
    },
    {
      title: 'Hotline',
      icon: 'call',
      description: '24/7 Miễn phí',
      buttonText: '1900-123-4567',
      action: () => window.open('tel:19001234567'),
    },
  ]

  return (
    <main>
      {/* Hero Section with Search */}
      <section className="bg-white border-b border-slate-100 py-20 px-4">
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="text-3xl lg:text-5xl font-black mb-8">
            Chúng tôi có thể giúp gì cho bạn?
          </h1>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-2xl group-focus-within:text-primary z-10">
              search
            </span>
            <Input
              size="large"
              placeholder="Tìm kiếm bài viết, hướng dẫn hoặc chủ đề..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-16 pl-14 pr-6 rounded-2xl bg-[#f0f2f4] border-2 border-transparent focus:border-primary text-lg shadow-sm transition-all"
              prefix={<SearchOutlined className="hidden" />}
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="text-sm text-slate-500">Chủ đề phổ biến:</span>
            {popularTopics.map((topic, index) => (
              <Link
                key={index}
                to={topic.link}
                className="text-sm font-medium text-primary hover:underline"
              >
                {topic.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-[1200px] mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {quickLinks.map((link, index) => (
            <Link
              key={index}
              to={link.link}
              className="flex flex-col items-center gap-4 p-8 bg-white rounded-2xl border border-slate-100 hover:border-primary hover:shadow-xl hover:shadow-primary/5 transition-all text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">
                  {link.icon}
                </span>
              </div>
              <span className="font-bold text-slate-800">{link.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20">
        <div className="max-w-[800px] mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">
            Câu hỏi thường gặp
          </h2>
          <Collapse
            items={faqItems}
            defaultActiveKey={['1']}
            className="support-faq-collapse"
            expandIcon={({ isActive }) => (
              <span
                className={`material-symbols-outlined transition-transform ${
                  isActive ? 'rotate-180' : ''
                }`}
              >
                expand_more
              </span>
            )}
          />
          <div className="text-center mt-10">
            <Button type="link" className="text-primary font-bold p-0">
              Xem tất cả 50+ bài viết
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-[1200px] mx-auto px-4 py-20">
        <div className="bg-primary rounded-[2rem] p-10 lg:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <h2 className="text-3xl lg:text-4xl font-black mb-4 relative z-10">
            Vẫn cần hỗ trợ?
          </h2>
          <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto relative z-10">
            Đội ngũ hỗ trợ tận tâm của chúng tôi luôn sẵn sàng 24/7 để hỗ trợ bạn
            với mọi câu hỏi hoặc vấn đề kỹ thuật.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-colors ${
                  index === 1 ? 'border-2 border-white/20' : ''
                }`}
              >
                <span className="material-symbols-outlined text-4xl mb-4 block">
                  {method.icon}
                </span>
                <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                <p className="text-blue-100 text-sm mb-6">{method.description}</p>
                {method.title === 'Hotline' ? (
                  <a
                    href="tel:19001234567"
                    className="block w-full h-12 bg-white text-primary rounded-xl font-bold hover:bg-blue-50 transition-colors leading-[3rem]"
                  >
                    {method.buttonText}
                  </a>
                ) : (
                  <Button
                    size="large"
                    className="w-full h-12 bg-white text-primary rounded-xl font-bold hover:bg-blue-50 transition-colors"
                    onClick={method.action}
                  >
                    {method.buttonText}
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default SupportPage
