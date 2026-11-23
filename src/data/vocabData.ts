import { VocabItem, VocabLevel } from '../types/toeic';
import { HR_VOCAB, OFFICE_VOCAB } from './vocab/hrOffice';
import { FINANCE_VOCAB, LOGISTICS_VOCAB } from './vocab/financeLogistics';
import { TRAVEL_VOCAB, CONTRACT_VOCAB } from './vocab/travelContracts';
import { MARKETING_VOCAB, SHOPPING_VOCAB, TECH_VOCAB } from './vocab/marketShopTech';
import { EVENTS_VOCAB, PART1_VOCAB, PART5_VOCAB } from './vocab/eventsPart1Part5';
import { ADVERB_ADJECTIVE_VOCAB } from './vocab/adverbsAdjectives';

// The original 30 words keep their v-01…v-30 ids so saved progress (mastered, bookmarks) survives.
const CORE_VOCAB: VocabItem[] = [
  // --- HR & EMPLOYMENT ---
  {
    id: 'v-01',
    word: 'applicant',
    phonetic: '/ˈæp.lə.kənt/',
    partOfSpeech: 'noun',
    meaning: 'người nộp đơn xin việc, ứng viên',
    exampleSentence: 'Over fifty qualified applicants submitted their resumes for the senior accountant position.',
    exampleTranslation: 'Hơn 50 ứng viên đủ tiêu chuẩn đã nộp sơ yếu lý lịch cho vị trí kế toán trưởng.',
    toeicCollocation: 'qualified applicant / successful applicant',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'HR & Tuyển dụng',
    synonyms: ['candidate', 'job seeker']
  },
  {
    id: 'v-02',
    word: 'candidate',
    phonetic: '/ˈkæn.dɪ.dət/',
    partOfSpeech: 'noun',
    meaning: 'ứng viên tiềm năng, người ứng cử',
    exampleSentence: 'The human resources panel interviewed six prospective candidates this afternoon.',
    exampleTranslation: 'Hội đồng nhân sự đã phỏng vấn sáu ứng viên tiềm năng vào chiều nay.',
    toeicCollocation: 'prospective candidate / ideal candidate',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'HR & Tuyển dụng',
    synonyms: ['applicant', 'interviewee']
  },
  {
    id: 'v-03',
    word: 'compensation',
    phonetic: '/ˌkɑːm.pənˈseɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'tiền lương bổng, chế độ đãi ngộ, tiền đền bù',
    exampleSentence: 'The firm offers a competitive compensation package including health insurance and stock options.',
    exampleTranslation: 'Công ty cung cấp gói đãi ngộ cạnh tranh bao gồm bảo hiểm y tế và quyền mua cổ phiếu.',
    toeicCollocation: 'compensation package / compensation and benefits (C&B)',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'HR & Tuyển dụng',
    synonyms: ['remuneration', 'salary', 'benefits']
  },
  {
    id: 'v-04',
    word: 'commute',
    phonetic: '/kəˈmjuːt/',
    partOfSpeech: 'verb',
    meaning: 'đi lại hàng ngày giữa nhà và nơi làm việc',
    exampleSentence: 'Many employees commute to the downtown headquarters by rapid transit trains.',
    exampleTranslation: 'Nhiều nhân viên đi làm đến trụ sở trung tâm bằng tàu điện nhanh.',
    toeicCollocation: 'daily commute / commute to work',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'HR & Tuyển dụng',
    synonyms: ['travel to work']
  },

  // --- OFFICE OPERATIONS & MANAGEMENT ---
  {
    id: 'v-05',
    word: 'accommodate',
    phonetic: '/əˈkɑː.mə.deɪt/',
    partOfSpeech: 'verb',
    meaning: 'đáp ứng (nhu cầu, yêu cầu), cung cấp chỗ ở / chứa được',
    exampleSentence: 'The conference hall is spacious enough to accommodate up to five hundred attendees.',
    exampleTranslation: 'Hội trường hội nghị đủ rộng rãi để chứa tới năm trăm người tham dự.',
    toeicCollocation: 'accommodate requests / accommodate visitors / accommodate needs',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Văn phòng & Công việc',
    synonyms: ['adapt', 'provide lodging', 'meet expectations']
  },
  {
    id: 'v-06',
    word: 'implement',
    phonetic: '/ˈɪm.plə.ment/',
    partOfSpeech: 'verb',
    meaning: 'triển khai, thực thi (kế hoạch, chính sách, hệ thống mới)',
    exampleSentence: 'The management decided to implement new security protocols starting next quarter.',
    exampleTranslation: 'Ban quản lý đã quyết định triển khai các quy định bảo mật mới bắt đầu từ quý tới.',
    toeicCollocation: 'implement a policy / implement changes / implement a system',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Văn phòng & Công việc',
    synonyms: ['execute', 'carry out', 'put into practice']
  },
  {
    id: 'v-07',
    word: 'postpone',
    phonetic: '/poʊstˈpoʊn/',
    partOfSpeech: 'verb',
    meaning: 'hoãn lại, trì hoãn (= delay, push back, put off)',
    exampleSentence: 'Due to severe weather conditions, the outdoor press conference was postponed until Monday.',
    exampleTranslation: 'Do thời tiết xấu, cuộc họp báo ngoài trời đã bị hoãn lại cho tới thứ Hai.',
    toeicCollocation: 'postpone an event / postpone a deadline (= push back)',
    frequency: 'Paraphrase Hay Gặp',
    topic: 'Văn phòng & Công việc',
    synonyms: ['delay', 'push back', 'put off', 'reschedule']
  },
  {
    id: 'v-08',
    word: 'renovation',
    phonetic: '/ˌren.əˈveɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự cải tạo, tu sửa, nâng cấp công trình',
    exampleSentence: 'The downtown branch will temporarily close during the two-week renovation period.',
    exampleTranslation: 'Chi nhánh trung tâm thành phố sẽ tạm thời đóng cửa trong suốt hai tuần cải tạo.',
    toeicCollocation: 'undergo renovation / building renovation (= remodeling)',
    frequency: 'Paraphrase Hay Gặp',
    topic: 'Văn phòng & Công việc',
    synonyms: ['remodeling', 'refurbishment', 'restoration']
  },
  {
    id: 'v-09',
    word: 'collaborate',
    phonetic: '/kəˈlæb.ə.reɪt/',
    partOfSpeech: 'verb',
    meaning: 'hợp tác, phối hợp cùng làm việc',
    exampleSentence: 'The engineering team collaborated with external designers to build the prototype.',
    exampleTranslation: 'Đội ngũ kỹ thuật đã hợp tác với các nhà thiết kế bên ngoài để tạo bản mẫu.',
    toeicCollocation: 'collaborate with someone / collaborate on a project',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Văn phòng & Công việc',
    synonyms: ['cooperate', 'team up', 'work together']
  },
  {
    id: 'v-10',
    word: 'supervise',
    phonetic: '/ˈsuː.pɚ.vaɪz/',
    partOfSpeech: 'verb',
    meaning: 'giám sát, chỉ đạo, quản lý trực tiếp',
    exampleSentence: 'Mr. Henderson was assigned to supervise the assembly line during the night shift.',
    exampleTranslation: 'Ông Henderson đã được phân công giám sát dây chuyền lắp ráp trong ca đêm.',
    toeicCollocation: 'supervise staff / supervise operations / directly supervise',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Văn phòng & Công việc',
    synonyms: ['oversee', 'manage', 'monitor']
  },

  // --- FINANCE & BUDGETING ---
  {
    id: 'v-11',
    word: 'reimburse',
    phonetic: '/ˌriː.ɪmˈbɝːs/',
    partOfSpeech: 'verb',
    meaning: 'hoàn trả, thanh toán lại (chi phí công tác, vé xe, tiền ăn)',
    exampleSentence: 'Employees must submit valid receipts to be reimbursed for travel expenses.',
    exampleTranslation: 'Nhân viên phải nộp hóa đơn hợp lệ để được hoàn trả các chi phí đi công tác.',
    toeicCollocation: 'reimburse expenses / request reimbursement',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['refund', 'compensate', 'repay']
  },
  {
    id: 'v-12',
    word: 'audit',
    phonetic: '/ˈɑː.dɪt/',
    partOfSpeech: 'noun',
    meaning: 'cuộc kiểm toán, sự kiểm tra sổ sách kế toán',
    exampleSentence: 'An independent accounting firm conducted an annual financial audit last month.',
    exampleTranslation: 'Một công ty kế toán độc lập đã tiến hành cuộc kiểm toán tài chính hàng năm vào tháng trước.',
    toeicCollocation: 'financial audit / conduct an audit / internal audit',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['inspection', 'review', 'examination']
  },
  {
    id: 'v-13',
    word: 'revenue',
    phonetic: '/ˈrev.ə.nuː/',
    partOfSpeech: 'noun',
    meaning: 'doanh thu, tổng thu nhập kinh doanh',
    exampleSentence: 'Quarterly sales revenue increased by twelve percent following the marketing rollout.',
    exampleTranslation: 'Doanh thu bán hàng theo quý đã tăng 12% sau chiến dịch ra mắt tiếp thị.',
    toeicCollocation: 'generate revenue / annual revenue / gross revenue',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['income', 'earnings', 'turnover']
  },
  {
    id: 'v-14',
    word: 'expenditure',
    phonetic: '/ɪkˈspen.də.tʃɚ/',
    partOfSpeech: 'noun',
    meaning: 'chi phí, khoản chi tiêu ngân sách',
    exampleSentence: 'The board approved a ceiling on capital expenditures for the upcoming fiscal year.',
    exampleTranslation: 'Hội đồng quản trị đã phê duyệt mức trần chi phí đầu tư cho năm tài chính sắp tới.',
    toeicCollocation: 'capital expenditure / reduce expenditure',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['spending', 'outlay', 'expenses']
  },
  {
    id: 'v-15',
    word: 'confidential',
    phonetic: '/ˌkɑːn.fəˈden.ʃəl/',
    partOfSpeech: 'adjective',
    meaning: 'bảo mật, tuyệt mật, bí mật nội bộ',
    exampleSentence: 'All client financial records are strictly confidential and stored on encrypted servers.',
    exampleTranslation: 'Tất cả hồ sơ tài chính của khách hàng đều được bảo mật nghiêm ngặt và lưu trên máy chủ mã hóa.',
    toeicCollocation: 'strictly confidential / confidential documents',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['private', 'classified', 'secret']
  },

  // --- LOGISTICS, SHIPPING & INVENTORY ---
  {
    id: 'v-16',
    word: 'inventory',
    phonetic: '/ˈɪn.vən.tɔːr.i/',
    partOfSpeech: 'noun',
    meaning: 'hàng tồn kho, bản kiểm kê hàng hóa',
    exampleSentence: 'The warehouse will be closed this weekend to allow staff to conduct the annual inventory count.',
    exampleTranslation: 'Nhà kho sẽ đóng cửa vào cuối tuần này để nhân viên tiến hành kiểm kê hàng tồn kho hàng năm.',
    toeicCollocation: 'conduct an inventory / inventory control / take inventory',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Vận chuyển & Kho bãi',
    synonyms: ['stock', 'merchandise', 'goods']
  },
  {
    id: 'v-17',
    word: 'consignment',
    phonetic: '/kənˈsaɪn.mənt/',
    partOfSpeech: 'noun',
    meaning: 'lô hàng gửi, lô hàng ký gửi vận chuyển',
    exampleSentence: 'The latest consignment of imported raw materials arrived safely at the port.',
    exampleTranslation: 'Lô hàng nguyên liệu nhập khẩu mới nhất đã cập cảng an toàn.',
    toeicCollocation: 'shipment on consignment / dispatch a consignment',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Vận chuyển & Kho bãi',
    synonyms: ['shipment', 'batch', 'cargo']
  },
  {
    id: 'v-18',
    word: 'fragile',
    phonetic: '/ˈfrædʒ.əl/',
    partOfSpeech: 'adjective',
    meaning: 'dễ vỡ, mỏng manh (cần ghi nhãn cẩn thận khi vận chuyển)',
    exampleSentence: 'Please mark the carton as fragile so the movers will handle it with extreme care.',
    exampleTranslation: 'Vui lòng đánh dấu thùng carton là hàng dễ vỡ để đội bốc vác xử lý cẩn thận.',
    toeicCollocation: 'fragile items / handle with care',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Vận chuyển & Kho bãi',
    synonyms: ['delicate', 'breakable']
  },
  {
    id: 'v-19',
    word: 'inspection',
    phonetic: '/ɪnˈspek.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự thanh tra, kiểm tra kỹ lưỡng chất lượng/an toàn',
    exampleSentence: 'A routine safety inspection will be conducted at the manufacturing facility on Friday.',
    exampleTranslation: 'Một đợt thanh tra an toàn định kỳ sẽ được tiến hành tại nhà máy sản xuất vào thứ Sáu.',
    toeicCollocation: 'safety inspection / pass an inspection / undergo an inspection',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Vận chuyển & Kho bãi',
    synonyms: ['examination', 'audit', 'checkup']
  },

  // --- CONTRACTS & NEGOTIATIONS ---
  {
    id: 'v-20',
    word: 'comply with',
    phonetic: '/kəmˈplaɪ wɪð/',
    partOfSpeech: 'collocation',
    meaning: 'tuân thủ, tuân theo (quy định, tiêu chuẩn an toàn, luật pháp)',
    exampleSentence: 'All contractors must comply with local building regulations and safety standards.',
    exampleTranslation: 'Tất cả các nhà thầu phải tuân thủ các quy định xây dựng địa phương và tiêu chuẩn an toàn.',
    toeicCollocation: 'comply with regulations / in compliance with',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Hợp đồng & Đàm phán',
    synonyms: ['abide by', 'adhere to', 'conform to']
  },
  {
    id: 'v-21',
    word: 'abide by',
    phonetic: '/əˈbaɪd baɪ/',
    partOfSpeech: 'collocation',
    meaning: 'tuân thủ, tôn trọng (thỏa thuận, quyết định của tòa án, hợp đồng)',
    exampleSentence: 'Both parties agreed to abide by the arbitrator\'s final decision without appeal.',
    exampleTranslation: 'Cả hai bên đã đồng ý tuân thủ phán quyết cuối cùng của trọng tài mà không kháng cáo.',
    toeicCollocation: 'abide by the terms / abide by an agreement',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Hợp đồng & Đàm phán',
    synonyms: ['comply with', 'follow', 'respect']
  },
  {
    id: 'v-22',
    word: 'warranty',
    phonetic: '/ˈwɔːr.ən.t̬i/',
    partOfSpeech: 'noun',
    meaning: 'chính sách bảo hành, phiếu bảo hành sản phẩm',
    exampleSentence: 'The manufacturer offers a two-year limited warranty on all mechanical parts.',
    exampleTranslation: 'Nhà sản xuất cung cấp chế độ bảo hành có giới hạn hai năm cho tất cả linh kiện cơ khí.',
    toeicCollocation: 'under warranty / extended warranty / void the warranty',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Hợp đồng & Đàm phán',
    synonyms: ['guarantee']
  },
  {
    id: 'v-23',
    word: 'stipulation',
    phonetic: '/ˌstɪp.jəˈleɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'điều khoản quy định bắt buộc trong hợp đồng',
    exampleSentence: 'The contract includes a strict stipulation regarding delivery deadlines.',
    exampleTranslation: 'Hợp đồng bao gồm một điều khoản quy định nghiêm ngặt về hạn chót giao hàng.',
    toeicCollocation: 'contractual stipulation / subject to stipulations',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Hợp đồng & Đàm phán',
    synonyms: ['clause', 'condition', 'requirement']
  },

  // --- MARKETING, ADVERTISING & SALES ---
  {
    id: 'v-24',
    word: 'specialize in',
    phonetic: '/ˈspeʃ.ə.laɪz ɪn/',
    partOfSpeech: 'collocation',
    meaning: 'chuyên về lĩnh vực / ngành nghề gì đó',
    exampleSentence: 'Our consulting firm specializes in digital transformation for retail businesses.',
    exampleTranslation: 'Công ty tư vấn của chúng tôi chuyên về chuyển đổi số cho các doanh nghiệp bán lẻ.',
    toeicCollocation: 'specialize in design / specialize in logistics',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tiếp thị & Bán hàng',
    synonyms: ['focus on', 'be an expert in']
  },
  {
    id: 'v-25',
    word: 'brochure',
    phonetic: '/broʊˈʃʊr/',
    partOfSpeech: 'noun',
    meaning: 'sách quảng cáo nhỏ, tờ gấp giới thiệu sản phẩm/dịch vụ',
    exampleSentence: 'Prospective clients can download an electronic brochure from our official website.',
    exampleTranslation: 'Khách hàng tiềm năng có thể tải về sách giới thiệu điện tử từ trang web chính thức.',
    toeicCollocation: 'promotional brochure / glossy brochure',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Tiếp thị & Bán hàng',
    synonyms: ['pamphlet', 'leaflet', 'flyer']
  },
  {
    id: 'v-26',
    word: 'demographic',
    phonetic: '/ˌdem.əˈɡræf.ɪk/',
    partOfSpeech: 'noun',
    meaning: 'nhóm đối tượng nhân khẩu học (độ tuổi, thu nhập, thói quen tiêu dùng)',
    exampleSentence: 'Our new advertisement is strategically tailored to appeal to the younger demographic.',
    exampleTranslation: 'Quảng cáo mới của chúng tôi được thiết kế mang tính chiến lược để thu hút nhóm nhân khẩu học trẻ.',
    toeicCollocation: 'target demographic / demographic profile',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tiếp thị & Bán hàng',
    synonyms: ['target audience', 'market segment']
  },

  // --- TRAVEL & HOSPITALITY ---
  {
    id: 'v-27',
    word: 'itinerary',
    phonetic: '/aɪˈtɪn.ə.rer.i/',
    partOfSpeech: 'noun',
    meaning: 'lịch trình chi tiết chuyến đi, lộ trình di chuyển',
    exampleSentence: 'The travel agency emailed the revised flight itinerary to all tour participants.',
    exampleTranslation: 'Đại lý du lịch đã gửi email lịch trình bay sửa đổi cho tất cả người tham gia tour.',
    toeicCollocation: 'travel itinerary / flight itinerary / detailed itinerary',
    frequency: 'Paraphrase Hay Gặp',
    topic: 'Du lịch & Dịch vụ',
    synonyms: ['schedule', 'agenda', 'travel plan']
  },
  {
    id: 'v-28',
    word: 'complimentary',
    phonetic: '/ˌkɑːm.pləˈmen.t̬ɚ.i/',
    partOfSpeech: 'adjective',
    meaning: 'miễn phí đi kèm dịch vụ (= free, at no cost)',
    exampleSentence: 'Guests staying on the executive floor enjoy complimentary continental breakfast every morning.',
    exampleTranslation: 'Khách lưu trú tại tầng thương gia được phục vụ bữa sáng miễn phí mỗi sáng.',
    toeicCollocation: 'complimentary breakfast / complimentary shuttle service / complimentary refreshments',
    frequency: 'Paraphrase Hay Gặp',
    topic: 'Du lịch & Dịch vụ',
    synonyms: ['free of charge', 'courtesy', 'no-cost']
  },
  {
    id: 'v-29',
    word: 'shuttle',
    phonetic: '/ˈʃʌt̬.əl/',
    partOfSpeech: 'noun',
    meaning: 'xe buýt đưa đón chặng ngắn (sân bay - khách sạn - trung tâm)',
    exampleSentence: 'A courtesy shuttle runs between the terminal and the rental car center every ten minutes.',
    exampleTranslation: 'Một xe buýt đưa đón chạy giữa nhà ga và trung tâm thuê xe cứ mỗi mười phút.',
    toeicCollocation: 'airport shuttle / shuttle bus / shuttle service',
    frequency: 'Top 500 Cực Phổ Biến',
    topic: 'Du lịch & Dịch vụ',
    synonyms: ['transfer bus', 'express transport']
  },
  {
    id: 'v-30',
    word: 'reluctant',
    phonetic: '/rɪˈlʌk.tənt/',
    partOfSpeech: 'adjective',
    meaning: 'ngập ngừng, miễn cưỡng, không sẵn lòng',
    exampleSentence: 'Investors were reluctant to fund the project without concrete financial projections.',
    exampleTranslation: 'Các nhà đầu tư đã ngần ngại tài trợ cho dự án khi chưa có dự phóng tài chính cụ thể.',
    toeicCollocation: 'reluctant to do something / reluctant agreement',
    frequency: 'Từ Khóa Ghi Điểm 650+',
    topic: 'Tài chính & Ngân sách',
    synonyms: ['hesitant', 'unwilling', 'disinclined']
  }
];

const CORE_EXTRAS: Record<string, { level: VocabLevel; grammar: string[]; wordFamily: string }> = {
  'v-01': { level: 'basic', grammar: ['applicant + for + vị trí', 'a qualified / successful applicant'], wordFamily: 'apply (v) → application (n) → applicant (n) → applicable (adj)' },
  'v-02': { level: 'basic', grammar: ['a candidate + for + vị trí', 'the ideal candidate + to V'], wordFamily: 'candidate (n) → candidacy (n)' },
  'v-03': { level: 'intermediate', grammar: ['compensation + for + N (đền bù cho)', 'compensate + sb + for + N (v)'], wordFamily: 'compensate (v) → compensation (n) → compensatory (adj)' },
  'v-04': { level: 'basic', grammar: ['commute + to / from + nơi', 'a + thời gian + commute (n)'], wordFamily: 'commute (v/n) → commuter (n)' },
  'v-05': { level: 'intermediate', grammar: ['accommodate + số người (chứa được)', 'accommodate + a request / needs (đáp ứng)'], wordFamily: 'accommodate (v) → accommodation (n) → accommodating (adj)' },
  'v-06': { level: 'intermediate', grammar: ['implement + a plan / policy / system', 'be implemented + by + thời gian'], wordFamily: 'implement (v) → implementation (n)' },
  'v-07': { level: 'basic', grammar: ['postpone + N / V-ing (KHÔNG + to V)', 'postpone + N + until / to + thời gian'], wordFamily: 'postpone (v) → postponement (n)' },
  'v-08': { level: 'intermediate', grammar: ['be under renovation = đang cải tạo', 'renovate + N (v)'], wordFamily: 'renovate (v) → renovation (n) → renovated (adj)' },
  'v-09': { level: 'intermediate', grammar: ['collaborate with + sb + on + N', 'in collaboration with + sb'], wordFamily: 'collaborate (v) → collaboration (n) → collaborative (adj) → collaborator (n)' },
  'v-10': { level: 'basic', grammar: ['supervise + sb / N', 'under the supervision of + sb'], wordFamily: 'supervise (v) → supervision (n) → supervisor (n) → supervisory (adj)' },
  'v-11': { level: 'intermediate', grammar: ['reimburse + sb + for + chi phí', 'be reimbursed for + N'], wordFamily: 'reimburse (v) → reimbursement (n) → reimbursable (adj)' },
  'v-12': { level: 'intermediate', grammar: ['conduct / carry out an audit', 'audit + N (v) = kiểm toán'], wordFamily: 'audit (n/v) → auditor (n)' },
  'v-13': { level: 'basic', grammar: ['revenue + from + N', 'generate / increase revenue'], wordFamily: 'revenue (n)' },
  'v-14': { level: 'advanced', grammar: ['expenditure + on + N', 'reduce / cut expenditure'], wordFamily: 'expend (v) → expenditure (n) → expense (n) → expensive (adj)' },
  'v-15': { level: 'intermediate', grammar: ['keep + N + confidential', 'strictly confidential'], wordFamily: 'confide (v) → confidence (n) → confidential (adj) → confidentiality (n)' },
  'v-16': { level: 'intermediate', grammar: ['take / conduct an inventory', 'inventory + of + hàng'], wordFamily: 'inventory (n)' },
  'v-17': { level: 'advanced', grammar: ['a consignment of + hàng', 'on consignment = hàng ký gửi'], wordFamily: 'consign (v) → consignment (n) → consignee (n)' },
  'v-18': { level: 'basic', grammar: ['fragile + items / goods', 'Handle with care: fragile'], wordFamily: 'fragile (adj) → fragility (n)' },
  'v-19': { level: 'basic', grammar: ['conduct / carry out an inspection of + N', 'inspect + N (v)'], wordFamily: 'inspect (v) → inspection (n) → inspector (n)' },
  'v-20': { level: 'intermediate', grammar: ['comply with + rules / regulations', 'in compliance with + N'], wordFamily: 'comply (v) → compliance (n) → compliant (adj)' },
  'v-21': { level: 'advanced', grammar: ['abide by + rules / decision', 'law-abiding (adj)'], wordFamily: 'abide (v)' },
  'v-22': { level: 'basic', grammar: ['be under warranty', 'a + số năm + warranty on + sản phẩm'], wordFamily: 'warrant (v) → warranty (n)' },
  'v-23': { level: 'advanced', grammar: ['stipulate + that + S + V (nguyên mẫu)', 'a stipulation + that + mệnh đề'], wordFamily: 'stipulate (v) → stipulation (n)' },
  'v-24': { level: 'basic', grammar: ['specialize in + N / V-ing', 'be specialized in + N'], wordFamily: 'special (adj) → specialize (v) → specialist (n) → specialty (n)' },
  'v-25': { level: 'basic', grammar: ['a brochure + about / on + N', 'distribute brochures'], wordFamily: 'brochure (n)' },
  'v-26': { level: 'advanced', grammar: ['target + a demographic', 'demographic + data / group'], wordFamily: 'demography (n) → demographic (n/adj) → demographics (n)' },
  'v-27': { level: 'intermediate', grammar: ['an itinerary + for + chuyến đi', 'on the itinerary'], wordFamily: 'itinerary (n)' },
  'v-28': { level: 'intermediate', grammar: ['complimentary + breakfast / parking / shuttle', 'Đừng nhầm: complementary = bổ sung cho nhau'], wordFamily: 'compliment (n/v) → complimentary (adj)' },
  'v-29': { level: 'basic', grammar: ['take a shuttle + to + nơi', 'shuttle + between A and B (v)'], wordFamily: 'shuttle (n/v)' },
  'v-30': { level: 'intermediate', grammar: ['be reluctant to V', 'reluctantly (adv) agree'], wordFamily: 'reluctant (adj) → reluctantly (adv) → reluctance (n)' },
};

