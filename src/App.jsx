import React, { useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "mezon-school-data-v1";
const roles = ["director", "manager", "administrator", "teacher", "student", "parent"];
const languages = ["uz", "ru", "en"];
const copy = {
  uz: {
    brand: "Sifatli ta'lim o'lchovi", welcome: "Xush kelibsiz", choose: "Panelingizni tanlang",
    chooseHint: "Davom etish uchun o'z rolingizni tanlang", director: "Direktor", manager: "Menejer",
    administrator: "Administrator", teacher: "O'qituvchi", student: "O'quvchi", parent: "Ota-ona",
    desc_director: "Maktab faoliyatini to'liq boshqarish", desc_manager: "Jarayonlarni nazorat qilish",
    desc_administrator: "Maktab ma'lumotlarini boshqarish", desc_teacher: "Darslar va o'quvchilar",
    desc_student: "O'qish va yutuqlaringiz", desc_parent: "Farzandingizning natijalari",
    signIn: "Tizimga kirish", continueAs: "paneli", email: "Elektron pochta", password: "Parol",
    emailPlaceholder: "name@mezon.uz", signInButton: "Kirish", back: "Panelni o'zgartirish",
    invalidLogin: "Email yoki parol noto'g'ri. Ma'lumotlaringizni tekshiring.",
    dashboard: "Bosh sahifa", students: "O'quvchilar", staff: "Xodimlar", attendance: "Davomat",
    grades: "Baholar va coinlar", homework: "Uy vazifalari", store: "Mezon Magazin",
    orders: "Buyurtmalar", finance: "Moliya", schedule: "Dars jadvali", settings: "Sozlamalar",
    search: "Qidirish...", today: "Bugun", overview: "Maktab ko'rsatkichi", totalStudents: "O'quvchilar",
    totalStaff: "Xodimlar", attendanceToday: "Bugungi davomat", coinsInCirculation: "Coinlar",
    recentActivity: "So'nggi faollik", quickActions: "Tezkor amallar", createStudent: "O'quvchi yaratish",
    createStaff: "O'qituvchi / xodim yaratish", addStoreItem: "Do'konga mahsulot qo'shish",
    resetData: "Ma'lumotlarni 0 ga qaytarish", name: "To'liq ism", className: "Sinf", phone: "Telefon",
    tuition: "Oylik to'lov", feeStatus: "To'lov holati", paid: "To'langan", unpaid: "To'lanmagan",
    create: "Yaratish", cancel: "Bekor qilish", studentEmail: "O'quvchi emaili", studentPassword: "O'quvchi paroli",
    parentEmail: "Ota-ona emaili", parentPassword: "Ota-ona paroli", autoGenerate: "Email va parol yaratish",
    show: "Ko'rsatish", hide: "Yashirish", copy: "Nusxalash", copied: "Nusxalandi",
    subject: "Fan", teacherType: "O'qituvchi turi", subjectTeacher: "Fan o'qituvchisi",
    homeroomTeacher: "Sinf rahbari", mentor: "Mentor", clubTeacher: "To'garak o'qituvchisi",
    assignedClasses: "Biriktirilgan sinflar", role: "Lavozim",
    present: "Keldi", late: "Kechikdi", absent: "Kelmagan", excused: "Sababli",
    date: "Sana", status: "Holat", save: "Saqlash", markAttendance: "Davomatni belgilash",
    grade: "Baho", score: "Ball", note: "Izoh", awardCoins: "Coin berish", amount: "Miqdor",
    addGrade: "Baho qo'shish", title: "Sarlavha", dueDate: "Topshirish sanasi",
    coinReward: "Coin mukofoti", description: "Tavsif", assignHomework: "Vazifa berish",
    submit: "Topshirish", submitted: "Topshirildi", pending: "Kutilmoqda", noHomework: "Hozircha vazifa yo'q.",
    itemName: "Mahsulot nomi", price: "Narxi (coin)", addItem: "Mahsulot qo'shish", buy: "Sotib olish",
    balance: "Coin balansingiz", noItems: "Do'konda hozircha mahsulot yo'q.", order: "Buyurtma",
    orderStatus: "Buyurtma holati", ordered: "Buyurtma berildi", noOrders: "Buyurtmalar mavjud emas.",
    attendanceRecords: "Davomat qaydlari", gradeRecords: "Baholar tarixi", coinHistory: "Coinlar tarixi",
    noRecords: "Hozircha ma'lumot yo'q.", classLabel: "Sinf", amountLabel: "Summa",
    financeOverview: "To'lovlar bo'yicha ko'rinish", collected: "Yig'ilgan to'lov", outstanding: "Qarzdorlik",
    totalTuition: "Jami rejalashtirilgan", logout: "Chiqish", theme: "Ko'rinish", language: "Til",
    light: "Yorug'", dark: "Qorong'i", uploadPhoto: "Rasm yuklash", profile: "Profil",
    delete: "O'chirish", confirmReset: "Barcha amaliy ma'lumotlarni o'chirib, 0 ga qaytarilsinmi?",
    confirmFullReset: "Barcha ma'lumotlar, jumladan o'quvchi va xodimlar ham o'chiriladi. Davom etilsinmi?",
    resetDone: "Ma'lumotlar 0 ga qaytarildi.", created: "Muvaffaqiyatli yaratildi.",
    noStudents: "Hozircha o'quvchi yo'q. Birinchi o'quvchini yarating.",
    noStaff: "Hozircha xodim yo'q.", studentInfo: "O'quvchi ma'lumotlari",
    credentials: "Kirish ma'lumotlari", child: "Farzand", tuitionStatus: "To'lov holati",
    homeworkList: "Uy vazifalari", allClasses: "Barcha sinflar", selectClass: "Sinfni tanlang",
    submittedSuccess: "Vazifa muvaffaqiyatli topshirildi.", insufficientCoins: "Coin yetarli emas.",
    itemAdded: "Mahsulot qo'shildi.", attendanceSaved: "Davomat saqlandi.",
    gradeSaved: "Baho va coinlar saqlandi.", homeworkCreated: "Uy vazifasi berildi.",
    welcomeBack: "Xush kelibsiz", studentProfile: "Mening ma'lumotlarim", storeOrder: "Do'kon buyurtmalari",
    transactions: "To'lov qaydlari", amountDue: "To'lov summasi", photo: "Rasm", selectRole: "Rolni tanlang",
    day: "Kun", dashboardWelcome: "Ta'lim hamjamiyatingizni boshqaring.",
    unassigned: "Biriktirilmagan", financeEmpty: "To'lovlar bo'yicha ma'lumot hali mavjud emas.",
    homeworkDescription: "Vazifa tafsilotlari", mySubmissions: "Mening topshiriqlarim", saveSchedule: "Jadvalni saqlash",
    scheduleSaved: "Jadval saqlandi.", scheduleItem: "Dars nomi", time: "Vaqt", deleteConfirm: "O'chirishni tasdiqlaysizmi?",
    tuitionPayment: "To'lov holatini o'zgartirish", parentView: "Farzand ko'rinishi", studentView: "O'quvchi ko'rinishi",
    totalOrders: "Buyurtmalar", attendanceRate: "Davomat foizi", items: "Mahsulotlar",
    remove: "O'chirish", all: "Barchasi", yourClass: "Sizga biriktirilgan sinflar",
    coin: "coin", transactionsEmpty: "Hozircha moliyaviy qaydlar yo'q.", unknown: "Noma'lum",
  },
  ru: {
    brand: "Измерение качественного образования", welcome: "Добро пожаловать", choose: "Выберите панель",
    chooseHint: "Выберите свою роль, чтобы продолжить", director: "Директор", manager: "Менеджер",
    administrator: "Администратор", teacher: "Учитель", student: "Ученик", parent: "Родитель",
    desc_director: "Полное управление школой", desc_manager: "Контроль школьных процессов",
    desc_administrator: "Управление данными школы", desc_teacher: "Уроки и ученики",
    desc_student: "Ваше обучение и достижения", desc_parent: "Результаты вашего ребёнка",
    signIn: "Вход в систему", continueAs: " — вход", email: "Электронная почта", password: "Пароль",
    emailPlaceholder: "name@mezon.uz", signInButton: "Войти", back: "Сменить панель",
    invalidLogin: "Неверная почта или пароль. Проверьте данные.",
    dashboard: "Главная", students: "Ученики", staff: "Сотрудники", attendance: "Посещаемость",
    grades: "Оценки и коины", homework: "Домашние задания", store: "Магазин Mezon",
    orders: "Заказы", finance: "Финансы", schedule: "Расписание", settings: "Настройки",
    search: "Поиск...", today: "Сегодня", overview: "Показатели школы", totalStudents: "Ученики",
    totalStaff: "Сотрудники", attendanceToday: "Посещаемость сегодня", coinsInCirculation: "Коины",
    recentActivity: "Последняя активность", quickActions: "Быстрые действия", createStudent: "Создать ученика",
    createStaff: "Создать учителя / сотрудника", addStoreItem: "Добавить товар в магазин",
    resetData: "Сбросить данные до 0", name: "Полное имя", className: "Класс", phone: "Телефон",
    tuition: "Стоимость обучения", feeStatus: "Статус оплаты", paid: "Оплачено", unpaid: "Не оплачено",
    create: "Создать", cancel: "Отмена", studentEmail: "Почта ученика", studentPassword: "Пароль ученика",
    parentEmail: "Почта родителя", parentPassword: "Пароль родителя", autoGenerate: "Создать почту и пароль",
    show: "Показать", hide: "Скрыть", copy: "Копировать", copied: "Скопировано",
    subject: "Предмет", teacherType: "Тип учителя", subjectTeacher: "Учитель-предметник",
    homeroomTeacher: "Классный руководитель", mentor: "Наставник", clubTeacher: "Руководитель кружка",
    assignedClasses: "Назначенные классы", role: "Роль",
    present: "Присутствует", late: "Опоздал", absent: "Отсутствует", excused: "Уважительная причина",
    date: "Дата", status: "Статус", save: "Сохранить", markAttendance: "Отметить посещаемость",
    grade: "Оценка", score: "Баллы", note: "Примечание", awardCoins: "Начислить коины", amount: "Количество",
    addGrade: "Добавить оценку", title: "Название", dueDate: "Срок сдачи",
    coinReward: "Награда коинами", description: "Описание", assignHomework: "Задать домашнее задание",
    submit: "Сдать", submitted: "Сдано", pending: "Ожидает", noHomework: "Пока нет заданий.",
    itemName: "Название товара", price: "Цена (коины)", addItem: "Добавить товар", buy: "Купить",
    balance: "Ваш баланс коинов", noItems: "В магазине пока нет товаров.", order: "Заказ",
    orderStatus: "Статус заказа", ordered: "Заказ оформлен", noOrders: "Заказов пока нет.",
    attendanceRecords: "Записи посещаемости", gradeRecords: "История оценок", coinHistory: "История коинов",
    noRecords: "Пока нет данных.", classLabel: "Класс", amountLabel: "Сумма",
    financeOverview: "Обзор платежей", collected: "Оплачено", outstanding: "Задолженность",
    totalTuition: "Всего к оплате", logout: "Выйти", theme: "Оформление", language: "Язык",
    light: "Светлая", dark: "Тёмная", uploadPhoto: "Загрузить фото", profile: "Профиль",
    delete: "Удалить", confirmReset: "Удалить все рабочие записи и сбросить их до 0?",
    confirmFullReset: "Все данные, включая учеников и сотрудников, будут удалены. Продолжить?",
    resetDone: "Данные сброшены до 0.", created: "Успешно создано.",
    noStudents: "Пока нет учеников. Создайте первого ученика.",
    noStaff: "Пока нет сотрудников.", studentInfo: "Данные ученика",
    credentials: "Данные для входа", child: "Ребёнок", tuitionStatus: "Статус оплаты",
    homeworkList: "Домашние задания", allClasses: "Все классы", selectClass: "Выберите класс",
    submittedSuccess: "Задание успешно отправлено.", insufficientCoins: "Недостаточно коинов.",
    itemAdded: "Товар добавлен.", attendanceSaved: "Посещаемость сохранена.",
    gradeSaved: "Оценка и коины сохранены.", homeworkCreated: "Задание добавлено.",
    welcomeBack: "С возвращением", studentProfile: "Мои данные", storeOrder: "Заказы магазина",
    transactions: "Записи платежей", amountDue: "Сумма платежа", photo: "Фото", selectRole: "Выберите роль",
    day: "День", dashboardWelcome: "Управляйте школьным сообществом.",
    unassigned: "Не назначено", financeEmpty: "Данные о платежах пока отсутствуют.",
    homeworkDescription: "Описание задания", mySubmissions: "Мои задания", saveSchedule: "Сохранить расписание",
    scheduleSaved: "Расписание сохранено.", scheduleItem: "Название урока", time: "Время", deleteConfirm: "Подтвердите удаление.",
    tuitionPayment: "Изменить статус оплаты", parentView: "Данные ребёнка", studentView: "Данные ученика",
    totalOrders: "Заказы", attendanceRate: "Посещаемость", items: "Товары",
    remove: "Удалить", all: "Все", yourClass: "Назначенные вам классы",
    coin: "коин", transactionsEmpty: "Финансовых записей пока нет.", unknown: "Неизвестно",
  },
  en: {
    brand: "The measure of quality education", welcome: "Welcome", choose: "Choose your panel",
    chooseHint: "Select your role to continue", director: "Director", manager: "Manager",
    administrator: "Administrator", teacher: "Teacher", student: "Student", parent: "Parent",
    desc_director: "Full school-wide oversight", desc_manager: "Supervise school operations",
    desc_administrator: "Manage school records", desc_teacher: "Classes and students",
    desc_student: "Your learning and achievements", desc_parent: "Your child's progress",
    signIn: "Sign in to MEZON", continueAs: " sign in", email: "Email address", password: "Password",
    emailPlaceholder: "name@mezon.uz", signInButton: "Sign in", back: "Change panel",
    invalidLogin: "Email or password is incorrect. Please check and try again.",
    dashboard: "Dashboard", students: "Students", staff: "Staff", attendance: "Attendance",
    grades: "Grades & coins", homework: "Homework", store: "Mezon Store",
    orders: "Orders", finance: "Finance", schedule: "Schedule", settings: "Settings",
    search: "Search...", today: "Today", overview: "School overview", totalStudents: "Students",
    totalStaff: "Staff", attendanceToday: "Today's attendance", coinsInCirculation: "Coins",
    recentActivity: "Recent activity", quickActions: "Quick actions", createStudent: "Create student",
    createStaff: "Create teacher / staff", addStoreItem: "Add store item",
    resetData: "Reset data to 0", name: "Full name", className: "Class", phone: "Phone",
    tuition: "Tuition fee", feeStatus: "Payment status", paid: "Paid", unpaid: "Unpaid",
    create: "Create", cancel: "Cancel", studentEmail: "Student email", studentPassword: "Student password",
    parentEmail: "Parent email", parentPassword: "Parent password", autoGenerate: "Auto-generate email & password",
    show: "Show", hide: "Hide", copy: "Copy", copied: "Copied",
    subject: "Subject", teacherType: "Teacher type", subjectTeacher: "Subject Teacher",
    homeroomTeacher: "Homeroom Teacher", mentor: "Mentor", clubTeacher: "Club Teacher",
    assignedClasses: "Assigned classes", role: "Role",
    present: "Present", late: "Late", absent: "Absent", excused: "Excused",
    date: "Date", status: "Status", save: "Save", markAttendance: "Mark attendance",
    grade: "Grade", score: "Score", note: "Note", awardCoins: "Award coins", amount: "Amount",
    addGrade: "Add grade", title: "Title", dueDate: "Due date",
    coinReward: "Coin reward", description: "Description", assignHomework: "Assign homework",
    submit: "Submit", submitted: "Submitted", pending: "Pending", noHomework: "No homework yet.",
    itemName: "Item name", price: "Price (coins)", addItem: "Add item", buy: "Buy",
    balance: "Your coin balance", noItems: "The store has no items yet.", order: "Order",
    orderStatus: "Order status", ordered: "Ordered", noOrders: "No orders yet.",
    attendanceRecords: "Attendance records", gradeRecords: "Grade history", coinHistory: "Coin history",
    noRecords: "No records yet.", classLabel: "Class", amountLabel: "Amount",
    financeOverview: "Tuition overview", collected: "Collected", outstanding: "Outstanding",
    totalTuition: "Total planned", logout: "Sign out", theme: "Appearance", language: "Language",
    light: "Light", dark: "Dark", uploadPhoto: "Upload photo", profile: "Profile",
    delete: "Delete", confirmReset: "Clear all operational records and reset them to 0?",
    confirmFullReset: "All data, including students and staff, will be deleted. Continue?",
    resetDone: "Data has been reset to 0.", created: "Created successfully.",
    noStudents: "No students yet. Create your first student.",
    noStaff: "No staff yet.", studentInfo: "Student information",
    credentials: "Login credentials", child: "Child", tuitionStatus: "Tuition status",
    homeworkList: "Homework", allClasses: "All classes", selectClass: "Select a class",
    submittedSuccess: "Homework submitted successfully.", insufficientCoins: "Not enough coins.",
    itemAdded: "Item added.", attendanceSaved: "Attendance saved.",
    gradeSaved: "Grade and coins saved.", homeworkCreated: "Homework assigned.",
    welcomeBack: "Welcome back", studentProfile: "My profile", storeOrder: "Store orders",
    transactions: "Payment records", amountDue: "Payment amount", photo: "Photo", selectRole: "Select role",
    day: "Day", dashboardWelcome: "Manage your school community.",
    unassigned: "Unassigned", financeEmpty: "No payment information yet.",
    homeworkDescription: "Homework details", mySubmissions: "My submissions", saveSchedule: "Save schedule",
    scheduleSaved: "Schedule saved.", scheduleItem: "Lesson name", time: "Time", deleteConfirm: "Confirm deletion.",
    tuitionPayment: "Update payment status", parentView: "Child's view", studentView: "Student view",
    totalOrders: "Orders", attendanceRate: "Attendance rate", items: "Items",
    remove: "Remove", all: "All", yourClass: "Your assigned classes",
    coin: "coins", transactionsEmpty: "No financial records yet.", unknown: "Unknown",
  },
};

const roleIcons = { director: "◈", manager: "◉", administrator: "▦", teacher: "✎", student: "✦", parent: "⌂" };
const roleColors = { director: "#6d5dfc", manager: "#168a75", administrator: "#df9c38", teacher: "#3685d7", student: "#ef7585", parent: "#9b68ce" };
const roleDescriptions = {
  uz: ["Strategik boshqaruv", "Jarayonlarni muvofiqlashtirish", "Tizim va foydalanuvchilar", "Ta'lim va rivojlanish", "Bilim va yutuqlar", "Oila va ta'lim hamkorligi"],
  ru: ["Стратегическое управление", "Координация процессов", "Система и пользователи", "Обучение и развитие", "Знания и достижения", "Семья и школа"],
  en: ["Strategic leadership", "Coordinate school operations", "Systems and people", "Teaching and learning", "Learning and achievements", "Family-school partnership"],
};

const initialData = {
  staffAccounts: [], students: [], attendance: [], grades: [], homeworks: [],
  coinLogs: [], storeItems: [], orders: [], transactions: [], schedule: [],
  avatars: {},
};

function readData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...initialData, ...saved };
  } catch {
    return { ...initialData };
  }
}
function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "M";
}
function Avatar({ name, src, role, size = "md", onClick, className = "" }) {
  return (
    <button className={`avatar avatar-${size} ${className}`} style={{ backgroundColor: roleColors[role] || "#6d5dfc" }} onClick={onClick} title={name || "MEZON"}>
      {src ? <img src={src} alt="" /> : initials(name)}
    </button>
  );
}
function Icon({ name }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></>,
    staff: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M8 9h8M8 13h5M8 17h3" /></>,
    attendance: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M7 2v4m10-4v4M3 9h18m-13 5 2 2 4-4" /></>,
    grades: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></>,
    homework: <><path d="M7 3h10l4 4v14H3V3h4Z" /><path d="M7 3v5h10V3M7 13h10m-10 4h7" /></>,
    store: <><path d="M3 4h2l2.2 11h10.9L21 8H6" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>,
    orders: <><path d="M4 5h16v16H4zM8 3v4m8-4v4M4 10h16" /><path d="m8 15 2 2 5-5" /></>,
    finance: <><path d="M3 20V9m6 11V4m6 16v-8m6 8V7" /><path d="m3 7 6-4 6 5 6-4" /></>,
    schedule: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.home}</svg>;
}

