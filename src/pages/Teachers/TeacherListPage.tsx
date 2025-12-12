import React, { useEffect, useState, useRef } from "react";
import { Teacher } from "../../types";
import { teacherApi } from "../../api/teacherApi";
import { Input } from "../../components/common";

const ITEMS_PER_PAGE = 10;

const TeacherListPage: React.FC = () => {
  const [allTeachers, setAllTeachers] = useState<Teacher[]>([]);
  const [displayedTeachers, setDisplayedTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [departments, setDepartments] = useState<string[]>([]);
  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchAllTeachers();
  }, []);

  useEffect(() => {
    filterAndPaginateTeachers(1);
  }, [allTeachers, searchQuery, departmentFilter]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMoreTeachers();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [hasMore, isLoadingMore]);

  const fetchAllTeachers = async () => {
    try {
      setLoading(true);
      const data = await teacherApi.getAllTeachers();
      setAllTeachers(data);

      const uniqueDepts = Array.from(
        new Set(data.map((teacher) => teacher.department))
      ).sort();
      setDepartments(uniqueDepts);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndPaginateTeachers = (page: number) => {
    let filtered = [...allTeachers];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (teacher) =>
          teacher.firstName.toLowerCase().includes(query) ||
          teacher.lastName.toLowerCase().includes(query) ||
          teacher.email.toLowerCase().includes(query) ||
          teacher.id.toLowerCase().includes(query)
      );
    }

    if (departmentFilter !== "all") {
      filtered = filtered.filter(
        (teacher) => teacher.department === departmentFilter
      );
    }

    const startIndex = 0;
    const endIndex = page * ITEMS_PER_PAGE;
    const paginatedTeachers = filtered.slice(startIndex, endIndex);

    setDisplayedTeachers(paginatedTeachers);
    setCurrentPage(page);
    setHasMore(endIndex < filtered.length);
  };

  const loadMoreTeachers = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      filterAndPaginateTeachers(currentPage + 1);
      setIsLoadingMore(false);
    }, 300);
  };

  const getDepartmentBadge = (department: string) => {
    const colors: { [key: string]: string } = {
      "Computer Science": "bg-blue-100 text-blue-800",
      Mathematics: "bg-purple-100 text-purple-800",
      Physics: "bg-green-100 text-green-800",
      Chemistry: "bg-yellow-100 text-yellow-800",
      Biology: "bg-pink-100 text-pink-800",
      English: "bg-indigo-100 text-indigo-800",
      History: "bg-red-100 text-red-800",
      Economics: "bg-orange-100 text-orange-800",
      Psychology: "bg-cyan-100 text-cyan-800",
      Philosophy: "bg-teal-100 text-teal-800",
      Art: "bg-fuchsia-100 text-fuchsia-800",
      "Political Science": "bg-amber-100 text-amber-800",
    };

    const styles = colors[department] || "bg-gray-100 text-gray-800";

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${styles}`}
      >
        {department}
      </span>
    );
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Teachers</h1>
          <p className="mt-2 text-gray-600">
            Manage and view all registered teachers
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                type="text"
                placeholder="Search by name, email, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {displayedTeachers.length} teacher
              {displayedTeachers.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="hidden md:block bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Teacher
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Specialization
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayedTeachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm">
                          {getInitials(teacher.firstName, teacher.lastName)}
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {teacher.firstName} {teacher.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {teacher.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{teacher.email}</div>
                    <div className="text-sm text-gray-500">{teacher.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getDepartmentBadge(teacher.department)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {teacher.specialization}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-4">
          {displayedTeachers.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
                    {getInitials(teacher.firstName, teacher.lastName)}
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {teacher.firstName} {teacher.lastName}
                    </h3>
                    <p className="text-sm text-gray-500">{teacher.id}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-32">Email:</span>
                  <span className="text-gray-900">{teacher.email}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-32">Phone:</span>
                  <span className="text-gray-900">{teacher.phone}</span>
                </div>
                <div className="flex items-start text-sm">
                  <span className="text-gray-500 w-32">Department:</span>
                  <span className="text-gray-900">
                    {getDepartmentBadge(teacher.department)}
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-32">Specialization:</span>
                  <span className="text-gray-900 flex-wrap">
                    {teacher.specialization}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {displayedTeachers.length === 0 && !isLoadingMore && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg
                className="mx-auto h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No teachers found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        <div ref={observerTarget} className="w-full py-8 flex justify-center">
          {isLoadingMore && (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary-600"></div>
              <span className="text-gray-600 text-sm">
                Loading more teachers...
              </span>
            </div>
          )}
          {!hasMore && displayedTeachers.length > 0 && (
            <span className="text-gray-500 text-sm">All teachers loaded</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherListPage;
