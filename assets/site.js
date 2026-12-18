const root = document.documentElement;
const appearance = document.querySelector('#appearance');
const languageSelect = document.querySelector('#site-language');

const translations = {
  en: {
    dark: 'Dark mode', light: 'Light mode', nav: 'Main navigation',
    language: 'Language', profiles: 'Contact and profiles', cvDownload: 'Download CV',
  },
  vi: {
    skip: 'Chuyển đến nội dung', dark: 'Giao diện tối', light: 'Giao diện sáng',
    nav: 'Điều hướng chính', language: 'Ngôn ngữ', profiles: 'Liên hệ và hồ sơ',
    publications: 'Công bố khoa học', projects: 'Dự án', education: 'Học vấn', awards: 'Danh hiệu và giải thưởng',
    degree: 'Cử nhân Điện toán Nâng cao', university: 'Đại học Sydney',
    location: 'Sydney, Úc', cv: 'CV', cvDownload: 'Tải CV (tiếng Anh)', email: 'Email', about: 'Giới thiệu',
    bio: 'Tôi đang hoàn thành chương trình Cử nhân Điện toán Nâng cao tại Đại học Sydney, chuyên ngành Khoa học Dữ liệu Tính toán. Tôi nghiên cứu hiệu năng của các mô hình thị giác–ngôn ngữ trong những điều kiện đánh giá khác nhau và ảnh hưởng của tín hiệu ngôn ngữ đến khả năng nhận dạng hình ảnh.',
    interest: 'Tôi quan tâm đến thị giác máy tính, học đa phương thức và đánh giá mô hình, đồng thời sẵn sàng tìm hiểu các hướng nghiên cứu liên quan.',
    dictaStatus: 'Đã được chấp nhận',
    dictaVenue: 'Hội nghị Quốc tế về Điện toán Hình ảnh Kỹ thuật số: Kỹ thuật và Ứng dụng (DICTA 2026)',
    dictaTitle: 'Đánh giá sự phù hợp giữa checkpoint và độ phân giải trong các mô hình thị giác–ngôn ngữ hai bộ mã hóa cố định: Độ chính xác và chi phí theo quy trình đo đã ghi nhận',
    scientificReportsTitle: 'Phát triển và đánh giá trên nhiều đoàn hệ một mô hình học sâu đa phương thức để phân loại tình trạng ER, PR và HER2 trong ung thư vú',
    publicationHeading: 'Công bố khoa học và bản thảo',
    mljTitle: 'Chứng minh mức cải thiện hiệu suất phân đoạn ảnh khi thay đổi trọng số của bộ dữ liệu đánh giá',
    submitted: 'Đã gửi đến tạp chí',
    umbTitle: 'So sánh CUB-SR với phương pháp hạ ngưỡng phân loại của ConvNeXt trên ảnh siêu âm vú',
    preparing: 'Đang chuẩn bị bản thảo cho tạp chí',
    thesisResult: 'Đã trình bày luận văn, đang chờ kết quả chính thức.',
    peerReview: 'Bản thảo đang được phản biện',
    code: 'Mã nguồn và kết quả',
    thesisStatus: 'Luận văn Honours',
    thesisTitle: 'Ngữ nghĩa ngôn ngữ có thực sự cải thiện phân đoạn ảnh khi thích nghi miền bán giám sát?',
    supervisors: 'Người hướng dẫn: TS Ravihansa Rajapakse và TS Ali Anaissi',
    premierTitle: 'Phân tích kết quả trận đấu Ngoại hạng Anh',
    premierBody: 'Dự án nhóm sử dụng dữ liệu ClubElo và mô hình rừng ngẫu nhiên để phân tích kết quả trận đấu.',
    echoTitle: 'EchoVol20 · Ứng dụng dự báo biến động',
    echoBody: 'Dự án tốt nghiệp theo nhóm về dự báo biến động. Tôi tham gia đánh giá mô hình và phát triển giao diện Streamlit.',
    dateDegree: 'Dự kiến hoàn thành vào tháng 12 năm 2026',
    major: 'Khoa học Dữ liệu Tính toán · Đại học Sydney',
    usydDates: '2023–nay',
    neuDates: '07/2022 – 01/2023',
    neu: 'Đại học Kinh tế Quốc dân (NEU), Việt Nam',
    neuProgram: 'Theo học chương trình Khoa học Dữ liệu trong Kinh tế và Kinh doanh (DSEB)',
    highSchool: 'Trường THPT Chuyên Khoa học Tự nhiên',
    highSchoolCourse: 'Tốt nghiệp THPT, chuyên Vật lý · Điểm trung bình 9,5/10',
    highSchoolLocation: 'Trường Đại học Khoa học Tự nhiên, ĐHQGHN, Hà Nội, Việt Nam',
    scholarship: 'Học bổng Quốc tế của Hiệu trưởng',
    schoolAward: 'Giải thưởng Thành tích Học tập Xuất sắc',
    schoolRecognition: 'Được tuyên dương vì thành tích nổi bật trong các hoạt động của trường năm học 2021–2022.',
    contact: 'Liên hệ',
  },
  'zh-Hans': {
    skip: '跳至正文', dark: '深色模式', light: '浅色模式',
    nav: '主导航', language: '语言', profiles: '联系方式与个人主页',
    publications: '学术论文', projects: '项目', education: '教育经历', awards: '荣誉与奖项',
    degree: '高级计算学士', university: '悉尼大学',
    location: '澳大利亚悉尼', cv: '简历', cvDownload: '下载英文简历', email: '电子邮件', about: '个人简介',
    bio: '我正在悉尼大学攻读高级计算学士学位，主修计算数据科学。我的研究关注视觉语言模型在不同评估条件下的表现，以及语言引导对视觉识别的影响。',
    interest: '我的研究兴趣包括计算机视觉、多模态学习和模型评估，我也愿意探索相关方向。',
    dictaStatus: '已录用',
    dictaVenue: '国际数字图像计算技术与应用会议（DICTA 2026）',
    dictaTitle: '冻结双编码器视觉语言模型的检查点与分辨率匹配评估：准确率和记录协议下的成本',
    scientificReportsTitle: '用于乳腺癌 ER、PR 和 HER2 状态分类的多模态深度学习模型开发与跨队列评估',
    publicationHeading: '学术论文与在撰稿件',
    mljTitle: '基准数据集重加权下分割性能提升的验证',
    submitted: '已投稿至',
    umbTitle: 'CUB-SR 与降低 ConvNeXt 分类阈值在乳腺超声图像分类中的比较',
    preparing: '撰写中，拟投稿至',
    thesisResult: '已完成论文汇报，等待最终成绩。',
    peerReview: '稿件正在同行评审中',
    code: '代码与结果',
    thesisStatus: '荣誉学位论文',
    thesisTitle: '语言语义是否确实能提升半监督域自适应分割的表现？',
    supervisors: '导师：Ravihansa Rajapakse 博士和 Ali Anaissi 博士',
    premierTitle: '英超比赛结果分析',
    premierBody: '团队项目，使用 ClubElo 数据和随机森林分类模型研究比赛结果。',
    echoTitle: 'EchoVol20 波动率预测应用',
    echoBody: '关于波动率预测的团队毕业项目。我参与了模型评估和 Streamlit 界面开发。',
    dateDegree: '预计于 2026 年 12 月完成学业',
    major: '计算数据科学 · 悉尼大学',
    usydDates: '2023 年至今',
    neuDates: '2022.07–2023.01',
    neu: '越南国民经济大学（NEU）',
    neuProgram: '修读经济与商业数据科学（DSEB）课程',
    highSchool: '河内国家大学自然科学大学附属资优高中',
    highSchoolCourse: '高中毕业，物理专长班 · 平均成绩 9.5/10',
    highSchoolLocation: '河内国家大学自然科学大学，越南河内',
    scholarship: '校长国际奖学金',
    schoolAward: '杰出学业成就奖',
    schoolRecognition: '因在 2021–2022 学年校内活动中表现出色而获表彰。',
    contact: '联系我',
  },
};

const textElements = [...document.querySelectorAll('[data-copy]')];
const labelElements = [...document.querySelectorAll('[data-label]')];
const english = Object.fromEntries(textElements.map(element => [element.dataset.copy, element.textContent]));
let language = 'en';

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function setLanguage(next) {
  language = Object.hasOwn(translations, next) ? next : 'en';
  const copy = { ...english, ...translations[language] };
  root.lang = language;
  document.title = 'Trong Cuong Tran | ' + ({ en: 'Academic Portfolio', vi: 'Hồ sơ học thuật', 'zh-Hans': '学术主页' })[language];
  for (const element of textElements) element.textContent = copy[element.dataset.copy];
  for (const element of labelElements) element.setAttribute('aria-label', copy[element.dataset.label]);
  languageSelect.value = language;
  updateThemeControl();
}

function updateThemeControl() {
  const dark = root.dataset.theme === 'dark';
  const { light, dark: darkLabel } = translations[language];
  const label = dark ? light : darkLabel;
  appearance.setAttribute('aria-label', label);
  appearance.setAttribute('aria-pressed', String(dark));
  appearance.querySelector('[data-copy="dark"]').textContent = label;
  document.querySelector('meta[name="theme-color"]').content = dark ? '#151b24' : '#ffffff';
}

languageSelect.addEventListener('change', () => {
  setLanguage(languageSelect.value);
  savePreference('academic-language', language);
});
appearance.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePreference('academic-theme', root.dataset.theme);
  updateThemeControl();
});
setLanguage(readPreference('academic-language'));
