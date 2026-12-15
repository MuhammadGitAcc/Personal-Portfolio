import type { Project } from "../types";
import kareemImage from "../assets/images/projects/kareem-ims.webp";
import taskManagementImage from "../assets/images/projects/employee-task-management.webp";
import expenseTrackerImage from "../assets/images/projects/expense-tracker.webp";

export const projects: Project[] = [
  {
    slug: "kareem-ims",
    title: { en: "Kareem | Inventory System", ar: "Kareem | Inventory System" },
    description: {
      en: "A full-stack, multi-branch platform for managing inventory, sales and repairs in retail shops. It covers serial and batch tracking, point-of-sale checkout, purchase orders, branch transfers, treasury, staff roles, offline support and three languages: English, Arabic and German.",
      ar: "منصة متكاملة متعددة الفروع لإدارة المخزون والمبيعات والصيانة في المتاجر. تشمل تتبّع الأرقام التسلسلية والدفعات، ونقطة البيع، وأوامر الشراء، والتحويل بين الفروع، والخزينة، وصلاحيات الموظفين، ودعم العمل دون اتصال، وتدعم العربية والإنجليزية والألمانية.",
    },
    imageAlt: {
      en: "Kareem dashboard showing store tools, repair status counts and a sales overview chart",
      ar: "لوحة تحكم كريم تعرض أدوات المتجر وأعداد حالات الصيانة ومخططاً لنظرة عامة على المبيعات",
    },
    image: kareemImage,
    tags: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
    ],
    category: "management",
    liveUrl: "https://kareem-ims.pages.dev",
    featured: true,
  },
  {
    slug: "employee-task-management",
    title: { en: "Employee Task Management", ar: "Employee Task Management" },
    description: {
      en: "A full-stack platform for managing team work: tasks with a drag-and-drop Kanban board, comments and activity history, dashboard charts, notifications and live team chat, with role-based access for admins, managers and employees.",
      ar: "منصة متكاملة لإدارة عمل الفريق: مهام مع لوحة كانبان بالسحب والإفلات، وتعليقات وسجل نشاط، ولوحة معلومات برسوم بيانية، وإشعارات، ومحادثة مباشرة للفريق، مع صلاحيات حسب الدور للمسؤول والمدير والموظف.",
    },
    imageAlt: {
      en: "Task list with search and filters, a notifications panel and a form for creating a task",
      ar: "قائمة مهام مع بحث وعوامل تصفية، ولوحة إشعارات، ونموذج لإنشاء مهمة",
    },
    image: taskManagementImage,
    tags: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "WebSocket",
    ],
    category: "management",
    liveUrl: "https://employee-task-management-system.pages.dev/",
    repoUrl: "https://github.com/MuhammadGitAcc/Employee_Task_Management_System",
    featured: true,
  },
  {
    slug: "expense-tracker",
    title: { en: "Expense Tracker", ar: "Expense Tracker" },
    description: {
      en: "A full-stack personal finance app for tracking expenses, income and transfers across several accounts and currencies. It includes budgets with alerts, recurring transactions, receipt uploads, a dashboard with charts, CSV, Excel and PDF report exports, email verification and notifications, in English and Arabic with full right-to-left support.",
      ar: "تطبيق متكامل للمالية الشخصية لتتبّع المصروفات والدخل والتحويلات عبر عدة حسابات وعملات. يشمل ميزانيات مع تنبيهات، ومعاملات متكررة، ورفع الإيصالات، ولوحة معلومات برسوم بيانية، وتصدير التقارير إلى CSV وExcel وPDF، والتحقق من البريد الإلكتروني والإشعارات، بالعربية والإنجليزية مع دعم كامل للاتجاه من اليمين إلى اليسار.",
    },
    imageAlt: {
      en: "Expense Tracker dashboard in Arabic showing balance, income, expense and savings cards, a spending-by-category chart and a daily income and expenses chart",
      ar: "لوحة تحكم Expense Tracker تعرض بطاقات الرصيد والدخل والمصروفات والمدخرات، ومخططاً للإنفاق حسب الفئة، ومخططاً للدخل والمصروفات اليومية",
    },
    image: expenseTrackerImage,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "TanStack Query",
      "Docker",
    ],
    category: "finance",
    liveUrl: "https://pro-expense-tracker.pages.dev/",
    repoUrl: "https://github.com/MuhammadGitAcc/Expense-Tracker",
    featured: true,
  },
];
