

const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "amit.kumar@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Fix login bug",
        description: "Resolve issue with user not being able to log in",
        date: "2025-07-20",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Write unit tests",
        description: "Add tests for user module",
        date: "2025-07-18",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Update docs",
        description: "Revise README with new API usage",
        date: "2025-07-21",
        category: "Documentation"
      }
    ],
    taskCount: { active: 2, newTask: 1, complete: 1, failed: 0 }
  },
  {
    id: 2,
    firstName: "Priya",
    email: "priya.sharma@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Design dashboard UI",
        description: "Create wireframes for admin dashboard",
        date: "2025-07-22",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Fix CSS issue",
        description: "Correct layout breaking on mobile view",
        date: "2025-07-17",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Update component styles",
        description: "Refactor styles using Tailwind",
        date: "2025-07-20",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Logo redesign",
        description: "Design a modern logo",
        date: "2025-07-19",
        category: "Branding"
      }
    ],
    taskCount: { active: 2, newTask: 1, complete: 2, failed: 0 }
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "rahul.verma@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "API integration",
        description: "Connect React frontend to backend API",
        date: "2025-07-20",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Database schema update",
        description: "Add new fields for user preferences",
        date: "2025-07-21",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Email service setup",
        description: "Configure nodemailer for transactional emails",
        date: "2025-07-18",
        category: "DevOps"
      }
    ],
    taskCount: { active: 2, newTask: 1, complete: 1, failed: 0 }
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "sneha.mishra@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Create registration page",
        description: "Develop UI for new user registration",
        date: "2025-07-20",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Setup CI/CD",
        description: "Integrate GitHub Actions for deployments",
        date: "2025-07-16",
        category: "DevOps"
      },
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Optimize images",
        description: "Compress and replace heavy images on homepage",
        date: "2025-07-22",
        category: "Performance"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "SEO Audit",
        description: "Improve metadata and URL structure",
        date: "2025-07-17",
        category: "Marketing"
      }
    ],
    taskCount: { active: 2, newTask: 1, complete: 2, failed: 0 }
  },
  {
    id: 5,
    firstName: "Vikram",
    email: "vikram.patel@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Build user analytics",
        description: "Track and report active users weekly",
        date: "2025-07-21",
        category: "Analytics"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Migrate data",
        description: "Move user data to new database cluster",
        date: "2025-07-15",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Performance testing",
        description: "Run load tests using JMeter",
        date: "2025-07-23",
        category: "Testing"
      }
    ],
    taskCount: { active: 2, newTask: 1, complete: 1, failed: 0 }
  }
];



const admin = [
  {
    id: 100,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    console.log(employees,admin)
    return {employees , admin};

}