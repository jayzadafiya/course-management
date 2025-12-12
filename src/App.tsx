import React, { useState } from "react";
import { StudentListPage } from "./pages/Students";
import { TeacherListPage } from "./pages/Teachers";
import { Header } from "./components/common";
import "./App.css";

type PageType = "students" | "teachers" | "courses";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>("students");

  const renderPage = () => {
    switch (currentPage) {
      case "students":
        return <StudentListPage />;
      case "teachers":
        return <TeacherListPage />;
      case "courses":
        return (
          <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-7xl mx-auto text-center py-20">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Courses</h1>
              <p className="text-gray-600">Coming soon...</p>
            </div>
          </div>
        );
      default:
        return <StudentListPage />;
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
};

export default App;