const LEVEL_ORDER: Record<VocabLevel, number> = { basic: 0, intermediate: 1, advanced: 2 };

const ALL_WORDS: VocabItem[] = [
  ...CORE_VOCAB.map(item => ({ ...item, ...CORE_EXTRAS[item.id] })),
  ...HR_VOCAB,
  ...OFFICE_VOCAB,
  ...FINANCE_VOCAB,
  ...LOGISTICS_VOCAB,
  ...TRAVEL_VOCAB,
  ...CONTRACT_VOCAB,
  ...MARKETING_VOCAB,
  ...SHOPPING_VOCAB,
  ...TECH_VOCAB,
  ...EVENTS_VOCAB,
  ...PART1_VOCAB,
  ...PART5_VOCAB,
  ...ADVERB_ADJECTIVE_VOCAB,
];

/** Built-in word bank, ordered basic → intermediate → advanced (stable within a level). */
export const HIGH_FREQUENCY_VOCAB: VocabItem[] = ALL_WORDS
  .map((item, i) => ({ item, i }))
  .sort((a, b) => LEVEL_ORDER[a.item.level ?? 'intermediate'] - LEVEL_ORDER[b.item.level ?? 'intermediate'] || a.i - b.i)
  .map(({ item }) => item);

export const VOCAB_BY_ID: Record<string, VocabItem> = Object.fromEntries(HIGH_FREQUENCY_VOCAB.map(v => [v.id, v]));
