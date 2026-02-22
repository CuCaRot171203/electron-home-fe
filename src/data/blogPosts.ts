export interface BlogPost {
  id: string
  title: string
  excerpt: string
  image: string
  date: string
  readTime: string
  category: string
  content: {
    intro: string
    sections: Array<{
      title: string
      content: string
      image?: string
      imageAlt?: string
      imageCaption?: string
    }>
    conclusion: string
  }
}

export const blogPosts: BlogPost[] = [
  {
    id: 'dien-dan-dung-o-viet-nam',
    title: 'Điện Dân Dụng ở Việt Nam',
    excerpt:
      'Khám phá tình hình phát triển, thách thức và cơ hội trong ngành điện dân dụng tại Việt Nam hiện nay.',
    image: 'https://bestray.com/blog/wp-content/uploads/2022/08/mang-luoi-dien-quoc-gia-.jpeg',
    date: '2026-02-15',
    readTime: '8 phút',
    category: 'Điện dân dụng',
    content: {
      intro:
        'Điện dân dụng là một phần thiết yếu trong cuộc sống hàng ngày của người dân Việt Nam. Nó không chỉ phục vụ cho việc chiếu sáng mà còn hỗ trợ các hoạt động gia đình như nấu ăn, giải trí và công việc.',
      sections: [
        {
          title: 'Tình hình cung cấp điện hiện tại',
          content:
            'Việt Nam đã đạt được những bước tiến đáng kể trong việc mở rộng phạm vi tiếp cận điện, với khoảng 99% dân số được sử dụng điện. Tuy nhiên, vẫn còn sự chênh lệch giữa khu vực thành thị và nông thôn.',
          image: 'https://iv1cdn.vnecdn.net/vnexpress/images/web/2023/09/07/mang-luoi-truyen-tai-dien-viet-nam-the-nao-1694078233.jpg?w=680&h=0&q=100&dpr=2&fit=crop&s=mGCb2c0UhzRxBL7gPfTxYA',
          imageAlt: 'Hệ thống cung cấp điện',
          imageCaption: 'Mở rộng phạm vi tiếp cận điện tới mọi vùng miền',
        },
        {
          title: 'Các vấn đề đang gặp phải',
          content:
            'Hệ thống điện ở Việt Nam đang gặp nhiều thách thức: quá tải, lưới điện chưa đồng bộ và rủi ro an ninh năng lượng. Tiêu thụ điện tăng cao thường xuyên dẫn đến cắt điện, đặc biệt vào mùa hè.',
          image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
          imageAlt: 'Quá tải và nhu cầu điện tăng cao',
          imageCaption: 'Nhu cầu điện tăng cao đặt áp lực lên hệ thống lưới điện',
        },
        {
          title: 'Kết luận',
          content:
            'Điện dân dụng không chỉ là nguồn năng lượng quan trọng mà còn là nền tảng cho phát triển kinh tế – xã hội tại Việt Nam.',
        },
      ],
      conclusion:
        'Với sự đầu tư đúng hướng và ý thức sử dụng tiết kiệm, chúng ta có thể xây dựng một hệ thống điện an toàn, bền vững và hiệu quả cho mọi người dân.',
    },
  },
  {
    id: 'tinh-hinh-cung-cap-dien-hien-tai',
    title: 'Tình hình cung cấp điện hiện tại tại Việt Nam',
    excerpt:
      'Phân tích chi tiết về mức độ phủ sóng điện, chênh lệch đô thị – nông thôn và những thành tựu đã đạt được.',
    image: 'https://file3.qdnd.vn/data/images/0/2023/08/13/nguyenthao/dien.jpg?dpi=150&quality=100&w=870',
    date: '2026-02-14',
    readTime: '6 phút',
    category: 'Hạ tầng',
    content: {
      intro:
        'Việt Nam đã đạt được những bước tiến đáng kể trong việc mở rộng phạm vi tiếp cận điện. Khoảng 99% dân số hiện có điện sử dụng, nhờ các chương trình điện khí hóa nông thôn.',
      sections: [
        {
          title: 'Phủ sóng điện toàn quốc',
          content:
            'EVN và các đơn vị thành viên đã triển khai nhiều dự án truyền tải, phân phối điện. Các vùng sâu, vùng xa dần được kết nối với lưới điện quốc gia.',
          image: 'https://btb-electric.com/wp-content/uploads/2025/05/dien-cao-the.png',
          imageAlt: 'Lưới điện quốc gia',
          imageCaption: 'Hạ tầng lưới điện phục vụ toàn quốc',
        },
        {
          title: 'Chênh lệch đô thị – nông thôn',
          content:
            'Mặc dù tỷ lệ phủ sóng cao, chất lượng điện ở nông thôn, miền núi vẫn còn hạn chế. Nguồn cung không ổn định, sụt áp, mất điện thường xuyên là các vấn đề cần giải quyết.',
        },
      ],
      conclusion:
        'Việc nâng cấp hạ tầng và đảm bảo chất lượng điện đồng đều giữa các vùng miền là mục tiêu quan trọng trong thời gian tới.',
    },
  },
  {
    id: 'cac-van-de-dang-gap-phai',
    title: 'Các vấn đề đang gặp phải của hệ thống điện',
    excerpt:
      'Quá tải, lưới điện chưa đồng bộ, rủi ro an ninh năng lượng – những thách thức cần được giải quyết.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80',
    date: '2026-02-13',
    readTime: '7 phút',
    category: 'Phân tích',
    content: {
      intro:
        'Hệ thống điện Việt Nam đang đối mặt với nhiều thách thức. Tiêu thụ điện tăng trưởng nhanh trong khi nguồn cung và lưới truyền tải chưa theo kịp.',
      sections: [
        {
          title: 'Quá tải vào mùa cao điểm',
          content:
            'Vào mùa hè, nhu cầu điều hòa, quạt tăng đột biến dẫn đến tình trạng cắt điện luân phiên tại nhiều địa phương. Đỉnh tải ngày càng cao và khó dự báo.',
          image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
          imageAlt: 'Quá tải điện',
          imageCaption: 'Nhu cầu điện tăng cao đặt áp lực lên lưới',
        },
        {
          title: 'Lưới điện chưa đồng bộ',
          content:
            'Nhiều đoạn đường dây, trạm biến áp đã xuống cấp. Đầu tư nâng cấp chưa đáp ứng tốc độ tăng trưởng phụ tải.',
        },
      ],
      conclusion:
        'Cần đầu tư đồng bộ vào nguồn phát, truyền tải và phân phối để đảm bảo ổn định cung cấp điện.',
    },
  },
  {
    id: 'giai-phap-cai-thien',
    title: 'Giải pháp cải thiện hệ thống điện',
    excerpt:
      'Lưới điện thông minh, năng lượng tái tạo và nâng cao ý thức tiết kiệm điện – các hướng đi bền vững.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80',
    date: '2026-02-12',
    readTime: '8 phút',
    category: 'Giải pháp',
    content: {
      intro:
        'Để giải quyết các vấn đề hiện tại, Chính phủ và ngành điện cần thực hiện giải pháp đồng bộ: đầu tư lưới điện thông minh, khuyến khích năng lượng tái tạo và nâng cao ý thức tiết kiệm.',
      sections: [
        {
          title: 'Đầu tư lưới điện thông minh',
          content:
            'Smart grid giúp giám sát, điều khiển lưới điện tốt hơn, giảm thất thoát và tối ưu phụ tải. Việt Nam đang triển khai thí điểm tại một số thành phố lớn.',
          image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
          imageAlt: 'Lưới điện thông minh',
          imageCaption: 'Công nghệ Smart grid',
        },
        {
          title: 'Năng lượng tái tạo',
          content:
            'Điện mặt trời, điện gió được ưu đãi qua cơ chế giá FIT. Nhiều hộ dân, doanh nghiệp đã lắp đặt pin mặt trời áp mái.',
        },
      ],
      conclusion:
        'Kết hợp công nghệ mới và năng lượng sạch là hướng đi bền vững cho ngành điện Việt Nam.',
    },
  },
  {
    id: 'dinh-huong-tuong-lai',
    title: 'Định hướng phát triển điện lực tương lai',
    excerpt:
      'Phát triển bền vững, hiệu quả sử dụng năng lượng và bảo vệ môi trường – chiến lược giai đoạn tới.',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&q=80',
    date: '2026-02-11',
    readTime: '6 phút',
    category: 'Chiến lược',
    content: {
      intro:
        'Phát triển bền vững là ưu tiên hàng đầu trong lĩnh vực điện. Chiến lược phát triển điện lực giai đoạn 2021–2030 đặt mục tiêu tăng tỷ trọng năng lượng tái tạo.',
      sections: [
        {
          title: 'Mục tiêu năng lượng tái tạo',
          content:
            'Đến 2030, tỷ trọng điện gió, điện mặt trời dự kiến chiếm khoảng 30% tổng công suất. Giảm phụ thuộc than đá, thủy điện truyền thống.',
          image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&q=80',
          imageAlt: 'Phát triển điện lực bền vững',
          imageCaption: 'Tương lai điện lực xanh',
        },
      ],
      conclusion:
        'Việc nâng cao hiệu quả sử dụng năng lượng và bảo vệ môi trường sẽ là yếu tố then chốt trong thập kỷ tới.',
    },
  },
  {
    id: 'tien-nang-luong-tai-tao',
    title: 'Tiềm năng năng lượng tái tạo tại Việt Nam',
    excerpt:
      'Điện mặt trời, điện gió – lợi thế địa lý và chính sách ưu đãi đang mở ra cơ hội lớn.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
    date: '2026-02-10',
    readTime: '7 phút',
    category: 'Năng lượng tái tạo',
    content: {
      intro:
        'Việt Nam có tiềm năng lớn về năng lượng tái tạo. Số giờ nắng cao, bờ biển dài thuận lợi cho điện mặt trời và điện gió.',
      sections: [
        {
          title: 'Điện mặt trời',
          content:
            'Hơn 2.000 giờ nắng/năm tại nhiều khu vực. Chính sách FIT đã thu hút hàng nghìn MW công suất. Điện mặt trời áp mái phát triển mạnh ở hộ gia đình, nhà máy.',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
          imageAlt: 'Điện mặt trời',
          imageCaption: 'Điện mặt trời – nguồn năng lượng sạch',
        },
        {
          title: 'Điện gió',
          content:
            'Các tỉnh ven biển Bình Thuận, Ninh Thuận, Sóc Trăng có tiềm năng gió tốt. Nhiều dự án điện gió ngoài khơi đang được triển khai.',
        },
      ],
      conclusion:
        'Năng lượng tái tạo sẽ đóng vai trò quan trọng trong cơ cấu nguồn điện Việt Nam trong tương lai.',
    },
  },
  {
    id: 'tiet-kiem-dien-hieu-qua',
    title: 'Tiết kiệm điện hiệu quả trong gia đình',
    excerpt:
      'Mẹo sử dụng thiết bị điện tiết kiệm, giảm hóa đơn và bảo vệ môi trường.',
    image: 'https://pecc2.com/vnt_upload/news/03_2025/tiet_kiem_dien.jpg',
    date: '2026-02-09',
    readTime: '5 phút',
    category: 'Mẹo hay',
    content: {
      intro:
        'Tiết kiệm điện không chỉ giúp giảm chi phí hóa đơn mà còn góp phần bảo vệ môi trường. Dưới đây là một số mẹo đơn giản bạn có thể áp dụng ngay.',
      sections: [
        {
          title: 'Chọn thiết bị tiết kiệm điện',
          content:
            'Ưu tiên sản phẩm có nhãn năng lượng 4–5 sao. Đèn LED thay thế đèn sợi đốt, compact. Điều hòa Inverter giúp tiết kiệm 30–50% điện năng.',
          image: 'https://pecc2.com/vnt_upload/news/03_2025/tiet_kiem_dien.jpg',
          imageAlt: 'Thiết bị điện tiết kiệm',
          imageCaption: 'Thiết bị tiết kiệm điện trong gia đình',
        },
        {
          title: 'Thói quen sử dụng',
          content:
            'Tắt thiết bị khi không dùng, rút phích cắm. Điều hòa đặt 26–27°C. Dùng quạt kết hợp thông gió thay vì chỉ điều hòa.',
        },
      ],
      conclusion:
        'Những thay đổi nhỏ trong thói quen có thể giúp gia đình bạn tiết kiệm đáng kể chi phí điện mỗi tháng.',
    },
  },
  {
    id: 'thiet-bi-dien-thong-minh',
    title: 'Thiết bị điện thông minh cho ngôi nhà hiện đại',
    excerpt:
      'Ổ cắm thông minh, đèn cảm biến, công tắc điều khiển từ xa – xu hướng nhà thông minh.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    date: '2026-02-08',
    readTime: '6 phút',
    category: 'Công nghệ',
    content: {
      intro:
        'Thiết bị điện thông minh ngày càng phổ biến tại Việt Nam. Chúng giúp tiết kiệm điện, tiện lợi và nâng cao an toàn.',
      sections: [
        {
          title: 'Ổ cắm thông minh',
          content:
            'Bật/tắt thiết bị từ xa qua app, hẹn giờ, theo dõi tiêu thụ điện. Giá thành ngày càng hợp lý, dễ lắp đặt.',
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
          imageAlt: 'Thiết bị điện thông minh',
          imageCaption: 'Thiết bị điện thông minh trong gia đình',
        },
        {
          title: 'Đèn LED cảm biến',
          content:
            'Đèn tự bật khi có người, tắt khi không dùng. Phù hợp hành lang, nhà vệ sinh, tiết kiệm đáng kể.',
        },
      ],
      conclusion:
        'Đầu tư thiết bị thông minh là xu hướng tất yếu cho ngôi nhà hiện đại, tiết kiệm và an toàn hơn.',
    },
  },
  {
    id: 'bao-ve-moi-truong-khi-su-dung-dien',
    title: 'Bảo vệ môi trường khi sử dụng điện',
    excerpt:
      'Giảm phát thải carbon, sử dụng năng lượng xanh và ý thức tiêu dùng bền vững.',
    image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=1200&q=80',
    date: '2026-02-07',
    readTime: '5 phút',
    category: 'Môi trường',
    content: {
      intro:
        'Sử dụng điện có trách nhiệm góp phần giảm phát thải khí nhà kính và bảo vệ môi trường. Mỗi kWh tiết kiệm được là giảm tải cho các nhà máy nhiệt điện.',
      sections: [
        {
          title: 'Tiết kiệm điện = Giảm phát thải',
          content:
            'Phát điện từ than đá thải ra CO2. Tiết kiệm điện giúp giảm nhu cầu phát điện, từ đó giảm ô nhiễm không khí.',
          image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80',
          imageAlt: 'Bảo vệ môi trường',
          imageCaption: 'Sử dụng điện có trách nhiệm',
        },
      ],
      conclusion:
        'Ý thức tiết kiệm điện và ưu tiên năng lượng sạch là đóng góp thiết thực cho môi trường.',
    },
  },
  {
    id: 'xu-huong-dien-dan-dung-2026',
    title: 'Xu hướng điện dân dụng năm 2026',
    excerpt:
      'Đèn LED thông minh, thiết bị tiết kiệm năng lượng, tích hợp IoT – những xu hướng đang lên.',
    image: 'https://bongledphilips.vn/uploads/news/dieu-khien-den-led-thong-minh-tren-app.jpg',
    date: '2026-02-06',
    readTime: '6 phút',
    category: 'Xu hướng',
    content: {
      intro:
        'Năm 2026, ngành điện dân dụng tiếp tục chuyển mình với công nghệ LED, IoT và thiết bị tiết kiệm năng lượng. Người tiêu dùng ngày càng quan tâm đến sản phẩm xanh, thông minh.',
      sections: [
        {
          title: 'Đèn LED thông minh',
          content:
            'Đèn LED chiếm thị phần lớn. Xu hướng tích hợp cảm biến, điều khiển giọng nói, kết nối app. Giá giảm, chất lượng tăng.',
          image: 'https://bongledphilips.vn/uploads/news/dieu-khien-den-led-thong-minh-tren-app.jpg',
          imageAlt: 'Xu hướng điện dân dụng',
          imageCaption: 'Thiết bị điện dân dụng 2026',
        },
        {
          title: 'Chuẩn năng lượng mới',
          content:
            'Nhãn năng lượng 5 sao trở thành tiêu chí quan trọng khi mua sắm. Các hãng cạnh tranh về hiệu suất và tiết kiệm điện.',
        },
      ],
      conclusion:
        'Người tiêu dùng thông thái sẽ ưu tiên sản phẩm tiết kiệm điện, thân thiện môi trường và tích hợp công nghệ thông minh.',
    },
  },
]

export function getBlogPostById(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
}