export default function App() {
  const [data, setData] = useState(readData);
  const [language, setLanguage] = useState(() => localStorage.getItem("mezon-language") || "uz");
  const [theme, setTheme] = useState(() => localStorage.getItem("mezon-theme") || "light");
  const [selectedRole, setSelectedRole] = useState(null);
  const [session, setSession] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [loginError, setLoginError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState("");
  const [showStudentPassword, setShowStudentPassword] = useState(false);
  const [showParentPassword, setShowParentPassword] = useState(false);
  const [showStaffPassword, setShowStaffPassword] = useState(false);
  const [uploadTargetKey, setUploadTargetKey] = useState(null);
  const uploadRef = useRef(null);
  const t = (key) => copy[language]?.[key] || copy.en[key] || key;
  const currentUser = useMemo(() => {
    if (!session) return null;
    if (session.role === "student") return data.students.find((student) => student.id === session.id);
    if (session.role === "parent") return data.students.find((student) => student.parentId === session.id);
    if (session.role === "teacher" || session.role === "manager") return data.staffAccounts.find((staff) => staff.id === session.id);
    return { id: session.role, name: t(session.role) };
  }, [session, data.students, data.staffAccounts, language]);
  const avatarKey = session?.role === "parent" ? currentUser?.parentId : session?.id;
  const avatarSrc = avatarKey ? data.avatars[avatarKey] : null;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mezon-theme", theme);
  }, [theme]);
  useEffect(() => {
    localStorage.setItem("mezon-language", language);
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const roleStudents = useMemo(() => {
    if (!session) return [];
    if (session.role === "student") return data.students.filter((item) => item.id === session.id);
    if (session.role === "parent") return data.students.filter((item) => item.parentId === session.id);
    if (session.role === "teacher") {
      const classes = currentUser?.classes || [];
      return data.students.filter((item) => classes.includes(item.className));
    }
    return data.students;
  }, [data.students, session, currentUser]);
  const canSeeAll = ["director", "administrator", "manager"].includes(session?.role);
  const classes = [...new Set((session?.role === "teacher" ? currentUser?.classes || [] : data.students.map((item) => item.className)).filter(Boolean))];
  const allowedNav = useMemo(() => {
    const all = [
      ["dashboard", "home"], ["students", "users"], ["staff", "staff"], ["attendance", "attendance"],
      ["grades", "grades"], ["homework", "homework"], ["store", "store"], ["orders", "orders"],
      ["finance", "finance"], ["schedule", "schedule"],
    ];
    if (!session) return [];
    if (session.role === "student") return all.filter(([page]) => ["dashboard", "homework", "store", "orders"].includes(page));
    if (session.role === "parent") return all.filter(([page]) => ["dashboard", "homework", "orders"].includes(page));
    if (session.role === "teacher") return all.filter(([page]) => ["dashboard", "students", "attendance", "grades", "homework", "schedule"].includes(page));
    if (session.role === "manager") return all.filter(([page]) => page !== "staff" && page !== "finance");
    return all;
  }, [session]);

  function update(patch) {
    setData((previous) => ({ ...previous, ...patch }));
  }
  function authenticate(event) {
    event.preventDefault();
    setLoginError("");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    let result = null;
    if (selectedRole === "director" && email === "director@mezon.uz" && password === "917402414") result = { role: "director", id: "director", name: t("director") };
    if (selectedRole === "administrator" && email === "admin@mezon.uz" && password === "917402414") result = { role: "administrator", id: "administrator", name: t("administrator") };
    if (selectedRole === "manager" || selectedRole === "teacher") {
      const staff = data.staffAccounts.find((item) => item.role === selectedRole && item.email.toLowerCase() === email && item.password === password);
      if (staff) result = { role: staff.role, id: staff.id, name: staff.name };
    }
    if (selectedRole === "student") {
      const student = data.students.find((item) => item.email.toLowerCase() === email && item.password === password);
      if (student) result = { role: "student", id: student.id, name: student.name };
    }
    if (selectedRole === "parent") {
      const student = data.students.find((item) => item.parentEmail.toLowerCase() === email && item.parentPassword === password);
      if (student) result = { role: "parent", id: student.parentId, name: `${t("parent")} · ${student.name}` };
    }
    if (!result) {
      setLoginError(t("invalidLogin"));
      return;
    }
    setSession(result);
    setActivePage("dashboard");
  }
  function logout() {
    setSession(null);
    setSelectedRole(null);
    setLoginError("");
  }
  function showNotice(message) {
    setNotice(message);
  }
  function filterStudents(list) {
    const query = search.trim().toLowerCase();
    return query ? list.filter((student) => `${student.name} ${student.className} ${student.email}`.toLowerCase().includes(query)) : list;
  }
  function saveStudent(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("studentEmail") || "").trim().toLowerCase();
    const parentEmail = String(form.get("parentEmail") || "").trim().toLowerCase();
    if (data.students.some((student) => student.email.toLowerCase() === email || student.parentEmail.toLowerCase() === email || student.email.toLowerCase() === parentEmail || student.parentEmail.toLowerCase() === parentEmail) ||
      data.staffAccounts.some((staff) => staff.email.toLowerCase() === email || staff.email.toLowerCase() === parentEmail) ||
      ["admin@mezon.uz", "director@mezon.uz"].includes(email) || ["admin@mezon.uz", "director@mezon.uz"].includes(parentEmail)) {
      showNotice(language === "uz" ? "Bu email allaqachon ishlatilgan." : language === "ru" ? "Этот адрес уже используется." : "That email is already in use.");
      return;
    }
    if (email === parentEmail) {
      showNotice(language === "uz" ? "O'quvchi va ota-onaga alohida email kiriting." : language === "ru" ? "Укажите разные адреса для ученика и родителя." : "Use separate email addresses for the student and parent.");
      return;
    }
    const student = {
      id: makeId("student"), studentId: makeId("STU"), parentId: makeId("PAR"), name,
      className: String(form.get("className") || "").trim(), phone: String(form.get("phone") || "").trim(),
      email, password: String(form.get("studentPassword") || ""), parentEmail,
      parentPassword: String(form.get("parentPassword") || ""), tuition: Number(form.get("tuition") || 0),
      feePaid: form.get("feeStatus") === "paid", coins: 0, photo: String(form.get("photoData") || ""), createdAt: new Date().toISOString(),
    };
    update({ students: [...data.students, student] });
    event.currentTarget.reset();
    setModal("");
    showNotice(t("created"));
  }
  function saveStaff(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const role = String(form.get("staffRole"));
    const email = String(form.get("email") || "").trim().toLowerCase();
    const occupied = data.staffAccounts.some((staff) => staff.email.toLowerCase() === email) ||
      data.students.some((student) => [student.email, student.parentEmail].some((item) => item.toLowerCase() === email)) ||
      ["admin@mezon.uz", "director@mezon.uz"].includes(email);
    if (occupied) {
      showNotice(language === "uz" ? "Bu email allaqachon ishlatilgan." : language === "ru" ? "Этот адрес уже используется." : "That email is already in use.");
      return;
    }
    const staff = {
      id: makeId(role), role, name: String(form.get("name") || "").trim(), email,
      password: String(form.get("password") || ""), type: String(form.get("type") || ""),
      subject: String(form.get("subject") || "").trim(),
      classes: String(form.get("classes") || "").split(",").map((item) => item.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
    };
    update({ staffAccounts: [...data.staffAccounts, staff] });
    event.currentTarget.reset();
    setModal("");
    showNotice(t("created"));
  }
  function generateCredentials(prefix, emailName, passwordName, setVisible) {
    const base = `user${Math.floor(1000 + Math.random() * 9000)}@mezon.uz`;
    const pass = Math.random().toString(36).slice(2, 8).toUpperCase() + Math.floor(10 + Math.random() * 90);
    const form = document.querySelector(`[data-form="${prefix}"]`);
    if (!form) return;
    form.elements[emailName].value = base;
    form.elements[passwordName].value = pass;
    if (setVisible) setVisible(true);
  }
  async function copyCredentials(formSelector, emailName, passwordName) {
    const form = document.querySelector(formSelector);
    if (!form) return;
    const text = `${form.elements[emailName].value}\n${form.elements[passwordName].value}`;
    try {
      await navigator.clipboard.writeText(text);
      showNotice(t("copied"));
    } catch {
      showNotice(language === "uz" ? "Nusxalash uchun brauzer ruxsati kerak." : language === "ru" ? "Разрешите доступ к буферу обмена." : "Clipboard permission is required.");
    }
  }
  function markAttendance(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const studentId = String(form.get("studentId"));
    const status = String(form.get("status"));
    const date = String(form.get("date"));
    const entry = { id: makeId("att"), studentId, status, date, teacherId: session.id };
    const attendance = data.attendance.filter((item) => !(item.studentId === studentId && item.date === date));
    update({ attendance: [...attendance, entry] });
    showNotice(t("attendanceSaved"));
  }
  function saveGrade(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const studentId = String(form.get("studentId"));
    const coinAmount = Math.max(0, Number(form.get("coins") || 0));
    const entry = {
      id: makeId("grade"), studentId, subject: String(form.get("subject") || "").trim(),
      score: Number(form.get("score") || 0), note: String(form.get("note") || "").trim(),
      date: new Date().toISOString().slice(0, 10), teacherId: session.id,
    };
    let coinLogs = [...data.coinLogs];
    let students = [...data.students];
    if (coinAmount > 0) {
      coinLogs.push({ id: makeId("coin"), studentId, amount: coinAmount, note: entry.subject || t("grade"), date: entry.date });
      students = students.map((student) => student.id === studentId ? { ...student, coins: student.coins + coinAmount } : student);
    }
    update({ grades: [...data.grades, entry], coinLogs, students });
    showNotice(t("gradeSaved"));
  }
  function saveHomework(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const className = String(form.get("className"));
    if (session.role === "teacher" && !(currentUser?.classes || []).includes(className)) return;
    const homework = {
      id: makeId("hw"), title: String(form.get("title") || "").trim(), subject: String(form.get("subject") || "").trim(),
      className, dueDate: String(form.get("dueDate") || ""), coinReward: Number(form.get("coinReward") || 0),
      description: String(form.get("description") || "").trim(), teacherId: session.id, submissions: [],
    };
    update({ homeworks: [...data.homeworks, homework] });
    event.currentTarget.reset();
    showNotice(t("homeworkCreated"));
  }
  function submitHomework(homeworkId) {
    let reward = 0;
    let homeworkTitle = "";
    const homeworks = data.homeworks.map((homework) => {
      if (homework.id !== homeworkId || homework.submissions.some((entry) => entry.studentId === currentStudentId)) return homework;
      reward = homework.coinReward;
      homeworkTitle = homework.title;
      return { ...homework, submissions: [...homework.submissions, { studentId: currentStudentId, submittedAt: new Date().toISOString() }] };
    });
    const updates = { homeworks };
    if (reward > 0 && currentStudentId) {
      updates.students = data.students.map((student) => student.id === currentStudentId ? { ...student, coins: student.coins + reward } : student);
      updates.coinLogs = [...data.coinLogs, { id: makeId("coin"), studentId: currentStudentId, amount: reward, note: homeworkTitle, date: new Date().toISOString().slice(0, 10) }];
    }
    update(updates);
    showNotice(t("submittedSuccess"));
  }
  function saveStoreItem(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const item = { id: makeId("item"), name: String(form.get("name") || "").trim(), price: Math.max(0, Number(form.get("price") || 0)), description: String(form.get("description") || "").trim() };
    update({ storeItems: [...data.storeItems, item] });
    event.currentTarget.reset();
    setModal("");
    showNotice(t("itemAdded"));
  }
  function buyItem(item) {
    const student = session.role === "student"
      ? data.students.find((entry) => entry.id === session.id)
      : data.students.find((entry) => entry.parentId === session.id);
    if (!student || student.coins < item.price) {
      showNotice(t("insufficientCoins"));
      return;
    }
    const order = { id: makeId("order"), studentId: student.id, itemId: item.id, itemName: item.name, price: item.price, date: new Date().toISOString(), status: "ordered" };
    update({
      students: data.students.map((entry) => entry.id === student.id ? { ...entry, coins: entry.coins - item.price } : entry),
      coinLogs: [...data.coinLogs, { id: makeId("coin"), studentId: student.id, amount: -item.price, note: item.name, date: new Date().toISOString().slice(0, 10) }],
      orders: [...data.orders, order],
    });
    showNotice(t("ordered"));
  }
  function resetRecords(full = false) {
    const message = full ? t("confirmFullReset") : t("confirmReset");
    if (!window.confirm(message)) return;
    if (full) {
      update({ ...initialData });
      setSession(null);
      setSelectedRole(null);
    } else {
      update({ attendance: [], grades: [], homeworks: [], coinLogs: [], storeItems: [], orders: [], transactions: [], schedule: [], students: data.students.map((student) => ({ ...student, coins: 0 })) });
    }
    setModal("");
    showNotice(t("resetDone"));
  }
  function triggerAvatarUpload(key) {
    setUploadTargetKey(key || avatarKey);
    uploadRef.current?.click();
  }
  function uploadAvatar(file) {
    if (!file || !uploadTargetKey || !file.type.startsWith("image/")) return;
    const targetKey = uploadTargetKey;
    const reader = new FileReader();
    reader.onload = () => {
      update({ avatars: { ...data.avatars, [targetKey]: String(reader.result) } });
      setUploadTargetKey(null);
    };
    reader.onerror = () => {
      setUploadTargetKey(null);
      showNotice(language === "uz" ? "Rasmni yuklab bo'lmadi." : language === "ru" ? "Не удалось загрузить изображение." : "Could not load image.");
    };
    reader.readAsDataURL(file);
  }
  function deleteStudent(studentId) {
    if (!window.confirm(t("deleteConfirm"))) return;
    update({
      students: data.students.filter((student) => student.id !== studentId),
      attendance: data.attendance.filter((record) => record.studentId !== studentId),
      grades: data.grades.filter((record) => record.studentId !== studentId),
      coinLogs: data.coinLogs.filter((record) => record.studentId !== studentId),
      orders: data.orders.filter((record) => record.studentId !== studentId),
    });
  }
  function deleteStaff(staffId) {
    if (!window.confirm(t("deleteConfirm"))) return;
    update({ staffAccounts: data.staffAccounts.filter((item) => item.id !== staffId) });
  }
  function saveSchedule(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    update({ schedule: [...data.schedule, { id: makeId("schedule"), title: String(form.get("title")), className: String(form.get("className")), time: String(form.get("time")), subject: String(form.get("subject")) }] });
    event.currentTarget.reset();
    showNotice(t("scheduleSaved"));
  }
  function changeFee(studentId, feePaid) {
    update({ students: data.students.map((student) => student.id === studentId ? { ...student, feePaid } : student) });
  }

  if (!session) {
    return (
      <main className="auth-page">
        <div className="auth-topbar">
          <a className="brand-lockup" href="#" onClick={(event) => event.preventDefault()}>
            <span className="brand-mark">M</span><span><b>MEZON</b><small>{t("brand")}</small></span>
          </a>
          <div className="auth-controls">
            <LanguagePicker language={language} setLanguage={setLanguage} />
            <button className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={t("theme")}>{theme === "light" ? "☾" : "☀"}</button>
          </div>
        </div>
        <div className="auth-main">
          <div className="auth-heading">
            <div className="eyebrow"><span className="eyebrow-dot" /> MEZON EDUCATION</div>
            <h1>{selectedRole ? t("signIn") : t("welcome")}</h1>
            <p>{selectedRole ? `${t(selectedRole)}${t("continueAs")}` : t("chooseHint")}</p>
          </div>
          {!selectedRole ? (
            <section className="role-grid" aria-label={t("choose")}>
              {roles.map((role, index) => (
                <button className="role-card" key={role} onClick={() => { setSelectedRole(role); setLoginError(""); }}>
                  <span className="role-card-top"><span className="role-avatar" style={{ backgroundColor: roleColors[role] }}>{roleIcons[role]}</span><span className="role-arrow">↗</span></span>
                  <span className="role-name">{t(role)}</span>
                  <span className="role-desc">{roleDescriptions[language]?.[index]}</span>
                </button>
              ))}
            </section>
          ) : (
            <form className="login-card" onSubmit={authenticate}>
              <button type="button" className="back-button" onClick={() => { setSelectedRole(null); setLoginError(""); }}>← {t("back")}</button>
              <div className="login-role">
                <span className="role-avatar" style={{ backgroundColor: roleColors[selectedRole] }}>{roleIcons[selectedRole]}</span>
                <div><h2>{t(selectedRole)}</h2><p>{t(`desc_${selectedRole}`)}</p></div>
              </div>
              <label className="field-label">{t("email")}<input name="email" type="email" placeholder={t("emailPlaceholder")} autoComplete="username" required /></label>
              <label className="field-label">{t("password")}<input name="password" type="password" autoComplete="current-password" required /></label>
              {loginError && <p className="form-error" role="alert">{loginError}</p>}
              <button className="primary-button full-width" type="submit">{t("signInButton")} <span>→</span></button>
            </form>
          )}
          <div className="auth-footer"><span>© {new Date().getFullYear()} MEZON</span><span>{t("brand")}</span></div>
        </div>
        <div className="auth-decoration decor-one" /><div className="auth-decoration decor-two" />
      </main>
    );
  }

  const role = session.role;
  const visibleStudents = filterStudents(roleStudents);
  const targetStudent = role === "student" ? data.students.find((student) => student.id === session.id) : role === "parent" ? data.students.find((student) => student.parentId === session.id) : null;
  const visibleHomeworks = data.homeworks.filter((homework) => {
    if (role === "student" || role === "parent") return homework.className === targetStudent?.className;
    if (role === "teacher") return (currentUser?.classes || []).includes(homework.className);
    return true;
  });
  const totalCoins = data.students.reduce((total, student) => total + student.coins, 0);
  const todayDate = new Date().toISOString().slice(0, 10);
  const todayAttendance = data.attendance.filter((record) => record.date === todayDate);
  const presentToday = todayAttendance.filter((record) => record.status === "present").length;
  const totalTuition = data.students.reduce((sum, student) => sum + student.tuition, 0);
  const collected = data.students.filter((student) => student.feePaid).reduce((sum, student) => sum + student.tuition, 0);
  const pageTitle = t(activePage);
  const canManage = ["director", "administrator", "manager"].includes(role);
  const canCreateAccounts = ["director", "administrator"].includes(role);
  const currentStudentId = role === "student" ? session.id : role === "parent" ? targetStudent?.id : null;
  const selectedStudentFilter = (records) => records.filter((record) => roleStudents.some((student) => student.id === record.studentId));
  const makeRandomEmail = (name = "user") => `${name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "") || "user"}${Math.floor(10 + Math.random() * 90)}@mezon.uz`;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand-lockup sidebar-brand" href="#" onClick={(event) => event.preventDefault()}>
          <span className="brand-mark">M</span><span><b>MEZON</b><small>{t("brand")}</small></span>
        </a>
        <div className="school-label"><span className="school-avatar">M</span><span><b>MEZON SCHOOL</b><small>Private education</small></span><span className="school-chevron">⌄</span></div>
        <div className="nav-caption">{t("dashboard")}</div>
        <nav className="side-nav">
          {allowedNav.map(([page, icon]) => (
            <button key={page} className={`nav-item ${activePage === page ? "active" : ""}`} onClick={() => { setActivePage(page); setSearch(""); }}>
              <Icon name={icon} /><span>{t(page)}</span>{page === "orders" && data.orders.length > 0 && <span className="nav-count">{data.orders.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item logout-item" onClick={logout}><Icon name="logout" /><span>{t("logout")}</span></button>
          <div className="sidebar-profile">
            <Avatar name={currentUser?.name || session.name} src={avatarSrc} role={role} onClick={() => triggerAvatarUpload(avatarKey)} />
            <div className="profile-copy"><b>{currentUser?.name || session.name}</b><small>{t(role)}</small></div>
            <button className="more-button" onClick={() => triggerAvatarUpload(avatarKey)} aria-label={t("uploadPhoto")}>···</button>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>MEZON</span><span className="crumb-slash">/</span><b>{pageTitle}</b></div>
          <div className="topbar-actions">
            {["students", "staff"].includes(activePage) && <div className="search-box"><span>⌕</span><input placeholder={t("search")} value={search} onChange={(event) => setSearch(event.target.value)} /></div>}
            <span className="topbar-date">{new Date().toLocaleDateString(language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
            <LanguagePicker language={language} setLanguage={setLanguage} />
            <button className="theme-toggle top-theme" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={t("theme")}>{theme === "light" ? "☾" : "☀"}</button>
            <Avatar className="top-avatar-button" name={currentUser?.name || session.name} src={avatarSrc} role={role} size="sm" onClick={() => triggerAvatarUpload(avatarKey)} />
          </div>
        </header>
        <input ref={uploadRef} type="file" accept="image/*" className="visually-hidden" onChange={(event) => { uploadAvatar(event.target.files?.[0]); event.target.value = ""; }} />
        <div className="content-area">
          <div className="page-heading">
            <div><div className="eyebrow">{role === "student" || role === "parent" ? t("welcomeBack") : "MEZON · " + t(role)}</div><h1>{activePage === "dashboard" ? `${t("welcomeBack")}, ${(currentUser?.name || session.name).split(" ")[0]}` : pageTitle}</h1><p>{activePage === "dashboard" ? t("dashboardWelcome") : pageTitle}</p></div>
            <div className="heading-actions">
              {activePage === "students" && canCreateAccounts && <button className="primary-button" onClick={() => setModal("student")}>＋ {t("createStudent")}</button>}
              {activePage === "staff" && canCreateAccounts && <button className="primary-button" onClick={() => setModal("staff")}>＋ {t("createStaff")}</button>}
              {activePage === "store" && canManage && <button className="primary-button" onClick={() => setModal("store")}>＋ {t("addStoreItem")}</button>}
            </div>
          </div>

          {activePage === "dashboard" && (
            <>
              {canSeeAll ? (
                <>
                  <section className="stat-grid">
                    <StatCard label={t("totalStudents")} value={data.students.length} icon="users" tone="violet" detail={`${classes.length} ${t("classLabel").toLowerCase()}`} />
                    <StatCard label={t("totalStaff")} value={data.staffAccounts.length} icon="staff" tone="blue" detail={`${data.staffAccounts.filter((item) => item.role === "teacher").length} ${t("teacher").toLowerCase()}`} />
                    <StatCard label={t("attendanceToday")} value={`${todayAttendance.length ? Math.round((presentToday / todayAttendance.length) * 100) : 0}%`} icon="attendance" tone="green" detail={`${presentToday} / ${todayAttendance.length}`} />
                    <StatCard label={t("coinsInCirculation")} value={totalCoins} icon="grades" tone="orange" detail={t("totalStudents")} />
                  </section>
                  <div className="dashboard-grid">
                    <section className="panel-card activity-panel"><SectionTitle title={t("recentActivity")} link={t("attendance")} onLink={() => setActivePage("attendance")} />
                      {data.attendance.length || data.grades.length || data.orders.length ? <div className="activity-list">
                        {[...data.orders.map((item) => ({ ...item, activity: t("order"), detail: item.itemName })), ...data.grades.map((item) => ({ ...item, activity: t("grade"), detail: item.subject })), ...data.attendance.map((item) => ({ ...item, activity: t("attendance"), detail: t(item.status) }))].slice(-5).reverse().map((entry) => <ActivityRow key={entry.id} entry={entry} student={data.students.find((item) => item.id === entry.studentId)} />)}
                      </div> : <EmptyState text={t("noRecords")} />}</section>
                    <section className="panel-card quick-panel"><SectionTitle title={t("quickActions")} />
                      <div className="quick-actions">
                        {canCreateAccounts && <button onClick={() => { setActivePage("students"); setModal("student"); }}><span className="quick-icon violet">＋</span><span>{t("createStudent")}</span><b>↗</b></button>}
                        {canCreateAccounts && <button onClick={() => { setActivePage("staff"); setModal("staff"); }}><span className="quick-icon blue">♙</span><span>{t("createStaff")}</span><b>↗</b></button>}
                        {canManage && <button onClick={() => { setActivePage("store"); setModal("store"); }}><span className="quick-icon orange">◇</span><span>{t("addStoreItem")}</span><b>↗</b></button>}
                        {canManage && <button onClick={() => setActivePage("finance")}><span className="quick-icon green">↗</span><span>{t("finance")}</span><b>↗</b></button>}
                      </div>
                      <div className="overview-note"><span className="note-icon">✦</span><div><b>{t("overview")}</b><p>{new Date().toLocaleDateString(language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US", { month: "long", year: "numeric" })}</p></div></div>
                    </section>
                  </div>
                </>
              ) : (
                <section className="personal-welcome">
                  <div className="personal-card">
                    <div className="personal-orbit">✦</div><div className="personal-icon">{role === "student" ? "✦" : "⌂"}</div>
                    <h2>{role === "student" ? t("studentView") : t("parentView")}</h2><p>{targetStudent?.name} · {targetStudent?.className}</p>
                    {role === "student" && <div className="coin-balance"><span>✦</span><b>{targetStudent?.coins || 0}</b><small>{t("balance")}</small></div>}
                    <div className="personal-actions">{role === "student" && <button className="primary-button" onClick={() => setActivePage("store")}>{t("store")} →</button>}<button className="secondary-button" onClick={() => setActivePage("homework")}>{t("homework")} →</button></div>
                  </div>
                  <section className="panel-card personal-records"><SectionTitle title={t("recentActivity")} />
                    <div className="mini-stat-row"><span>{t("gradeRecords")}</span><b>{selectedStudentFilter(data.grades).length}</b></div>
                    <div className="mini-stat-row"><span>{t("attendanceRecords")}</span><b>{selectedStudentFilter(data.attendance).length}</b></div>
                    <div className="mini-stat-row"><span>{t("totalOrders")}</span><b>{data.orders.filter((item) => item.studentId === targetStudent?.id).length}</b></div>
                    {selectedStudentFilter(data.grades).slice(-3).reverse().map((item) => <div className="activity-row" key={item.id}><span className="activity-symbol">✦</span><span><b>{item.subject}</b><small>{item.note || t("grade")}</small></span><strong>{item.score}</strong></div>)}
                  </section>
                </section>
              )}
            </>
          )}

          {activePage === "students" && (
            <section className="panel-card table-panel">
              <SectionTitle title={canSeeAll ? `${t("students")} (${data.students.length})` : `${t("students")} (${visibleStudents.length})`} />
              {visibleStudents.length ? <div className="table-scroll"><table><thead><tr><th>{t("studentInfo")}</th><th>{t("classLabel")}</th><th>{t("phone")}</th><th>{t("balance")}</th>{canSeeAll && <><th>{t("tuitionStatus")}</th>{role !== "manager" && <th>{t("credentials")}</th>}{(role === "director" || role === "administrator") && <th />}</>}</tr></thead><tbody>
                {visibleStudents.map((student) => <tr key={student.id}><td><div className="person-cell"><Avatar name={student.name} src={data.avatars[student.id] || student.photo} role="student" size="sm" onClick={() => triggerAvatarUpload(student.id)} /><span><b>{student.name}</b><small>{student.email}</small></span></div></td><td><span className="class-pill">{student.className}</span></td><td>{student.phone || "—"}</td><td><span className="coin-inline">✦ {student.coins}</span></td>
                {canSeeAll && <><td>{role === "director" || role === "administrator" ? <button className={`status-pill ${student.feePaid ? "status-paid" : "status-unpaid"}`} onClick={() => changeFee(student.id, !student.feePaid)}>{student.feePaid ? t("paid") : t("unpaid")}</button> : <span className={`status-pill ${student.feePaid ? "status-paid" : "status-unpaid"}`}>{student.feePaid ? t("paid") : t("unpaid")}</span>}</td>{role !== "manager" && <td><button className="text-button" onClick={() => showNotice(`${student.email} · ${student.password}`)}>{t("studentEmail")}</button></td>}<td>{role === "director" || role === "administrator" ? <button className="icon-button danger-text" onClick={() => deleteStudent(student.id)} aria-label={t("delete")}>×</button> : null}</td></>}</tr>)}
              </tbody></table></div> : <EmptyState text={canCreateAccounts ? t("noStudents") : t("noRecords")} action={canCreateAccounts ? <button className="primary-button" onClick={() => setModal("student")}>＋ {t("createStudent")}</button> : null} />}
            </section>
          )}

          {activePage === "staff" && (
            <section className="panel-card table-panel"><SectionTitle title={`${t("staff")} (${data.staffAccounts.length})`} />
              {data.staffAccounts.length ? <div className="table-scroll"><table><thead><tr><th>{t("name")}</th><th>{t("role")}</th><th>{t("teacherType")}</th><th>{t("subject")}</th><th>{t("assignedClasses")}</th><th>{t("email")}</th>{canCreateAccounts && <th />}</tr></thead><tbody>
                {data.staffAccounts.map((staff) => <tr key={staff.id}><td><div className="person-cell"><Avatar name={staff.name} src={data.avatars[staff.id]} role={staff.role} size="sm" onClick={() => triggerAvatarUpload(staff.id)} /><b>{staff.name}</b></div></td><td><span className="role-pill">{t(staff.role)}</span></td><td>{staff.type ? t(staff.type) : "—"}</td><td>{staff.subject || "—"}</td><td>{staff.classes?.join(", ") || "—"}</td><td>{staff.email}</td>{canCreateAccounts && <td><button className="icon-button danger-text" onClick={() => deleteStaff(staff.id)}>×</button></td>}</tr>)}
              </tbody></table></div> : <EmptyState text={t("noStaff")} action={canCreateAccounts ? <button className="primary-button" onClick={() => setModal("staff")}>＋ {t("createStaff")}</button> : null} />}
            </section>
          )}

          {activePage === "attendance" && (
            <div className="content-columns">
              {role === "teacher" && <section className="panel-card form-panel"><SectionTitle title={t("markAttendance")} /><form className="stack-form" onSubmit={markAttendance}>
                <label className="field-label">{t("studentInfo")}<select name="studentId" required>{roleStudents.map((student) => <option key={student.id} value={student.id}>{student.name} · {student.className}</option>)}</select></label>
                <label className="field-label">{t("date")}<input name="date" type="date" defaultValue={todayDate} required /></label>
                <label className="field-label">{t("status")}<select name="status"><StatusOptions t={t} /></select></label>
                <button className="primary-button" type="submit">{t("save")}</button>
              </form></section>}
              <section className="panel-card table-panel"><SectionTitle title={t("attendanceRecords")} />
                {selectedStudentFilter(data.attendance).length ? <div className="table-scroll"><table><thead><tr><th>{t("studentInfo")}</th><th>{t("classLabel")}</th><th>{t("date")}</th><th>{t("status")}</th></tr></thead><tbody>{selectedStudentFilter(data.attendance).slice().reverse().map((record) => { const student = data.students.find((item) => item.id === record.studentId); return student && <tr key={record.id}><td>{student.name}</td><td>{student.className}</td><td>{record.date}</td><td><span className={`status-pill status-${record.status}`}>{t(record.status)}</span></td></tr>; })}</tbody></table></div> : <EmptyState text={t("noRecords")} />}
              </section>
            </div>
          )}

          {activePage === "grades" && (
            <div className="content-columns">
              {role === "teacher" && <section className="panel-card form-panel"><SectionTitle title={t("addGrade")} /><form className="stack-form" onSubmit={saveGrade}>
                <label className="field-label">{t("studentInfo")}<select name="studentId" required>{roleStudents.map((student) => <option key={student.id} value={student.id}>{student.name} · {student.className}</option>)}</select></label>
                <label className="field-label">{t("subject")}<input name="subject" required /></label>
                <label className="field-label">{t("score")}<input name="score" type="number" min="0" max="100" required /></label>
                <label className="field-label">{t("note")}<input name="note" /></label>
                <label className="field-label">{t("awardCoins")}<input name="coins" type="number" min="0" defaultValue="0" /></label>
                <button className="primary-button" type="submit">{t("save")}</button>
              </form></section>}
              <div className="record-stack"><section className="panel-card table-panel"><SectionTitle title={t("gradeRecords")} />
                {selectedStudentFilter(data.grades).length ? <div className="table-scroll"><table><thead><tr><th>{t("studentInfo")}</th><th>{t("subject")}</th><th>{t("score")}</th><th>{t("note")}</th><th>{t("date")}</th></tr></thead><tbody>{selectedStudentFilter(data.grades).slice().reverse().map((record) => { const student = data.students.find((item) => item.id === record.studentId); return <tr key={record.id}><td>{student?.name || t("unknown")}</td><td>{record.subject}</td><td><b>{record.score}</b></td><td>{record.note || "—"}</td><td>{record.date}</td></tr>; })}</tbody></table></div> : <EmptyState text={t("noRecords")} />}
              </section><section className="panel-card table-panel"><SectionTitle title={t("coinHistory")} />
                {selectedStudentFilter(data.coinLogs).length ? <div className="coin-history">{selectedStudentFilter(data.coinLogs).slice().reverse().map((log) => <div className="mini-stat-row" key={log.id}><span><b>{data.students.find((student) => student.id === log.studentId)?.name}</b><small>{log.note} · {log.date}</small></span><b className={log.amount < 0 ? "negative-amount" : "positive-amount"}>{log.amount > 0 ? "+" : ""}{log.amount} ✦</b></div>)}</div> : <EmptyState text={t("noRecords")} />}
              </section></div>
            </div>
          )}

          {activePage === "homework" && (
            <div className="content-columns">
              {role === "teacher" && <section className="panel-card form-panel"><SectionTitle title={t("assignHomework")} /><form className="stack-form" onSubmit={saveHomework}>
                <label className="field-label">{t("title")}<input name="title" required /></label><label className="field-label">{t("subject")}<input name="subject" required /></label>
                <label className="field-label">{t("className")}<select name="className" required>{(currentUser?.classes || []).map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="field-label">{t("dueDate")}<input name="dueDate" type="date" required /></label><label className="field-label">{t("coinReward")}<input name="coinReward" type="number" min="0" defaultValue="0" /></label>
                <label className="field-label">{t("description")}<textarea name="description" rows="3" /></label><button className="primary-button" type="submit">{t("assignHomework")}</button>
              </form></section>}
              <section className="panel-card homework-panel"><SectionTitle title={role === "student" || role === "parent" ? t("mySubmissions") : t("homeworkList")} />
                {visibleHomeworks.length ? <div className="homework-list">{visibleHomeworks.map((homework) => {
                  const submitted = currentStudentId && homework.submissions.some((item) => item.studentId === currentStudentId);
                  return <article className="homework-card" key={homework.id}><div className="homework-top"><span className="subject-tag">{homework.subject} · {homework.className}</span><span className={`status-pill ${submitted ? "status-paid" : "status-unpaid"}`}>{submitted ? t("submitted") : t("pending")}</span></div><h3>{homework.title}</h3><p>{homework.description || t("homeworkDescription")}</p><div className="homework-meta"><span>◷ {t("dueDate")}: {homework.dueDate}</span><span>✦ {homework.coinReward} {t("coin")}</span></div>
                    {role === "student" && currentStudentId && !submitted && <button className="secondary-button compact" onClick={() => submitHomework(homework.id)}>{t("submit")} →</button>}
                    {canManage && <small className="submission-count">{homework.submissions.length} / {data.students.filter((student) => student.className === homework.className).length} · {t("submitted")}</small>}
                  </article>;
                })}</div> : <EmptyState text={t("noHomework")} />}
              </section>
            </div>
          )}

          {activePage === "store" && (
            <section className="panel-card store-panel">
              {(role === "student" || role === "parent") && <div className="store-balance"><div><span className="balance-icon">✦</span><span>{t("balance")}</span></div><b>{targetStudent?.coins || 0}</b></div>}
              <SectionTitle title={t("items")} />
              {data.storeItems.length ?               <div className="store-grid">{data.storeItems.map((item, index) => <article className="store-card" key={item.id}><div className={`store-illustration store-color-${index % 4}`}><span>{["✦", "◈", "◇", "✧"][index % 4]}</span></div><div className="store-card-body"><h3>{item.name}</h3><p>{item.description || t("store")}</p><div className="store-buy-row"><span className="coin-price">✦ {item.price}</span>{role === "student" && <button className="primary-button compact" onClick={() => buyItem(item)}>{t("buy")}</button>}</div></div></article>)}</div> : <EmptyState text={t("noItems")} action={canManage ? <button className="primary-button" onClick={() => setModal("store")}>＋ {t("addStoreItem")}</button> : null} />}
            </section>
          )}

          {activePage === "orders" && (
            <section className="panel-card table-panel"><SectionTitle title={t("storeOrder")} />
              {data.orders.filter((order) => !currentStudentId || order.studentId === currentStudentId).length ? <div className="table-scroll"><table><thead><tr><th>{t("order")}</th><th>{t("studentInfo")}</th><th>{t("itemName")}</th><th>{t("price")}</th><th>{t("date")}</th><th>{t("orderStatus")}</th></tr></thead><tbody>{data.orders.filter((order) => !currentStudentId || order.studentId === currentStudentId).slice().reverse().map((order) => <tr key={order.id}><td>#{order.id.slice(-5).toUpperCase()}</td><td>{data.students.find((student) => student.id === order.studentId)?.name}</td><td>{order.itemName}</td><td>✦ {order.price}</td><td>{new Date(order.date).toLocaleDateString()}</td><td><span className="status-pill status-paid">{t("ordered")}</span></td></tr>)}</tbody></table></div> : <EmptyState text={t("noOrders")} />}
            </section>
          )}

          {activePage === "finance" && (
            <><section className="stat-grid finance-stats"><StatCard label={t("totalTuition")} value={`${totalTuition.toLocaleString()} UZS`} icon="finance" tone="violet" detail={t("totalStudents")} /><StatCard label={t("collected")} value={`${collected.toLocaleString()} UZS`} icon="finance" tone="green" detail={`${data.students.filter((item) => item.feePaid).length} ${t("paid").toLowerCase()}`} /><StatCard label={t("outstanding")} value={`${(totalTuition - collected).toLocaleString()} UZS`} icon="finance" tone="orange" detail={`${data.students.filter((item) => !item.feePaid).length} ${t("unpaid").toLowerCase()}`} /></section>
              <section className="panel-card table-panel finance-table"><SectionTitle title={t("financeOverview")} />
                {data.students.length ? <div className="table-scroll"><table><thead><tr><th>{t("studentInfo")}</th><th>{t("classLabel")}</th><th>{t("amountDue")}</th><th>{t("feeStatus")}</th><th>{t("transactions")}</th></tr></thead><tbody>{data.students.map((student) => <tr key={student.id}><td>{student.name}</td><td>{student.className}</td><td>{student.tuition.toLocaleString()} UZS</td><td><button className={`status-pill ${student.feePaid ? "status-paid" : "status-unpaid"}`} onClick={() => changeFee(student.id, !student.feePaid)}>{student.feePaid ? t("paid") : t("unpaid")}</button></td><td>{data.transactions.filter((item) => item.studentId === student.id).length}</td></tr>)}</tbody></table></div> : <EmptyState text={t("financeEmpty")} />}
              </section></>
          )}

          {activePage === "schedule" && (
            <div className="content-columns">
              {["director", "administrator", "manager"].includes(role) && <section className="panel-card form-panel"><SectionTitle title={t("saveSchedule")} /><form className="stack-form" onSubmit={saveSchedule}>
                <label className="field-label">{t("scheduleItem")}<input name="title" required /></label><label className="field-label">{t("className")}<select name="className" required>{classes.map((item) => <option key={item}>{item}</option>)}</select></label><label className="field-label">{t("subject")}<input name="subject" required /></label><label className="field-label">{t("time")}<input name="time" type="time" required /></label><button className="primary-button">{t("saveSchedule")}</button>
              </form></section>}
              <section className="panel-card schedule-panel"><SectionTitle title={t("schedule")} />
                {data.schedule.filter((item) => role !== "teacher" || (currentUser?.classes || []).includes(item.className)).length ? <div className="schedule-list">{data.schedule.filter((item) => role !== "teacher" || (currentUser?.classes || []).includes(item.className)).map((item) => <div className="schedule-row" key={item.id}><span className="schedule-time">{item.time}</span><span className="schedule-dot" /><span className="schedule-copy"><b>{item.title}</b><small>{item.subject} · {item.className}</small></span>{canManage && <button className="icon-button danger-text" onClick={() => update({ schedule: data.schedule.filter((entry) => entry.id !== item.id) })}>×</button>}</div>)}</div> : <EmptyState text={t("noRecords")} />}
              </section>
            </div>
          )}
        </div>
      </main>
      {canCreateAccounts && <button className="support-fab" title={t("quickActions")} onClick={() => { setActivePage("students"); setModal("student"); }}>＋</button>}
      {notice && <div className="toast" role="status"><span>✓</span>{notice}</div>}
      {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(""); }}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setModal("")} aria-label={t("cancel")}>×</button>
          {modal === "student" && <><div className="modal-eyebrow">{t("students")}</div><h2 id="modal-title">{t("createStudent")}</h2><p className="modal-subtitle">{t("studentInfo")} · {t("credentials")}</p>
            <form className="modal-form" data-form="student" onSubmit={saveStudent}>
              <div className="form-section-label">{t("studentInfo")}</div>
              <label className="field-label">{t("name")}<input name="name" required /></label>
              <div className="field-row"><label className="field-label">{t("className")}<input name="className" placeholder="5-A" required /></label><label className="field-label">{t("phone")}<input name="phone" type="tel" /></label></div>
              <div className="field-row"><label className="field-label">{t("tuition")}<input name="tuition" type="number" min="0" defaultValue="0" /></label><label className="field-label">{t("feeStatus")}<select name="feeStatus"><option value="unpaid">{t("unpaid")}</option><option value="paid">{t("paid")}</option></select></label></div>
              <label className="field-label">{t("photo")}<input name="photo" type="file" accept="image/*" onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => { const photoField = event.target.form.elements.photoData; photoField.value = String(reader.result); };
                reader.readAsDataURL(file);
              }} /><input type="hidden" name="photoData" /></label>
              <div className="form-section-label credential-header">{t("credentials")}<button className="text-button" type="button" onClick={() => { generateCredentials("student", "studentEmail", "studentPassword", setShowStudentPassword); generateCredentials("student", "parentEmail", "parentPassword", setShowParentPassword); }}>{t("autoGenerate")}</button></div>
              <CredentialFields t={t} prefix="student" emailName="studentEmail" passwordName="studentPassword" emailLabel={t("studentEmail")} passwordLabel={t("studentPassword")} visible={showStudentPassword} setVisible={setShowStudentPassword} onCopy={() => copyCredentials('[data-form="student"]', "studentEmail", "studentPassword")} />
              <CredentialFields t={t} prefix="student" emailName="parentEmail" passwordName="parentPassword" emailLabel={t("parentEmail")} passwordLabel={t("parentPassword")} visible={showParentPassword} setVisible={setShowParentPassword} onCopy={() => copyCredentials('[data-form="student"]', "parentEmail", "parentPassword")} />
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModal("")}>{t("cancel")}</button><button className="primary-button" type="submit">{t("create")}</button></div>
            </form>
          </>}
          {modal === "staff" && <><div className="modal-eyebrow">{t("staff")}</div><h2 id="modal-title">{t("createStaff")}</h2><p className="modal-subtitle">{t("credentials")}</p>
            <form className="modal-form" data-form="staff" onSubmit={saveStaff}>
              <label className="field-label">{t("role")}<select name="staffRole" onChange={(event) => { const detail = document.querySelector(".teacher-fields"); if (detail) detail.hidden = event.target.value !== "teacher"; }}><option value="teacher">{t("teacher")}</option><option value="manager">{t("manager")}</option></select></label>
              <label className="field-label">{t("name")}<input name="name" required /></label>
              <label className="field-label">{t("email")}<input name="email" type="email" required /></label>
              <div className="field-label">{t("password")}<div className="credential-input"><input name="password" type={showStaffPassword ? "text" : "password"} required /><button type="button" onClick={() => setShowStaffPassword(!showStaffPassword)}>{showStaffPassword ? t("hide") : t("show")}</button></div></div>
              <div className="form-tools"><button className="text-button" type="button" onClick={() => { const form = document.querySelector('[data-form="staff"]'); form.elements.email.value = makeRandomEmail(form.elements.name.value); form.elements.password.value = Math.random().toString(36).slice(2, 8).toUpperCase() + Math.floor(10 + Math.random() * 90); setShowStaffPassword(true); }}>{t("autoGenerate")}</button><button className="text-button" type="button" onClick={() => copyCredentials('[data-form="staff"]', "email", "password")}>{t("copy")}</button></div>
              <div className="teacher-fields"><div className="field-row"><label className="field-label">{t("teacherType")}<select name="type"><option value="subjectTeacher">{t("subjectTeacher")}</option><option value="homeroomTeacher">{t("homeroomTeacher")}</option><option value="mentor">{t("mentor")}</option><option value="clubTeacher">{t("clubTeacher")}</option></select></label><label className="field-label">{t("subject")}<input name="subject" /></label></div>
                <label className="field-label">{t("assignedClasses")}<input name="classes" placeholder="5-A, 6-B" /><small>{t("yourClass")}</small></label></div>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModal("")}>{t("cancel")}</button><button className="primary-button" type="submit">{t("create")}</button></div>
            </form>
          </>}
          {modal === "store" && <><div className="modal-eyebrow">{t("store")}</div><h2 id="modal-title">{t("addStoreItem")}</h2><form className="modal-form" onSubmit={saveStoreItem}><label className="field-label">{t("itemName")}<input name="name" required /></label><label className="field-label">{t("price")}<input name="price" type="number" min="0" required /></label><label className="field-label">{t("description")}<textarea name="description" rows="3" /></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModal("")}>{t("cancel")}</button><button className="primary-button">{t("addItem")}</button></div></form></>}
          {modal === "reset" && <><div className="modal-eyebrow">{t("settings")}</div><h2 id="modal-title">{t("resetData")}</h2><p className="modal-subtitle">{t("confirmReset")}</p><div className="modal-actions"><button className="secondary-button" onClick={() => setModal("")}>{t("cancel")}</button><button className="danger-button" onClick={() => resetRecords(role === "director")}>{t("resetData")}</button></div></>}
        </section>
      </div>}
      {(role === "administrator" || role === "director") && <div className="reset-control"><button className="text-button" onClick={() => setModal("reset")}>↺ {t("resetData")}</button>{role === "director" && <button className="text-button danger-text" onClick={() => resetRecords(true)}>{language === "uz" ? "To'liq tizimni tozalash" : language === "ru" ? "Полный сброс системы" : "Full system reset"}</button>}</div>}
    </div>
  );
}

function LanguagePicker({ language, setLanguage }) {
  const labels = { uz: "UZ", ru: "RU", en: "EN" };
  return <label className="language-picker" aria-label="Language"><span>◎</span><select value={language} onChange={(event) => setLanguage(event.target.value)}>{languages.map((item) => <option key={item} value={item}>{labels[item]}</option>)}</select></label>;
}
function StatCard({ label, value, icon, tone, detail }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div><span className={`stat-decoration ${tone}`} /></article>;
}
function SectionTitle({ title, link, onLink }) {
  return <div className="section-title"><h2>{title}</h2>{link && <button className="text-button" onClick={onLink}>{link} ↗</button>}</div>;
}
function EmptyState({ text, action }) {
  return <div className="empty-state"><span className="empty-icon">◌</span><p>{text}</p>{action}</div>;
}
function ActivityRow({ entry, student }) {
  return <div className="activity-row"><span className="activity-symbol">✦</span><span><b>{entry.activity}{student ? ` · ${student.name}` : ""}</b><small>{entry.detail || entry.date}</small></span><time>{entry.date ? new Date(entry.date).toLocaleDateString() : ""}</time></div>;
}
function StatusOptions({ t }) {
  return <><option value="present">{t("present")}</option><option value="late">{t("late")}</option><option value="absent">{t("absent")}</option><option value="excused">{t("excused")}</option></>;
}
function CredentialFields({ t, prefix, emailName, passwordName, emailLabel, passwordLabel, visible, setVisible, onCopy }) {
  return <div className="credential-block" data-credential-prefix={prefix}>
    <label className="field-label">{emailLabel}<input name={emailName} type="email" required /></label>
    <label className="field-label">{passwordLabel}<div className="credential-input"><input name={passwordName} type={visible ? "text" : "password"} required /><button type="button" onClick={() => setVisible(!visible)}>{visible ? t("hide") : t("show")}</button></div></label>
    <button className="text-button copy-line" type="button" onClick={onCopy}>{t("copy")}</button>
  </div>;
}
