import { Student } from "../types";

const mockStudents: Student[] = [
  {
    id: "S001",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    enrollmentDate: "2024-01-15",
    status: "active",
  },
  {
    id: "S002",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    phone: "+1 (555) 234-5678",
    enrollmentDate: "2024-02-20",
    status: "active",
  },
  {
    id: "S003",
    firstName: "Michael",
    lastName: "Johnson",
    email: "michael.j@example.com",
    phone: "+1 (555) 345-6789",
    enrollmentDate: "2024-01-10",
    status: "active",
  },
  {
    id: "S004",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@example.com",
    phone: "+1 (555) 456-7890",
    enrollmentDate: "2024-03-05",
    status: "inactive",
  },
  {
    id: "S005",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@example.com",
    phone: "+1 (555) 567-8901",
    enrollmentDate: "2024-02-28",
    status: "active",
  },
  {
    id: "S006",
    firstName: "Sarah",
    lastName: "Martinez",
    email: "sarah.m@example.com",
    phone: "+1 (555) 678-9012",
    enrollmentDate: "2024-01-25",
    status: "active",
  },
  {
    id: "S007",
    firstName: "James",
    lastName: "Anderson",
    email: "james.anderson@example.com",
    phone: "+1 (555) 789-0123",
    enrollmentDate: "2024-03-15",
    status: "active",
  },
  {
    id: "S008",
    firstName: "Lisa",
    lastName: "Taylor",
    email: "lisa.taylor@example.com",
    phone: "+1 (555) 890-1234",
    enrollmentDate: "2024-02-10",
    status: "active",
  },
  {
    id: "S009",
    firstName: "Robert",
    lastName: "Thomas",
    email: "robert.thomas@example.com",
    phone: "+1 (555) 901-2345",
    enrollmentDate: "2024-03-20",
    status: "active",
  },
  {
    id: "S010",
    firstName: "Jennifer",
    lastName: "Brown",
    email: "jennifer.b@example.com",
    phone: "+1 (555) 012-3456",
    enrollmentDate: "2024-01-30",
    status: "active",
  },
  {
    id: "S011",
    firstName: "William",
    lastName: "Lee",
    email: "william.lee@example.com",
    phone: "+1 (555) 123-5678",
    enrollmentDate: "2024-02-15",
    status: "active",
  },
  {
    id: "S012",
    firstName: "Patricia",
    lastName: "White",
    email: "patricia.white@example.com",
    phone: "+1 (555) 234-6789",
    enrollmentDate: "2024-03-01",
    status: "inactive",
  },
  {
    id: "S013",
    firstName: "Charles",
    lastName: "Harris",
    email: "charles.harris@example.com",
    phone: "+1 (555) 345-7890",
    enrollmentDate: "2024-01-20",
    status: "active",
  },
  {
    id: "S014",
    firstName: "Mary",
    lastName: "Martin",
    email: "mary.martin@example.com",
    phone: "+1 (555) 456-8901",
    enrollmentDate: "2024-02-25",
    status: "active",
  },
  {
    id: "S015",
    firstName: "Christopher",
    lastName: "Garcia",
    email: "christopher.g@example.com",
    phone: "+1 (555) 567-9012",
    enrollmentDate: "2024-03-10",
    status: "active",
  },
  {
    id: "S016",
    firstName: "Linda",
    lastName: "Rodriguez",
    email: "linda.r@example.com",
    phone: "+1 (555) 678-0123",
    enrollmentDate: "2024-02-05",
    status: "active",
  },
  {
    id: "S017",
    firstName: "Daniel",
    lastName: "Lewis",
    email: "daniel.lewis@example.com",
    phone: "+1 (555) 789-1234",
    enrollmentDate: "2024-01-28",
    status: "active",
  },
  {
    id: "S018",
    firstName: "Barbara",
    lastName: "Walker",
    email: "barbara.walker@example.com",
    phone: "+1 (555) 890-2345",
    enrollmentDate: "2024-03-08",
    status: "inactive",
  },
  {
    id: "S019",
    firstName: "Matthew",
    lastName: "Hall",
    email: "matthew.hall@example.com",
    phone: "+1 (555) 901-3456",
    enrollmentDate: "2024-02-12",
    status: "active",
  },
  {
    id: "S020",
    firstName: "Susan",
    lastName: "Allen",
    email: "susan.allen@example.com",
    phone: "+1 (555) 012-4567",
    enrollmentDate: "2024-01-05",
    status: "active",
  },
  {
    id: "S021",
    firstName: "Donald",
    lastName: "Young",
    email: "donald.young@example.com",
    phone: "+1 (555) 123-6789",
    enrollmentDate: "2024-03-22",
    status: "active",
  },
  {
    id: "S022",
    firstName: "Jessica",
    lastName: "King",
    email: "jessica.king@example.com",
    phone: "+1 (555) 234-7890",
    enrollmentDate: "2024-02-18",
    status: "active",
  },
  {
    id: "S023",
    firstName: "Mark",
    lastName: "Wright",
    email: "mark.wright@example.com",
    phone: "+1 (555) 345-8901",
    enrollmentDate: "2024-03-12",
    status: "inactive",
  },
  {
    id: "S024",
    firstName: "Karen",
    lastName: "Scott",
    email: "karen.scott@example.com",
    phone: "+1 (555) 456-9012",
    enrollmentDate: "2024-01-18",
    status: "active",
  },
  {
    id: "S025",
    firstName: "Paul",
    lastName: "Green",
    email: "paul.green@example.com",
    phone: "+1 (555) 567-0123",
    enrollmentDate: "2024-02-22",
    status: "active",
  },
  {
    id: "S026",
    firstName: "Nancy",
    lastName: "Adams",
    email: "nancy.adams@example.com",
    phone: "+1 (555) 678-1234",
    enrollmentDate: "2024-03-18",
    status: "active",
  },
  {
    id: "S027",
    firstName: "Steven",
    lastName: "Nelson",
    email: "steven.nelson@example.com",
    phone: "+1 (555) 789-2345",
    enrollmentDate: "2024-02-08",
    status: "active",
  },
  {
    id: "S028",
    firstName: "Margaret",
    lastName: "Carter",
    email: "margaret.c@example.com",
    phone: "+1 (555) 890-3456",
    enrollmentDate: "2024-01-22",
    status: "inactive",
  },
  {
    id: "S029",
    firstName: "Andrew",
    lastName: "Mitchell",
    email: "andrew.mitchell@example.com",
    phone: "+1 (555) 901-4567",
    enrollmentDate: "2024-03-25",
    status: "active",
  },
  {
    id: "S030",
    firstName: "Ashley",
    lastName: "Perez",
    email: "ashley.perez@example.com",
    phone: "+1 (555) 012-5678",
    enrollmentDate: "2024-02-03",
    status: "active",
  },
  {
    id: "S031",
    firstName: "Kenneth",
    lastName: "Roberts",
    email: "kenneth.r@example.com",
    phone: "+1 (555) 123-7890",
    enrollmentDate: "2024-03-14",
    status: "active",
  },
  {
    id: "S032",
    firstName: "Kimberly",
    lastName: "Phillips",
    email: "kimberly.p@example.com",
    phone: "+1 (555) 234-8901",
    enrollmentDate: "2024-01-08",
    status: "active",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const studentApi = {
  getAllStudents: async (): Promise<Student[]> => {
    await delay(500);
    return [...mockStudents];
  },

  getStudentById: async (id: string): Promise<Student | null> => {
    await delay(300);
    return mockStudents.find((student) => student.id === id) || null;
  },

  searchStudents: async (query: string): Promise<Student[]> => {
    await delay(400);
    const lowerQuery = query.toLowerCase();
    return mockStudents.filter(
      (student) =>
        student.firstName.toLowerCase().includes(lowerQuery) ||
        student.lastName.toLowerCase().includes(lowerQuery) ||
        student.email.toLowerCase().includes(lowerQuery) ||
        student.id.toLowerCase().includes(lowerQuery)
    );
  },

  addStudent: async (student: Omit<Student, "id">): Promise<Student> => {
    await delay(600);
    const newStudent: Student = {
      ...student,
      id: `S${String(mockStudents.length + 1).padStart(3, "0")}`,
    };
    mockStudents.push(newStudent);
    return newStudent;
  },

  updateStudent: async (
    id: string,
    updates: Partial<Student>
  ): Promise<Student | null> => {
    await delay(600);
    const index = mockStudents.findIndex((student) => student.id === id);
    if (index === -1) return null;

    mockStudents[index] = { ...mockStudents[index], ...updates };
    return mockStudents[index];
  },

  deleteStudent: async (id: string): Promise<boolean> => {
    await delay(500);
    const index = mockStudents.findIndex((student) => student.id === id);
    if (index === -1) return false;

    mockStudents.splice(index, 1);
    return true;
  },
};
