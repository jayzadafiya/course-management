import { Teacher } from "../types";

const mockTeachers: Teacher[] = [
  {
    id: "T001",
    firstName: "Dr. James",
    lastName: "Wilson",
    email: "james.wilson@example.com",
    phone: "+1 (555) 111-2222",
    department: "Computer Science",
    specialization: "Artificial Intelligence",
  },
  {
    id: "T002",
    firstName: "Dr. Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 222-3333",
    department: "Computer Science",
    specialization: "Web Development",
  },
  {
    id: "T003",
    firstName: "Prof. Michael",
    lastName: "Davis",
    email: "michael.davis@example.com",
    phone: "+1 (555) 333-4444",
    department: "Mathematics",
    specialization: "Calculus & Linear Algebra",
  },
  {
    id: "T004",
    firstName: "Dr. Emily",
    lastName: "Brown",
    email: "emily.brown@example.com",
    phone: "+1 (555) 444-5555",
    department: "Physics",
    specialization: "Quantum Mechanics",
  },
  {
    id: "T005",
    firstName: "Prof. Robert",
    lastName: "Smith",
    email: "robert.smith@example.com",
    phone: "+1 (555) 555-6666",
    department: "Chemistry",
    specialization: "Organic Chemistry",
  },
  {
    id: "T006",
    firstName: "Dr. Lisa",
    lastName: "Miller",
    email: "lisa.miller@example.com",
    phone: "+1 (555) 666-7777",
    department: "Biology",
    specialization: "Molecular Biology",
  },
  {
    id: "T007",
    firstName: "Prof. David",
    lastName: "Martinez",
    email: "david.martinez@example.com",
    phone: "+1 (555) 777-8888",
    department: "Computer Science",
    specialization: "Database Systems",
  },
  {
    id: "T008",
    firstName: "Dr. Jennifer",
    lastName: "Garcia",
    email: "jennifer.garcia@example.com",
    phone: "+1 (555) 888-9999",
    department: "English",
    specialization: "Literature & Composition",
  },
  {
    id: "T009",
    firstName: "Prof. Christopher",
    lastName: "Anderson",
    email: "christopher.anderson@example.com",
    phone: "+1 (555) 999-0000",
    department: "History",
    specialization: "Modern History",
  },
  {
    id: "T010",
    firstName: "Dr. Mary",
    lastName: "Taylor",
    email: "mary.taylor@example.com",
    phone: "+1 (555) 101-1111",
    department: "Computer Science",
    specialization: "Software Engineering",
  },
  {
    id: "T011",
    firstName: "Prof. Kevin",
    lastName: "Thomas",
    email: "kevin.thomas@example.com",
    phone: "+1 (555) 202-2222",
    department: "Economics",
    specialization: "Microeconomics",
  },
  {
    id: "T012",
    firstName: "Dr. Amanda",
    lastName: "Jackson",
    email: "amanda.jackson@example.com",
    phone: "+1 (555) 303-3333",
    department: "Psychology",
    specialization: "Cognitive Psychology",
  },
  {
    id: "T013",
    firstName: "Prof. Daniel",
    lastName: "White",
    email: "daniel.white@example.com",
    phone: "+1 (555) 404-4444",
    department: "Computer Science",
    specialization: "Cybersecurity",
  },
  {
    id: "T014",
    firstName: "Dr. Rebecca",
    lastName: "Harris",
    email: "rebecca.harris@example.com",
    phone: "+1 (555) 505-5555",
    department: "Philosophy",
    specialization: "Ethics",
  },
  {
    id: "T015",
    firstName: "Prof. William",
    lastName: "Martin",
    email: "william.martin@example.com",
    phone: "+1 (555) 606-6666",
    department: "Mathematics",
    specialization: "Statistics",
  },
  {
    id: "T016",
    firstName: "Dr. Patricia",
    lastName: "Lee",
    email: "patricia.lee@example.com",
    phone: "+1 (555) 707-7777",
    department: "Art",
    specialization: "Digital Art",
  },
  {
    id: "T017",
    firstName: "Prof. Richard",
    lastName: "Clark",
    email: "richard.clark@example.com",
    phone: "+1 (555) 808-8888",
    department: "Computer Science",
    specialization: "Mobile Development",
  },
  {
    id: "T018",
    firstName: "Dr. Barbara",
    lastName: "Lewis",
    email: "barbara.lewis@example.com",
    phone: "+1 (555) 909-9999",
    department: "Biology",
    specialization: "Genetics",
  },
  {
    id: "T019",
    firstName: "Prof. Thomas",
    lastName: "Walker",
    email: "thomas.walker@example.com",
    phone: "+1 (555) 010-1010",
    department: "Political Science",
    specialization: "International Relations",
  },
  {
    id: "T020",
    firstName: "Dr. Carol",
    lastName: "Hall",
    email: "carol.hall@example.com",
    phone: "+1 (555) 111-1111",
    department: "Mathematics",
    specialization: "Abstract Algebra",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const teacherApi = {
  getAllTeachers: async (): Promise<Teacher[]> => {
    await delay(500);
    return [...mockTeachers];
  },

  getTeacherById: async (id: string): Promise<Teacher | null> => {
    await delay(300);
    return mockTeachers.find((teacher) => teacher.id === id) || null;
  },

  searchTeachers: async (query: string): Promise<Teacher[]> => {
    await delay(400);
    const lowerQuery = query.toLowerCase();
    return mockTeachers.filter(
      (teacher) =>
        teacher.firstName.toLowerCase().includes(lowerQuery) ||
        teacher.lastName.toLowerCase().includes(lowerQuery) ||
        teacher.email.toLowerCase().includes(lowerQuery) ||
        teacher.department.toLowerCase().includes(lowerQuery) ||
        teacher.id.toLowerCase().includes(lowerQuery)
    );
  },

  addTeacher: async (teacher: Omit<Teacher, "id">): Promise<Teacher> => {
    await delay(600);
    const newTeacher: Teacher = {
      ...teacher,
      id: `T${String(mockTeachers.length + 1).padStart(3, "0")}`,
    };
    mockTeachers.push(newTeacher);
    return newTeacher;
  },

  updateTeacher: async (
    id: string,
    updates: Partial<Teacher>
  ): Promise<Teacher | null> => {
    await delay(600);
    const index = mockTeachers.findIndex((teacher) => teacher.id === id);
    if (index === -1) return null;

    mockTeachers[index] = { ...mockTeachers[index], ...updates };
    return mockTeachers[index];
  },

  deleteTeacher: async (id: string): Promise<boolean> => {
    await delay(500);
    const index = mockTeachers.findIndex((teacher) => teacher.id === id);
    if (index === -1) return false;

    mockTeachers.splice(index, 1);
    return true;
  },
};
