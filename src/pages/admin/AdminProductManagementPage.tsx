import { useState } from 'react'
import { Button, Select, Table, Tag, Space, Image } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  DownloadOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons'

/*
 * Trang quản lý sản phẩm cho admin với bảng danh sách, filters và summary cards
 */
function AdminProductManagementPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price)
  }

  const products = [
    {
      key: '1',
      product: {
        name: 'Đèn sạc LED 20W đa năng',
        description: 'Rạng Đông • Đèn sạc cảm ứng 20W',
        image:
          'https://bandodien.com/images/stories/virtuemart/product/RD%20RL-22.LED-rang-dong-den-led-cam-ung.png',
      },
      sku: 'LED-RD-20W',
      category: 'Đèn sạc LED',
      price: 299000,
      stock: 38,
      status: 'inStock',
    },
    {
      key: '2',
      product: {
        name: 'Ổ cắm điện 4 lỗ + 2 cổng USB (3m)',
        description: 'COMET • Công tắc riêng, bảo vệ quá tải',
        image:
          'https://cdn.tgdd.vn/Products/Images/346/222420/o-cam-dien-2usb-4-lo-3m-comet-ces4223-1-300x300.jpg',
      },
      sku: 'OC-COM-4L-USB',
      category: 'Ổ cắm - phích cắm',
      price: 69000,
      stock: 12,
      status: 'lowStock',
    },
    {
      key: '3',
      product: {
        name: 'Đèn bàn chống cận LED',
        description: 'Ánh sáng dịu, 3 mức sáng, phù hợp học tập',
        image:
          'https://cdn.gumic.vn/storage/gumicvn/58458/4od39taq.jpg',
      },
      sku: 'DEN-BAN-LED',
      category: 'Đèn bàn/Đèn học',
      price: 249000,
      stock: 0,
      status: 'outOfStock',
    },
    {
      key: '4',
      product: {
        name: 'Đèn ngủ cảm biến ánh sáng DN02',
        description: 'Rạng Đông • Tự động bật/tắt theo ánh sáng',
        image:
          'https://rangdong.com.vn/uploads/product/Den-LED/Den-ngu/DN02_LS-65x65-0.3W/dn-ls-65x65-0-3w-1.jpg',
      },
      sku: 'DEN-NGU-DN02',
      category: 'Đèn ngủ',
      price: 119000,
      stock: 26,
      status: 'inStock',
    },
  ]

  const columns: ColumnsType<typeof products[0]> = [
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      key: 'product',
      render: (product: { name: string; description: string; image: string }) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
            <Image
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              preview={false}
            />
          </div>
          <div>
            <p className="text-sm font-semibold">{product.name}</p>
            <p className="text-xs text-slate-500">{product.description}</p>
          </div>
        </div>
      ),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (sku: string) => (
        <span className="text-sm font-mono text-slate-500">{sku}</span>
      ),
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => (
        <span className="text-sm text-slate-600">{category}</span>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => (
        <span className="text-sm font-bold text-primary">{formatPrice(price)}</span>
      ),
    },
    {
      title: 'Tồn kho',
      dataIndex: 'stock',
      key: 'stock',
      render: (stock: number) => (
        <span className="text-sm text-slate-600">{stock} đơn vị</span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig: Record<
          string,
          { color: string; label: string }
        > = {
          inStock: { color: 'green', label: 'Còn hàng' },
          lowStock: { color: 'orange', label: 'Sắp hết hàng' },
          outOfStock: { color: 'red', label: 'Hết hàng' },
        }
        const config = statusConfig[status] || {
          color: 'default',
          label: status,
        }
        return <Tag color={config.color}>{config.label}</Tag>
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: () => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-slate-400 hover:text-primary"
            title="Chỉnh sửa"
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="text-slate-400 hover:text-red-500"
            title="Xóa"
          />
        </Space>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Quản lý kho sản phẩm</h2>
          <p className="text-sm text-slate-500">
            Quản lý kho hàng và danh sách sản phẩm của bạn
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            icon={<DownloadOutlined />}
            className="border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          >
            Xuất file
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="shadow-lg shadow-primary/20"
          >
            Thêm sản phẩm mới
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Danh mục:</span>
          <Select
            value={selectedCategory}
            onChange={setSelectedCategory}
            className="w-48"
            options={[
              { value: 'all', label: 'Tất cả danh mục' },
              { value: 'den-sac-led', label: 'Đèn sạc LED' },
              { value: 'o-cam', label: 'Ổ cắm - phích cắm' },
              { value: 'den-ban', label: 'Đèn bàn/Đèn học' },
              { value: 'den-ngu', label: 'Đèn ngủ' },
            ]}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">Trạng thái:</span>
          <Select
            value={selectedStatus}
            onChange={setSelectedStatus}
            className="w-40"
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'inStock', label: 'Còn hàng' },
              { value: 'lowStock', label: 'Sắp hết hàng' },
              { value: 'outOfStock', label: 'Hết hàng' },
            ]}
          />
        </div>
        <div className="ml-auto flex items-center gap-2 text-slate-400">
          <span className="text-xs">Hiển thị 1-10 của 256 sản phẩm</span>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          dataSource={products}
          pagination={{
            current: 1,
            total: 256,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} sản phẩm`,
            pageSizeOptions: ['10', '25', '50'],
            className: 'px-6 py-4',
          }}
          className="[&_.ant-table-thead>tr>th]:bg-slate-50 [&_.ant-table-thead>tr>th]:text-xs [&_.ant-table-thead>tr>th]:uppercase [&_.ant-table-thead>tr>th]:font-bold [&_.ant-table-thead>tr>th]:tracking-wider [&_.ant-table-thead>tr>th]:text-slate-500 [&_.ant-table-tbody>tr:hover]:bg-slate-50/50"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Products */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">category</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Tổng sản phẩm</p>
            <p className="text-xl font-bold">1,245</p>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">warning</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Cảnh báo tồn kho thấp</p>
            <p className="text-xl font-bold">14</p>
          </div>
        </div>

        {/* Inventory Value */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
          <div>
            <p className="text-sm text-slate-500">Giá trị tồn kho</p>
            <p className="text-xl font-bold">4.2B ₫</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminProductManagementPage
