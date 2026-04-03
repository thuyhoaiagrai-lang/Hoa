import { Lesson, User, UserRole } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 's1',
    name: 'Nguyễn Văn An',
    role: UserRole.STUDENT,
    grade: 1,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=An',
    points: 1250
  },
  {
    id: 't1',
    name: 'Cô Nguyễn Thị Thuý Hoa',
    role: UserRole.TEACHER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hoa'
  },
  {
    id: 'a1',
    name: 'Quản trị viên',
    role: UserRole.ADMIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  }
];

export const MOCK_LESSONS: Lesson[] = [
  // Lớp 1 - Cánh Diều
  {
    id: 'l1-1',
    gradeId: 1,
    title: 'Học hát: Đội kèn tí hon',
    description: 'Sáng tác: Phan Huỳnh Điểu. Học hát và tập gõ đệm theo phách.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music1_1/400/225',
    category: 'lesson'
  },
  {
    id: 'l1-2',
    gradeId: 1,
    title: 'Học hát: Mời bạn vui múa ca',
    description: 'Sáng tác: Phạm Tuyên. Vận động cơ thể theo nhịp điệu.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music1_2/400/225',
    category: 'lesson'
  },
  {
    id: 'l1-v1',
    gradeId: 1,
    title: 'Khám phá âm thanh xung quanh em',
    description: 'Tìm hiểu về các loại âm thanh trong cuộc sống và tự nhiên.',
    videoUrl: 'https://youtu.be/LxIeHzDQ12E',
    thumbnail: 'https://img.youtube.com/vi/LxIeHzDQ12E/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v2',
    gradeId: 1,
    title: 'Học hát: Thật là hay',
    description: 'Học hát bài "Thật là hay" và tập gõ đệm theo nhịp.',
    videoUrl: 'https://youtu.be/Jk4nFLUueow',
    thumbnail: 'https://img.youtube.com/vi/Jk4nFLUueow/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v3',
    gradeId: 1,
    title: 'Nhạc cụ: Thanh phách và Song loan',
    description: 'Làm quen và thực hành gõ đệm với Thanh phách và Song loan.',
    videoUrl: 'https://youtu.be/vDPTxf17q4k',
    thumbnail: 'https://img.youtube.com/vi/vDPTxf17q4k/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v4',
    gradeId: 1,
    title: 'Học hát: Bạn ơi lắng nghe (Dân ca Ba Na)',
    description: 'Học hát bài "Bạn ơi lắng nghe" - Dân ca Ba Na.',
    videoUrl: 'https://youtu.be/V7txJA_LNBc',
    thumbnail: 'https://img.youtube.com/vi/V7txJA_LNBc/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v5',
    gradeId: 1,
    title: 'Thường thức âm nhạc: Câu chuyện về âm thanh',
    description: 'Nghe kể chuyện và tìm hiểu về các nhạc cụ âm nhạc.',
    videoUrl: 'https://youtu.be/i6ACeUwrIkQ',
    thumbnail: 'https://img.youtube.com/vi/i6ACeUwrIkQ/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v6',
    gradeId: 1,
    title: 'Ôn tập bài hát và Nhạc cụ',
    description: 'Củng cố kiến thức về các bài hát và cách sử dụng nhạc cụ.',
    videoUrl: 'https://youtu.be/msVvXdwCeKU',
    thumbnail: 'https://img.youtube.com/vi/msVvXdwCeKU/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v7',
    gradeId: 1,
    title: 'Học hát: Tìm bạn thân',
    description: 'Sáng tác: Việt Anh. Học hát và vận động theo nhạc.',
    videoUrl: 'https://youtu.be/t5ev6GgwjbA',
    thumbnail: 'https://img.youtube.com/vi/t5ev6GgwjbA/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l1-v8',
    gradeId: 1,
    title: 'Góc âm nhạc của em',
    description: 'Sáng tạo và biểu diễn các tiết mục âm nhạc yêu thích.',
    videoUrl: 'https://youtu.be/HR0PLsE1r0M',
    thumbnail: 'https://img.youtube.com/vi/HR0PLsE1r0M/mqdefault.jpg',
    category: 'lesson'
  },
  // Lớp 2 - Cánh Diều
  {
    id: 'l2-1',
    gradeId: 2,
    title: 'Bài hát: Ngày mùa vui',
    description: 'Dân ca Thái (Lời mới: Hoàng Lân). Học hát và gõ đệm theo nhịp.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music2_1/400/225',
    category: 'lesson'
  },
  {
    id: 'l2-2',
    gradeId: 2,
    title: 'Học hát: Chú chim nhỏ dễ thương',
    description: 'Nhạc Pháp (Lời Việt: Anh Quân). Tập hát kết hợp vận động phụ họa.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music2_2/400/225',
    category: 'lesson'
  },
  {
    id: 'l2-v1',
    gradeId: 2,
    title: 'Học hát: Chú đỗ con',
    description: 'Học hát và vận động theo nhịp điệu bài hát Chú đỗ con.',
    videoUrl: 'https://youtu.be/Pw4yxBXQTUc',
    thumbnail: 'https://img.youtube.com/vi/Pw4yxBXQTUc/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v2',
    gradeId: 2,
    title: 'Học hát: Trên con đường đến trường',
    description: 'Sáng tác: Ngô Ngọc Báu. Tập hát và gõ đệm theo phách.',
    videoUrl: 'https://youtu.be/yr2C9CsXbbg',
    thumbnail: 'https://img.youtube.com/vi/yr2C9CsXbbg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v3',
    gradeId: 2,
    title: 'Học hát: Hoa lá mùa xuân',
    description: 'Sáng tác: Bảo Trọng. Học hát và cảm nhận vẻ đẹp thiên nhiên.',
    videoUrl: 'https://youtu.be/7pc3m8aC5KY',
    thumbnail: 'https://img.youtube.com/vi/7pc3m8aC5KY/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v4',
    gradeId: 2,
    title: 'Học hát: Chim chích bông',
    description: 'Nhạc: Văn Dung - Lời: Nguyễn Viết Bình. Tập hát vui tươi.',
    videoUrl: 'https://youtu.be/7ZTtVUB2MQE',
    thumbnail: 'https://img.youtube.com/vi/7ZTtVUB2MQE/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v5',
    gradeId: 2,
    title: 'Học hát: Chú ếch con',
    description: 'Sáng tác: Phan Nhân. Học hát và biểu diễn phụ họa.',
    videoUrl: 'https://youtu.be/IHp07RZUmg8',
    thumbnail: 'https://img.youtube.com/vi/IHp07RZUmg8/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v6',
    gradeId: 2,
    title: 'Học hát: Cộc cách tùng rinh',
    description: 'Sáng tác: Phan Trần Bảng. Tìm hiểu về các nhạc cụ gõ.',
    videoUrl: 'https://youtu.be/mbZNv1Qz-tg',
    thumbnail: 'https://img.youtube.com/vi/mbZNv1Qz-tg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v7',
    gradeId: 2,
    title: 'Học hát: Thật là hay (Lớp 2)',
    description: 'Sáng tác: Hoàng Long. Ôn tập và biểu diễn bài hát.',
    videoUrl: 'https://youtu.be/q_xjwGjesyA',
    thumbnail: 'https://img.youtube.com/vi/q_xjwGjesyA/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l2-v8',
    gradeId: 2,
    title: 'Học hát: Múa vui',
    description: 'Sáng tác: Lưu Hữu Phước. Tập hát và múa tập thể.',
    videoUrl: 'https://youtu.be/emcZKQhaVGc',
    thumbnail: 'https://img.youtube.com/vi/emcZKQhaVGc/mqdefault.jpg',
    category: 'lesson'
  },
  // Lớp 3 - Cánh Diều
  {
    id: 'l3-1',
    gradeId: 3,
    title: 'Học hát: Bài ca đi học',
    description: 'Sáng tác: Phan Trần Bảng. Học hát và tập gõ đệm theo tiết tấu.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music3_1/400/225',
    category: 'lesson'
  },
  {
    id: 'l3-2',
    gradeId: 3,
    title: 'Học hát: Gà gáy',
    description: 'Dân ca Cống (Lai Châu). Học hát và tìm hiểu về nhạc cụ dân tộc.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music3_2/400/225',
    category: 'lesson'
  },
  {
    id: 'l3-v1',
    gradeId: 3,
    title: 'Học hát: Em yêu trường em',
    description: 'Sáng tác: Hoàng Vân. Học hát và cảm nhận tình yêu mái trường.',
    videoUrl: 'https://youtu.be/yVzQMeCyopQ',
    thumbnail: 'https://img.youtube.com/vi/yVzQMeCyopQ/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v2',
    gradeId: 3,
    title: 'Học hát: Cùng múa hát dưới trăng',
    description: 'Sáng tác: Hoàng Lân. Học hát và vận động theo nhịp điệu.',
    videoUrl: 'https://youtu.be/YIMzLsQe6kg',
    thumbnail: 'https://img.youtube.com/vi/YIMzLsQe6kg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v3',
    gradeId: 3,
    title: 'Học hát: Chị Ong Nâu và em bé',
    description: 'Sáng tác: Tân Huyền. Học hát vui tươi và hồn nhiên.',
    videoUrl: 'https://youtu.be/AONlEFO2AlE',
    thumbnail: 'https://img.youtube.com/vi/AONlEFO2AlE/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v4',
    gradeId: 3,
    title: 'Học hát: Con chim non',
    description: 'Dân ca Pháp. Học hát và tập gõ đệm theo phách.',
    videoUrl: 'https://youtu.be/HiUDUBvpCyg',
    thumbnail: 'https://img.youtube.com/vi/HiUDUBvpCyg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v5',
    gradeId: 3,
    title: 'Học hát: Ngày mùa vui (Lớp 3)',
    description: 'Dân ca Thái. Học hát và tìm hiểu về văn hóa dân tộc.',
    videoUrl: 'https://youtu.be/a1M9fAomyPs',
    thumbnail: 'https://img.youtube.com/vi/a1M9fAomyPs/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v6',
    gradeId: 3,
    title: 'Học hát: Lớp chúng ta đoàn kết',
    description: 'Sáng tác: Mộng Lân. Học hát và thắt chặt tình đoàn kết.',
    videoUrl: 'https://youtu.be/_ZqsrAsOfSU',
    thumbnail: 'https://img.youtube.com/vi/_ZqsrAsOfSU/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v7',
    gradeId: 3,
    title: 'Học hát: Đếm sao',
    description: 'Sáng tác: Văn Chung. Học hát và tập gõ đệm theo nhịp.',
    videoUrl: 'https://youtu.be/nh3atATJb3c',
    thumbnail: 'https://img.youtube.com/vi/nh3atATJb3c/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l3-v8',
    gradeId: 3,
    title: 'Học hát: Gà gáy (Phiên bản mới)',
    description: 'Dân ca Cống. Ôn tập và biểu diễn bài hát.',
    videoUrl: 'https://youtu.be/o23r5v4rOcs',
    thumbnail: 'https://img.youtube.com/vi/o23r5v4rOcs/mqdefault.jpg',
    category: 'lesson'
  },
  // Lớp 4 - Cánh Diều
  {
    id: 'l4-1',
    gradeId: 4,
    title: 'Học hát: Em yêu trường em (Lớp 4)',
    description: 'Sáng tác: Hoàng Vân. Học hát và tập biểu diễn nhóm.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music4_1/400/225',
    category: 'lesson'
  },
  {
    id: 'l4-v1',
    gradeId: 4,
    title: 'Học hát: Khăn quàng thắm mãi vai em',
    description: 'Sáng tác: Ngô Ngọc Báu. Học hát và tập gõ đệm.',
    videoUrl: 'https://youtu.be/d0VZ2GyvHw4',
    thumbnail: 'https://img.youtube.com/vi/d0VZ2GyvHw4/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v2',
    gradeId: 4,
    title: 'Học hát: Em yêu hòa bình',
    description: 'Sáng tác: Nguyễn Đức Toàn. Học hát và cảm nhận giai điệu.',
    videoUrl: 'https://youtu.be/R_Ev-w0SDL0',
    thumbnail: 'https://img.youtube.com/vi/R_Ev-w0SDL0/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v3',
    gradeId: 4,
    title: 'Học hát: Bạn ơi lắng nghe (Lớp 4)',
    description: 'Dân ca Ba Na. Học hát và tìm hiểu về dân ca Tây Nguyên.',
    videoUrl: 'https://youtu.be/uN2mfo1lyCY',
    thumbnail: 'https://img.youtube.com/vi/uN2mfo1lyCY/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v4',
    gradeId: 4,
    title: 'Học hát: Chim sáo',
    description: 'Dân ca Khmer Nam Bộ. Học hát và vận động theo nhạc.',
    videoUrl: 'https://youtu.be/FYw9EGk67KY',
    thumbnail: 'https://img.youtube.com/vi/FYw9EGk67KY/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v5',
    gradeId: 4,
    title: 'Học hát: Chú voi con ở Bản Đôn',
    description: 'Sáng tác: Phạm Tuyên. Học hát vui tươi và nhí nhảnh.',
    videoUrl: 'https://youtu.be/3HmGi-uNn80',
    thumbnail: 'https://img.youtube.com/vi/3HmGi-uNn80/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v6',
    gradeId: 4,
    title: 'Học hát: Thiếu nhi thế giới liên hoan',
    description: 'Sáng tác: Lưu Hữu Phước. Học hát và thắt chặt tình hữu nghị.',
    videoUrl: 'https://youtu.be/r1TZ797XyJg',
    thumbnail: 'https://img.youtube.com/vi/r1TZ797XyJg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-v7',
    gradeId: 4,
    title: 'Học hát: Bàn tay mẹ',
    description: 'Nhạc: Bùi Đình Thảo - Lời: Tạ Hữu Yên. Học hát truyền cảm.',
    videoUrl: 'https://youtu.be/Q74QjVvbflI',
    thumbnail: 'https://img.youtube.com/vi/Q74QjVvbflI/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l4-r1',
    gradeId: 4,
    title: 'Recorder: Thực hành nốt Si, La, Sol',
    description: 'Luyện tập thổi các nốt cơ bản trên sáo Recorder.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/recorder4/400/225',
    category: 'recorder'
  },
  {
    id: 'l4-r2',
    gradeId: 4,
    title: 'Recorder: Thực hành nốt Đô 2',
    description: 'Luyện tập thổi nốt Đô 2 trên sáo Recorder.',
    videoUrl: 'https://youtu.be/gHpsJQg_2Nk',
    thumbnail: 'https://img.youtube.com/vi/gHpsJQg_2Nk/mqdefault.jpg',
    category: 'recorder'
  },
  {
    id: 'l4-r3',
    gradeId: 4,
    title: 'Recorder: Thực hành nốt Rê 2',
    description: 'Luyện tập thổi nốt Rê 2 trên sáo Recorder.',
    videoUrl: 'https://youtu.be/DT3iLk96BPg',
    thumbnail: 'https://img.youtube.com/vi/DT3iLk96BPg/mqdefault.jpg',
    category: 'recorder'
  },
  {
    id: 'l4-r4',
    gradeId: 4,
    title: 'Recorder: Ôn tập các nốt Si, La, Sol, Đô 2, Rê 2',
    description: 'Củng cố kỹ thuật thổi các nốt đã học.',
    videoUrl: 'https://youtu.be/RrFgZC2mF_8',
    thumbnail: 'https://img.youtube.com/vi/RrFgZC2mF_8/mqdefault.jpg',
    category: 'recorder'
  },
  {
    id: 'l4-m1',
    gradeId: 4,
    title: 'Melodica: Bài thực hành số 1 - Lớp 4',
    description: 'Thực hành kèn phím theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/RXw2Fw8_274?si=4g5XfkMlNyJyuzEp',
    thumbnail: 'https://img.youtube.com/vi/RXw2Fw8_274/mqdefault.jpg',
    category: 'melodica'
  },
  {
    id: 'l4-m2',
    gradeId: 4,
    title: 'Melodica: Bài thực hành số 2 - Lớp 4',
    description: 'Thực hành kèn phím theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/lju7XKeAhew?si=HvADifqz7AdN5fAi',
    thumbnail: 'https://img.youtube.com/vi/lju7XKeAhew/mqdefault.jpg',
    category: 'melodica'
  },
  // Lớp 5 - Cánh Diều
  {
    id: 'l5-1',
    gradeId: 5,
    title: 'Học hát: Reo vang bình minh',
    description: 'Sáng tác: Lưu Hữu Phước. Học hát và tập gõ đệm theo nhịp 2/4.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/music5_1/400/225',
    category: 'lesson'
  },
  {
    id: 'l5-v1',
    gradeId: 5,
    title: 'Học hát: Hãy giữ cho em bầu trời xanh',
    description: 'Sáng tác: Huy Trân. Học hát và cảm nhận thông điệp hòa bình.',
    videoUrl: 'https://youtu.be/ulFcdWWO08o',
    thumbnail: 'https://img.youtube.com/vi/ulFcdWWO08o/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v2',
    gradeId: 5,
    title: 'Học hát: Con chim hay hót',
    description: 'Sáng tác: Phan Huỳnh Điểu. Học hát vui tươi và nhí nhảnh.',
    videoUrl: 'https://youtu.be/jwjjXttiUeo',
    thumbnail: 'https://img.youtube.com/vi/jwjjXttiUeo/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v3',
    gradeId: 5,
    title: 'Học hát: Những bông hoa những bài ca',
    description: 'Sáng tác: Hoàng Long. Bài hát tri ân thầy cô giáo.',
    videoUrl: 'https://youtu.be/NTTlz4taTkg',
    thumbnail: 'https://img.youtube.com/vi/NTTlz4taTkg/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v4',
    gradeId: 5,
    title: 'Học hát: Ước mơ',
    description: 'Nhạc Trung Quốc - Lời Việt: An Hòa. Học hát và nuôi dưỡng ước mơ.',
    videoUrl: 'https://youtu.be/hZJrOBvp1Y0',
    thumbnail: 'https://img.youtube.com/vi/hZJrOBvp1Y0/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v5',
    gradeId: 5,
    title: 'Học hát: Màu xanh quê hương',
    description: 'Dân ca Khmer. Học hát và tìm hiểu về âm nhạc dân tộc.',
    videoUrl: 'https://youtu.be/L_fiENTwDXs',
    thumbnail: 'https://img.youtube.com/vi/L_fiENTwDXs/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v6',
    gradeId: 5,
    title: 'Học hát: Em vẫn nhớ trường xưa',
    description: 'Sáng tác: Thanh Sơn. Học hát và nhớ về kỷ niệm mái trường.',
    videoUrl: 'https://youtu.be/k-d-dUpAK10',
    thumbnail: 'https://img.youtube.com/vi/k-d-dUpAK10/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v7',
    gradeId: 5,
    title: 'Học hát: Tre ngà bên Lăng Bác',
    description: 'Sáng tác: Hàn Ngọc Bích. Học hát truyền cảm và thành kính.',
    videoUrl: 'https://youtu.be/Q4G_fRrzWdQ',
    thumbnail: 'https://img.youtube.com/vi/Q4G_fRrzWdQ/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-v8',
    gradeId: 5,
    title: 'Học hát: Hát dưới cờ trung học',
    description: 'Sáng tác: Lưu Hữu Phước. Học hát hành khúc mạnh mẽ.',
    videoUrl: 'https://youtu.be/ZGhEH9Of_rI',
    thumbnail: 'https://img.youtube.com/vi/ZGhEH9Of_rI/mqdefault.jpg',
    category: 'lesson'
  },
  {
    id: 'l5-m1',
    gradeId: 5,
    title: 'Melodica: Bài thực hành số 1',
    description: 'Luyện ngón và thổi các nốt Đồ - Rê - Mi - Pha - Sol.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/melodica5/400/225',
    category: 'melodica'
  },
  {
    id: 'l5-r1',
    gradeId: 5,
    title: 'Recorder: Thực hành nốt Đô 2 và Rê 2',
    description: 'Luyện tập thổi các nốt cao trên sáo Recorder.',
    videoUrl: 'https://youtu.be/zCAM7DByVO4',
    thumbnail: 'https://img.youtube.com/vi/zCAM7DByVO4/mqdefault.jpg',
    category: 'recorder'
  },
  // Piano chung
  {
    id: 'piano-basic',
    gradeId: 1,
    title: 'Piano: Làm quen với bàn phím',
    description: 'Nhận biết các phím trắng và phím đen trên đàn Piano.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/piano_basic/400/225',
    category: 'piano'
  },
  // Bài đọc nhạc - Lớp 1
  {
    id: 'r1-1',
    gradeId: 1,
    title: 'Bài đọc nhạc số 1 - Lớp 1',
    description: 'Làm quen với các nốt nhạc cơ bản qua hình ảnh và âm thanh.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/reading1_1/400/225',
    category: 'reading'
  },
  {
    id: 'r1-2',
    gradeId: 1,
    title: 'Bài đọc nhạc số 2 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/pC7jSUGhq2E?si=QrvMtEIsbaf9ZW3o',
    thumbnail: 'https://img.youtube.com/vi/pC7jSUGhq2E/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-3',
    gradeId: 1,
    title: 'Bài đọc nhạc số 3 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/gngZekRONBU?si=sDvpYVY3H4FgSOah',
    thumbnail: 'https://img.youtube.com/vi/gngZekRONBU/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-4',
    gradeId: 1,
    title: 'Bài đọc nhạc số 4 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/YDuzB973DhY?si=UbvGUT2vWhzjbkOm',
    thumbnail: 'https://img.youtube.com/vi/YDuzB973DhY/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-5',
    gradeId: 1,
    title: 'Bài đọc nhạc số 5 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/3iH1qDjZV2o?si=gHozO11j3WtjAug1',
    thumbnail: 'https://img.youtube.com/vi/3iH1qDjZV2o/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-6',
    gradeId: 1,
    title: 'Bài đọc nhạc số 6 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/wYRepE-QeXw?si=Olr1ftCrpyLy_wMK',
    thumbnail: 'https://img.youtube.com/vi/wYRepE-QeXw/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-7',
    gradeId: 1,
    title: 'Bài đọc nhạc số 7 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/ARfDJ09wI8g?si=GJps6zG0ONHkDI-a',
    thumbnail: 'https://img.youtube.com/vi/ARfDJ09wI8g/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-8',
    gradeId: 1,
    title: 'Bài đọc nhạc số 8 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/UsoCM6oiIHU?si=CJKNs8L89MRt61al',
    thumbnail: 'https://img.youtube.com/vi/UsoCM6oiIHU/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-9',
    gradeId: 1,
    title: 'Bài đọc nhạc số 9 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/v9ulRCZEAtw?si=HsJYEm5OZ8tZTLXb',
    thumbnail: 'https://img.youtube.com/vi/v9ulRCZEAtw/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-10',
    gradeId: 1,
    title: 'Bài đọc nhạc số 10 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/9lIZlXDoygk?si=-4-Li1avZeeBxp_g',
    thumbnail: 'https://img.youtube.com/vi/9lIZlXDoygk/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r1-11',
    gradeId: 1,
    title: 'Bài đọc nhạc số 11 - Lớp 1',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/PRxJBrCjI7Y?si=P5UUASupfR2amEmt',
    thumbnail: 'https://img.youtube.com/vi/PRxJBrCjI7Y/mqdefault.jpg',
    category: 'reading'
  },
  // Bài đọc nhạc - Lớp 2
  {
    id: 'r2-1',
    gradeId: 2,
    title: 'Bài đọc nhạc số 1 - Lớp 2',
    description: 'Thực hành đọc các nốt nhạc trên khuông nhạc.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/reading2_1/400/225',
    category: 'reading'
  },
  {
    id: 'r2-2',
    gradeId: 2,
    title: 'Bài đọc nhạc số 2 - Lớp 2',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/xjruMKs0_Ew?si=jCbrdyyjp2JoHA2M',
    thumbnail: 'https://img.youtube.com/vi/xjruMKs0_Ew/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r2-3',
    gradeId: 2,
    title: 'Bài đọc nhạc số 3 - Lớp 2',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/MmQDk6OWvYc?si=faG2N04hxTX_kuWo',
    thumbnail: 'https://img.youtube.com/vi/MmQDk6OWvYc/mqdefault.jpg',
    category: 'reading'
  },
  // Bài đọc nhạc - Lớp 3
  {
    id: 'r3-1',
    gradeId: 3,
    title: 'Bài đọc nhạc số 1 - Lớp 3',
    description: 'Luyện tập đọc nhạc kết hợp gõ đệm theo phách.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/reading3_1/400/225',
    category: 'reading'
  },
  {
    id: 'r3-2',
    gradeId: 3,
    title: 'Bài đọc nhạc số 2 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/QdKBiN8XMhQ?si=vIChCzmB9up4990u',
    thumbnail: 'https://img.youtube.com/vi/QdKBiN8XMhQ/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r3-3',
    gradeId: 3,
    title: 'Bài đọc nhạc số 3 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/z503P8UNcG4?si=-QYKp9ypM84c-WaO',
    thumbnail: 'https://img.youtube.com/vi/z503P8UNcG4/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r3-4',
    gradeId: 3,
    title: 'Bài đọc nhạc số 4 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/-JootvtQiAI?si=ChgDor2yZImXmYaB',
    thumbnail: 'https://img.youtube.com/vi/-JootvtQiAI/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r3-5',
    gradeId: 3,
    title: 'Bài đọc nhạc số 5 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/XyMXTF-D8WY?si=Tw1eLBRkjU3aaJIE',
    thumbnail: 'https://img.youtube.com/vi/XyMXTF-D8WY/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r3-6',
    gradeId: 3,
    title: 'Bài đọc nhạc số 6 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/_AEEwPlpDfI?si=fxPmMfljXWhhHnE9',
    thumbnail: 'https://img.youtube.com/vi/_AEEwPlpDfI/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r3-7',
    gradeId: 3,
    title: 'Bài đọc nhạc số 7 - Lớp 3',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/1jk7A7M4fZA?si=XY9ZimDWBiPi-Uuf',
    thumbnail: 'https://img.youtube.com/vi/1jk7A7M4fZA/mqdefault.jpg',
    category: 'reading'
  },
  // Bài đọc nhạc - Lớp 4
  {
    id: 'r4-1',
    gradeId: 4,
    title: 'Bài đọc nhạc số 1 - Lớp 4',
    description: 'Thực hành đọc nhạc với các cao độ và trường độ phức tạp hơn.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/reading4_1/400/225',
    category: 'reading'
  },
  {
    id: 'r4-2',
    gradeId: 4,
    title: 'Bài đọc nhạc số 2 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/RpUdoaK7Odc?si=AKguh8d5vFoGQ1GF',
    thumbnail: 'https://img.youtube.com/vi/RpUdoaK7Odc/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-3',
    gradeId: 4,
    title: 'Bài đọc nhạc số 3 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/BtxKpwMvHiU?si=Yij_WxLhoiObwBTj',
    thumbnail: 'https://img.youtube.com/vi/BtxKpwMvHiU/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-4',
    gradeId: 4,
    title: 'Bài đọc nhạc số 4 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/WOPbJBxb4tY?si=TSiwGCeHdAAyVaWb',
    thumbnail: 'https://img.youtube.com/vi/WOPbJBxb4tY/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-5',
    gradeId: 4,
    title: 'Bài đọc nhạc số 5 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/vRh5KPx41qM?si=pHRNFi26nexY8Rie',
    thumbnail: 'https://img.youtube.com/vi/vRh5KPx41qM/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-6',
    gradeId: 4,
    title: 'Bài đọc nhạc số 6 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/nnxvdFBrcmw?si=LPubL86haSqGSYvL',
    thumbnail: 'https://img.youtube.com/vi/nnxvdFBrcmw/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-7',
    gradeId: 4,
    title: 'Bài đọc nhạc số 7 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/8YgusqFxJZI?si=2bsZQzyttonUWR3y',
    thumbnail: 'https://img.youtube.com/vi/8YgusqFxJZI/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-8',
    gradeId: 4,
    title: 'Bài đọc nhạc số 8 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/aN3azpO-7ZM?si=_UFgwLwswxa7kPi_',
    thumbnail: 'https://img.youtube.com/vi/aN3azpO-7ZM/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r4-9',
    gradeId: 4,
    title: 'Bài đọc nhạc số 9 - Lớp 4',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/0NE8AA1ech0?si=rLnbLR46_D905yDd',
    thumbnail: 'https://img.youtube.com/vi/0NE8AA1ech0/mqdefault.jpg',
    category: 'reading'
  },
  // Bài đọc nhạc - Lớp 5
  {
    id: 'r5-1',
    gradeId: 5,
    title: 'Bài đọc nhạc số 1 - Lớp 5',
    description: 'Hoàn thiện kỹ năng đọc nhạc và cảm thụ âm nhạc.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/reading5_1/400/225',
    category: 'reading'
  },
  {
    id: 'r5-2',
    gradeId: 5,
    title: 'Bài đọc nhạc số 2 - Lớp 5',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/BwPf_obUIcY?si=U1FJ5foN7yq89tQj',
    thumbnail: 'https://img.youtube.com/vi/BwPf_obUIcY/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r5-3',
    gradeId: 5,
    title: 'Bài đọc nhạc số 3 - Lớp 5',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/E0NwH_hivQc?si=HmZ2e31IW3c4IXWE',
    thumbnail: 'https://img.youtube.com/vi/E0NwH_hivQc/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r5-4',
    gradeId: 5,
    title: 'Bài đọc nhạc số 4 - Lớp 5',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/JfkNIqUgyDc?si=5nxge03b6RXNCeNs',
    thumbnail: 'https://img.youtube.com/vi/JfkNIqUgyDc/mqdefault.jpg',
    category: 'reading'
  },
  {
    id: 'r5-5',
    gradeId: 5,
    title: 'Bài đọc nhạc số 5 - Lớp 5',
    description: 'Thực hành đọc nhạc theo video hướng dẫn.',
    videoUrl: 'https://youtu.be/eyT4lZQF7IA?si=j8WfHDW4FGIzbicN',
    thumbnail: 'https://img.youtube.com/vi/eyT4lZQF7IA/mqdefault.jpg',
    category: 'reading'
  },
  // Thường thức âm nhạc - Lớp 1
  {
    id: 'a1-1',
    gradeId: 1,
    title: 'Câu chuyện âm nhạc: Cá heo và âm nhạc',
    description: 'Tìm hiểu về khả năng cảm nhận âm nhạc của loài cá heo.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/app1_1/400/225',
    category: 'appreciation'
  },
  // Thường thức âm nhạc - Lớp 2
  {
    id: 'a2-1',
    gradeId: 2,
    title: 'Câu chuyện âm nhạc: Ước mơ của bạn nhỏ',
    description: 'Câu chuyện về tình yêu âm nhạc và ước mơ trở thành nghệ sĩ.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/app2_1/400/225',
    category: 'appreciation'
  },
  // Thường thức âm nhạc - Lớp 3
  {
    id: 'a3-1',
    gradeId: 3,
    title: 'Giới thiệu nhạc cụ dân tộc: Đàn Bầu',
    description: 'Tìm hiểu về cấu tạo và âm thanh đặc trưng của Đàn Bầu Việt Nam.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/app3_1/400/225',
    category: 'appreciation'
  },
  // Thường thức âm nhạc - Lớp 4
  {
    id: 'a4-1',
    gradeId: 4,
    title: 'Nhạc sĩ thiên tài: Wolfgang Amadeus Mozart',
    description: 'Cuộc đời và sự nghiệp của thần đồng âm nhạc Mozart.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/app4_1/400/225',
    category: 'appreciation'
  },
  // Thường thức âm nhạc - Lớp 5
  {
    id: 'a5-1',
    gradeId: 5,
    title: 'Nhạc sĩ Ludwig van Beethoven',
    description: 'Tìm hiểu về cuộc đời đầy nghị lực của nhạc sĩ Beethoven.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/app5_1/400/225',
    category: 'appreciation'
  }
];

export const CATEGORIES = [
  { id: 'lesson', name: 'Bài học chủ đề', icon: 'BookOpen' },
  { id: 'reading', name: 'Bài đọc nhạc', icon: 'Music2' },
  { id: 'piano', name: 'Piano Online', icon: 'Music' },
  { id: 'recorder', name: 'Sáo Recorder', icon: 'Wind', grades: [4, 5] },
  { id: 'melodica', name: 'Kèn Melodica', icon: 'Wind', grades: [4, 5] },
  { id: 'appreciation', name: 'Thường thức âm nhạc', icon: 'Library' }
];
