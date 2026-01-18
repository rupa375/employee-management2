// localStorage.clear();
const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Design Login UI",
        description: "Create login page UI",
        date: "2026-01-10",
        category: "UI/UX",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar",
        date: "2026-01-08",
        category: "Bug Fix",
        active: false,
        newTask:true,
        completed: true,
        failed: false
      },
      {
        title: "API Integration",
        description: "Integrate login API",
        date: "2026-01-12",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Create Dashboard",
        description: "Build admin dashboard layout",
        date: "2026-01-11",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress website images",
        date: "2026-01-07",
        category: "Performance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write Unit Tests",
        description: "Add tests for auth module",
        date: "2026-01-13",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 3,
    firstName: "Rohit",
    email: "employee3@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Database Schema",
        description: "Design user table schema",
        date: "2026-01-09",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "JWT Authentication",
        description: "Implement JWT auth",
        date: "2026-01-14",
        category: "Security",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix API Error",
        description: "Resolve 500 error issue",
        date: "2026-01-06",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Create Reports",
        description: "Generate monthly reports",
        date: "2026-01-05",
        category: "Reports",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Role Management",
        description: "Add role-based access",
        date: "2026-01-15",
        category: "Security",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix CSS Issues",
        description: "Resolve responsive layout bugs",
        date: "2026-01-10",
        category: "CSS",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 5,
    firstName: "Karan",
    email: "employee5@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Deploy App",
        description: "Deploy app to production",
        date: "2026-01-16",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Server Monitoring",
        description: "Setup monitoring tools",
        date: "2026-01-04",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Deployment Error",
        description: "Resolve build failure",
        date: "2026-01-03",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = localStorage.getItem("employees");
  const admin = localStorage.getItem("admin");

  return {
    employees: employees ? JSON.parse(employees) : [],
    admin: admin ? JSON.parse(admin) : []
  };
}
