import React from "react";

interface HeaderProps {
  currentPage: "students" | "teachers" | "courses";
  onNavigate: (page: "students" | "teachers" | "courses") => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: "students", label: "Students", icon: "👨‍🎓" },
    { id: "teachers", label: "Teachers", icon: "👨‍🏫" },
    { id: "courses", label: "Courses", icon: "📚" },
  ] as const;

  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="text-3xl">🎓</div>
            <div>
              <h1 className="text-2xl font-bold text-white">CourseHub</h1>
              <p className="text-xs text-primary-100">Management System</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                  currentPage === item.id
                    ? "bg-white text-primary-700 shadow-md"
                    : "text-white hover:bg-primary-700"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Navigation Toggle */}
          <div className="md:hidden flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1 rounded text-xl transition-all duration-200 ${
                  currentPage === item.id
                    ? "bg-white text-primary-700 scale-110"
                    : "text-white opacity-75"
                }`}
                title={item.label}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Info Bar */}
      <div className="md:hidden bg-primary-700 px-4 py-2 flex items-center justify-center">
        <p className="text-sm text-white font-medium">
          {navItems.find((item) => item.id === currentPage)?.label ||
            "Dashboard"}
        </p>
      </div>
    </header>
  );
};

export default Header;
