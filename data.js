// GST & MCA Team Operations Portal - In-Memory Database

const APP_DATABASE = {
  currentUser: {
    name: "Alex Rivera",
    role: "SENIOR MANAGER",
    division: "Central Division",
    department: "Operations Management",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },

  employees: [
    {
      id: "EMP-2034",
      name: "Arjun Kapoor",
      role: "Tax Associate",
      dept: "GST DIVISION",
      status: "Active",
      attendance: "Present (09:12 AM)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [75, 82, 80, 88, 92], // Jan, Feb, Mar, Apr, May
      trendPercentage: "+12% vs LY",
      avgPerformance: 92,
      tasksDone: 124,
      attendanceHistory: [
        { date: "Monday, May 15", time: "09:12 AM", status: "On-Time" },
        { date: "Friday, May 12", time: "08:58 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "10:15 AM", status: "Late" },
        { date: "Wednesday, May 10", time: "09:05 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2045",
      name: "Priya Sharma",
      role: "Lead Auditor",
      dept: "MCA COMPLIANCE",
      status: "Active",
      attendance: "Late (10:05 AM)",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [68, 74, 85, 89, 90],
      trendPercentage: "+8% vs LY",
      avgPerformance: 88,
      tasksDone: 142,
      attendanceHistory: [
        { date: "Monday, May 15", time: "10:05 AM", status: "Late" },
        { date: "Friday, May 12", time: "09:00 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "08:45 AM", status: "On-Time" },
        { date: "Wednesday, May 10", time: "09:10 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2011",
      name: "Rahul Verma",
      role: "Data Entry Specialist",
      dept: "RECORDS DIVISION",
      status: "Active",
      attendance: "Present (08:55 AM)",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [70, 75, 78, 81, 84],
      trendPercentage: "+4% vs LY",
      avgPerformance: 84,
      tasksDone: 98,
      attendanceHistory: [
        { date: "Monday, May 15", time: "08:55 AM", status: "On-Time" },
        { date: "Friday, May 12", time: "08:50 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "08:55 AM", status: "On-Time" },
        { date: "Wednesday, May 10", time: "09:00 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2089",
      name: "Sanya Khan",
      role: "Senior Consultant",
      dept: "CORPORATE LAW",
      status: "On Leave",
      attendance: "N/A",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [85, 87, 86, 88, 87],
      trendPercentage: "+1% vs LY",
      avgPerformance: 87,
      tasksDone: 115,
      attendanceHistory: [
        { date: "Monday, May 15", time: "N/A", status: "On Leave" },
        { date: "Friday, May 12", time: "N/A", status: "On Leave" },
        { date: "Thursday, May 11", time: "09:12 AM", status: "On-Time" },
        { date: "Wednesday, May 10", time: "09:02 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2055",
      name: "Jordan Smith",
      role: "Field Associate",
      dept: "GST DIVISION",
      status: "Active",
      attendance: "Present (08:45 AM)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [72, 78, 80, 84, 89],
      trendPercentage: "+10% vs LY",
      avgPerformance: 89,
      tasksDone: 110,
      attendanceHistory: [
        { date: "Monday, May 15", time: "08:45 AM", status: "On-Time" },
        { date: "Friday, May 12", time: "08:48 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "08:52 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2067",
      name: "Amara Miller",
      role: "Compliance Officer",
      dept: "MCA COMPLIANCE",
      status: "Active",
      attendance: "Late (09:15 AM)",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [80, 82, 85, 84, 88],
      trendPercentage: "+5% vs LY",
      avgPerformance: 88,
      tasksDone: 104,
      attendanceHistory: [
        { date: "Monday, May 15", time: "09:15 AM", status: "Late" },
        { date: "Friday, May 12", time: "09:05 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "08:55 AM", status: "On-Time" }
      ]
    },
    {
      id: "EMP-2078",
      name: "Rahul Patel",
      role: "Legal Intern",
      dept: "RECORDS DIVISION",
      status: "Active",
      attendance: "Present (08:52 AM)",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [60, 65, 70, 75, 78],
      trendPercentage: "+18% vs LY",
      avgPerformance: 78,
      tasksDone: 62,
      attendanceHistory: [
        { date: "Monday, May 15", time: "08:52 AM", status: "On-Time" },
        { date: "Friday, May 12", time: "08:55 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "09:22 AM", status: "Late" }
      ]
    },
    {
      id: "EMP-2099",
      name: "Sarah Chen",
      role: "Tax Consultant",
      dept: "GST DIVISION",
      status: "Active",
      attendance: "Checked Out (03:30 PM)",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      performanceTrend: [88, 90, 91, 93, 95],
      trendPercentage: "+7% vs LY",
      avgPerformance: 95,
      tasksDone: 156,
      attendanceHistory: [
        { date: "Monday, May 15", time: "09:00 AM", status: "On-Time" },
        { date: "Friday, May 12", time: "08:59 AM", status: "On-Time" },
        { date: "Thursday, May 11", time: "08:58 AM", status: "On-Time" }
      ]
    }
  ],

  clients: [
    {
      name: "Acme Corporation Ltd.",
      industry: "Manufacturing",
      gstin: "27AAACA1234A1Z5",
      serviceTypes: ["GST RETURN", "AUDIT"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 4,
      status: "Active",
      lastUpdate: "2 hours ago"
    },
    {
      name: "Blue Sky Solutions",
      industry: "IT Services",
      gstin: "07BBBCB5678B1Z2",
      serviceTypes: ["MCA FILING"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 1,
      status: "Pending",
      lastUpdate: "1 day ago"
    },
    {
      name: "Global Tradings",
      industry: "Retail & Wholesale",
      gstin: "29GGGCG9101G2Z8",
      serviceTypes: ["GST RETURN"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 2,
      status: "Active",
      lastUpdate: "5 hours ago"
    },
    {
      name: "Oceanic Logistics",
      industry: "Supply Chain",
      gstin: "19OOOCO1213O4Z3",
      serviceTypes: ["MCA FILING", "COMPLIANCE"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 1,
      status: "Critical Delay",
      lastUpdate: "Just now"
    },
    {
      name: "Stellar Designs",
      industry: "Creative Agency",
      gstin: "27SSSSZ1415S5Z1",
      serviceTypes: ["GST RETURN"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 2,
      status: "Active",
      lastUpdate: "3 days ago"
    }
  ],

  tasks: [
    {
      id: "task-1",
      title: "Q3 GST Filing Review",
      client: "Reliance Retail Ltd.",
      category: "GST Return",
      status: "todo",
      dueDate: "15 Oct",
      priority: "Normal",
      assignee: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
    },
    {
      id: "task-2",
      title: "Company Incorporation",
      client: "TechNova Solutions",
      category: "High Priority",
      status: "todo",
      dueDate: "Today",
      priority: "High",
      assignee: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
    },
    {
      id: "task-3",
      title: "TDS reconciliation",
      client: "Zenith Enterprises",
      category: "In Progress",
      status: "inprogress",
      dueDate: "18 Oct",
      priority: "Normal",
      assignee: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
    },
    {
      id: "task-4",
      title: "MCA Annual Filing",
      client: "Indus Valley Corp",
      category: "Pending Info",
      status: "waiting",
      dueDate: "Delayed",
      priority: "High",
      assignee: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format&fit=crop&q=80"
    },
    {
      id: "task-5",
      title: "Audit Compliance Log",
      client: "Blue Star Logistics",
      category: "Lead Review",
      status: "review",
      dueDate: "12 Oct",
      priority: "Normal",
      assignee: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format&fit=crop&q=80"
    }
  ],

  dailyUpdates: [
    {
      id: "up-1",
      employee: "Amit Mishra",
      client: "Reliance Industries",
      time: "10:45 AM",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      content: "Completed the GST Annual Return (GSTR-9) filing for FY 2022-23. Reconciled purchase register with GSTR-2A data and addressed discrepancies in Input Tax Credit claims. All documents uploaded to the portal.",
      attachment: "GSTR9_Draft_Final.pdf",
      status: "Pending"
    },
    {
      id: "up-2",
      employee: "Sneha Kapoor",
      client: "Tata Steel",
      time: "09:15 AM",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      content: "Initiated MCA 21 form filing for Appointment of Director (DIR-12). Validated DIN details and attached consent letters. Pending e-signature from the client representative.",
      attachment: null,
      status: "Pending"
    },
    {
      id: "up-3",
      employee: "Rahul Jain",
      client: "HDFC Bank",
      time: "Yesterday, 5:30 PM",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      content: "Weekly internal audit of TDS compliance documents completed. All 24Q and 26Q filings for the quarter are in order. No major discrepancies found.",
      attachment: null,
      status: "Approved"
    }
  ],

  documents: {
    storageUsed: 32.4,
    storageLimit: 50,
    folders: [
      { name: "FY 2023-24 Returns", files: 124, size: "2.4 GB" },
      { name: "Client KYC Docs", files: 89, size: "1.1 GB" },
      { name: "Audit Reports", files: 56, size: "840 MB" },
      { name: "MCA Compliance", files: 212, size: "4.7 GB" }
    ],
    categories: [
      { name: "All Documents", count: 1284, active: true },
      { name: "GST Documents", count: 452 },
      { name: "MCA Documents", count: 318 },
      { name: "Client Files", count: 514 }
    ],
    files: [
      { name: "GSTR-3B_August_2023.pdf", client: "Reliance Industries Ltd.", size: "2.4 MB", type: "GST", date: "Oct 24, 2023" },
      { name: "Annual_Return_Form_11.docx", client: "Tata Consultancy Services", size: "1.1 MB", type: "MCA", date: "Oct 22, 2023" },
      { name: "Pan_Card_Verification_Bulk.xlsx", client: "Private Client - Sharma", size: "450 KB", type: "CLIENT FILES", date: "Oct 21, 2023" },
      { name: "Incorporation_Certificate_V2.pdf", client: "Zomato Limited", size: "3.8 MB", type: "MCA", date: "Oct 19, 2023" },
      { name: "TDS_Challan_Receipt.jpg", client: "HDFC Bank", size: "890 KB", type: "GST", date: "Oct 18, 2023" }
    ],
    activity: [
      { user: "Anil Kumar", action: "uploaded 5 new files to", target: "Client Files / Reliance Industries", time: "2 hours ago", type: "upload" },
      { user: "Megha Singh", action: "downloaded", target: "Audit_Report_Q3.pdf", time: "5 hours ago", type: "download" },
      { user: "Admin", action: "deleted 2 duplicate entries from", target: "FY 2023-24 Returns", time: "Yesterday, 14:20", type: "delete" }
    ]
  },

  incentives: {
    estimatedPayout: 485000,
    payoutChange: "+12%",
    teamAvgScore: 84.2,
    avgScoreChange: "-2.1%",
    currentLeader: {
      name: "Amit Sharma",
      score: 97.4,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    leaderboard: [
      { rank: 1, name: "Amit Sharma", team: "GST Compliance", score: 97.4, trend: "up", incentive: 10000, status: "QUALIFIED" },
      { rank: 2, name: "Priya Patel", team: "Audit Team", score: 92.1, trend: "up", incentive: 10000, status: "QUALIFIED" },
      { rank: 3, name: "Vikram Singh", team: "MCA Filings", score: 88.5, trend: "flat", incentive: 7500, status: "QUALIFIED" },
      { rank: 4, name: "Sanya Mirza", team: "Direct Tax", score: 81.2, trend: "down", incentive: 7500, status: "QUALIFIED" },
      { rank: 5, name: "Rahul Verma", team: "Admin Support", score: 76.4, trend: "up", incentive: 5000, status: "ON TRACK" }
    ],
    tiers: [
      { title: "Tier 1 (90+)", count: 12 },
      { title: "Tier 2 (80-89)", count: 18 },
      { title: "Tier 3 (70-79)", count: 8 },
      { title: "No Incentive", count: 4 }
    ],
    tasks: [
      { title: "Review Q3 GST Filings", info: "Due in 2 days • +5 Score potential" },
      { title: "Audit Client 'Z-Corp'", info: "Ongoing • Quality metric weighted" }
    ]
  },

  reports: {
    completionRate: 94.2,
    onTimeDelivery: 88.5,
    productivityIndex: 1.24,
    alerts: [
      { id: "al-1", type: "error", title: "GST Filing Overdue: Reliance Ind.", desc: "Task assigned to Rahul S. is past the internal deadline by 24 hours. Immediate action required.", time: "2h ago" },
      { id: "al-2", type: "warning", title: "Client Satisfaction Alert: Tata Group", desc: "Response time for recent query exceeded 4 hours. Regional benchmark is 2 hours.", time: "5h ago" }
    ]
  }
};
