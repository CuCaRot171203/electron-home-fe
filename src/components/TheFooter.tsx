import { Layout } from 'antd'

const { Footer } = Layout

/*
 * Footer public hiển thị thông tin hỗ trợ, chính sách và giới thiệu công ty
 */
function TheFooter() {
  return (
    <Footer className=" bg-white text-slate-700 border-t border-slate-200 px-4 py-10 lg:px-10">
      <div className="mx-auto max-w-[1200px] space-y-10 text-xs lg:text-sm">
        {/* Hàng trên: các cột liên hệ / hỗ trợ / tài khoản / giới thiệu / kết nối */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              Tổng đài hỗ trợ
            </h4>
            <div className="space-y-1">
              <p className="font-semibold text-slate-900">Phía Bắc &amp; Trung</p>
              <p>
                Mua hàng:{' '}
                <span className="font-semibold text-primary">(024) 3568 6969</span>
              </p>
              <p>
                Bảo hành:{' '}
                <span className="font-semibold text-primary">(024) 38 333 222</span>
              </p>
            </div>
            <div className="mt-3 space-y-1">
              <p className="font-semibold text-slate-900">Phía Nam</p>
              <p>
                Mua hàng:{' '}
                <span className="font-semibold text-primary">(028) 3833 6666</span>
              </p>
              <p>
                Bảo hành:{' '}
                <span className="font-semibold text-primary">(028) 38 333 222</span>
              </p>
            </div>
            <div className="mt-3 space-y-1">
              <p className="font-semibold text-slate-900">Thời gian</p>
              <p>8h - 19h (Thứ 2 - Thứ 6)</p>
              <p>8h - 17h30 (Thứ 7, CN)</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              Hỗ trợ khách hàng
            </h4>
            <ul className="space-y-1">
              <li>Chính sách và Quy định chung</li>
              <li>Hướng dẫn thanh toán</li>
              <li>Trả góp qua thẻ</li>
              <li>Trả góp qua công ty tài chính</li>
              <li>Mua trước trả sau</li>
              <li>Chính sách Đổi - Trả hàng hóa</li>
              <li>Chính sách Bảo hành</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              Quản lý tài khoản
            </h4>
            <ul className="space-y-1">
              <li>Thay đổi thông tin</li>
              <li>Lấy lại mật khẩu</li>
              <li>Tra cứu đơn hàng</li>
              <li>Quản lý giỏ hàng</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              Về ElectroHome
            </h4>
            <ul className="space-y-1">
              <li>Giới thiệu</li>
              <li>Liên hệ</li>
              <li>Tuyển dụng</li>
              <li>Sơ đồ website</li>
              <li>Đối tác doanh nghiệp</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              Kết nối với chúng tôi
            </h4>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/960px-Icon_of_Zalo.svg.png" alt="" className="w-full h-full object-cover" />
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2021_Facebook_icon.svg/960px-2021_Facebook_icon.svg.png" alt="" className="w-full h-full object-cover" />
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/1280px-YouTube_full-color_icon_%282017%29.svg.png" alt="" className="w-full h-full object-cover" />
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Tiktok_icon.svg/960px-Tiktok_icon.svg.png" alt="" className="w-full h-full object-cover" />
              </span>
            </div>
            <button className="mt-2 text-[11px] text-primary underline">
              Ngôn ngữ / Language
            </button>
          </div>
        </div>

        {/* Hàng giữa: app mobile */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-slate-900">
            Tải app ElectroHome để nhận ưu đãi
          </p>
          <div className="flex gap-3">
            <a
              href="https://apps.apple.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-32 items-center rounded-md bg-white px-3 transition hover:bg-slate-100 border border-slate-300"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg" alt="App Store" className="h-6 w-6 mr-2" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] text-black">Tải trên</span>
                <span className="text-xs font-semibold text-black">App Store</span>
              </div>
            </a>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-32 items-center rounded-md bg-white px-3 transition hover:bg-slate-100 border border-slate-300"
            >
              <img src="https://didongthongminh.vn/images/news/resize/4185627-app-bo-chuyen-doi-tieng-viet-app-2-300x300-d98c22a0-2c6a-43a9-bfb1-aef996b3a649.png?version=1636963060" alt="Google Play" className="h-6 w-6 mr-2" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] text-black">Tải trên</span>
                <span className="text-xs font-semibold text-black">Google Play</span>
              </div>
            </a>
          </div>
        </div>

        {/* Hàng dưới: thông tin công ty */}
        <div className="border-t border-slate-200 pt-4 text-[11px] leading-relaxed text-slate-500">
          <p className="font-semibold text-slate-900">
            CÔNG TY CỔ PHẦN ĐIỆN MÁY ELECTROHOME
          </p>
          <p>
            Uy tín trong lĩnh vực cung cấp thiết bị gia dụng và điện tử cho mọi
            gia đình Việt.
          </p>
          <p>
            Giấy chứng nhận đăng ký kinh doanh số 0102196915 do Sở KH&amp;ĐT TP. Hà
            Nội cấp.
          </p>
          <p className="mt-2">
            <span className="font-semibold">HÀ NỘI:</span> 56 Duy Tân, Cầu Giấy.
            Điện thoại: (024) 3568 6969
          </p>
          <p>
            <span className="font-semibold">TP.HCM:</span> 716-718 Điện Biên Phủ,
            P. Vườn Lài. Điện thoại: (028) 3833 6666
          </p>
          <p>Email: info@electrohome.vn</p>
          <p className="mt-2 text-[10px] text-slate-400">
            © 2026 ElectroHome Inc. Mọi quyền được bảo lưu.
          </p>
        </div>
      </div>
    </Footer>
  )
}

export default TheFooter

