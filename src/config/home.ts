import { siteConfig } from '@/config/site';
export const home = {
  hero: {
    eyebrow: 'Tra cứu Tổ sư thiền',
    title: 'Chúng tôi có thể giúp gì?',
    description: 'Thông tin về giác giả, công án, kinh luận, thiên đường, địa danh, quán chay...',
    placeholder: siteConfig.searchPlaceholderText,
  },
  /** The chips under the hero search and the suggestions shown before anyone types. */
  /** Các thẻ (chip) nằm bên dưới phần tìm kiếm chính và các gợi ý hiển thị trước khi người dùng bắt đầu nhập nội dung. */
  popular: {
    label: 'Popular',
    categories: ['start-here'],
    limit: 4,
  },
  recent: {
    title: 'Cập nhật gần đây',
    description: 'Những thay đổi mới nhất trên tất cả các mục.',
    limit: 5,
  },
  /** The closing band. Remove an action to drop its button. */
  /** Phần cuối trang. Xóa một mục trong 'actions' để ẩn nút tương ứng. */
  support: {
    title: 'Không tìm thấy thông tin bạn cần?',
    description: 'Hãy tìm kiếm trên các trang sau đây.',
    actions: [
      { label: 'Thư viện Hoa Sen', href: 'https://thuvienhoasen.org/', variant: 'primary' },
      { label: 'Rộng Mở Tâm Hồn', href: 'https://rongmotamhon.net/Home.html', variant: 'primary' },
      { label: 'CBETA Online [zh-tw]', href: 'https://cbetaonline.dila.edu.tw/zh-tw/', variant: 'secondary' },
    ],
  },
} as const;
