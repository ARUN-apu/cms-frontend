import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllCourses, deleteCourse } from "../services/courseService";

interface Course {
    _id: string;
    title: string;
    category: string;
    price: number;
    isPublished: boolean;
    isDeleted: boolean;
    enrolledStudents: string[];
    instructor: {
        name: string;
        email: string;
    };
}

function AdminDashboard() {
    const { user, logout } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const data = await getAllCourses();
            setCourses(data.courses);
        } catch (err: any) {
            setError("Failed to load courses");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (courseId: string) => {
        if (!confirm("Are you sure you want to delete this course?")) return;
        try {
            await deleteCourse(courseId);
            fetchCourses();
        } catch (err: any) {
            alert("Failed to delete course");
        }
    };

    const totalStudents = courses.reduce((acc, course) =>
        acc + (course.enrolledStudents?.length ?? 0), 0
    );

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">CMS Admin</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-600">Hello, {user?.name}</span>
                    <button
                        onClick={logout}
                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Admin Dashboard
                </h2>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6 text-center">
                        <p className="text-3xl font-bold text-blue-600">
                            {courses.length}
                        </p>
                        <p className="text-gray-500 mt-1">Total Courses</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6 text-center">
                        <p className="text-3xl font-bold text-green-600">
                            {courses.filter(c => c.isPublished).length}
                        </p>
                        <p className="text-gray-500 mt-1">Published Courses</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6 text-center">
                        <p className="text-3xl font-bold text-purple-600">
                            {totalStudents}
                        </p>
                        <p className="text-gray-500 mt-1">Total Enrollments</p>
                    </div>
                </div>

                {/* Courses Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="px-6 py-4 border-b">
                        <h3 className="text-lg font-semibold text-gray-800">
                            All Courses
                        </h3>
                    </div>

                    {loading && (
                        <p className="text-gray-500 p-6">Loading courses...</p>
                    )}

                    {error && (
                        <p className="text-red-500 p-6">{error}</p>
                    )}

                    {!loading && courses.length === 0 && (
                        <p className="text-gray-500 p-6 text-center">
                            No courses found.
                        </p>
                    )}

                    {!loading && courses.length > 0 && (
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instructor</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Students</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {courses.map((course) => (
                                    <tr key={course._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-800">
                                            {course.title}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {course.instructor?.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {course.category}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            ₹{course.price}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs px-2 py-1 rounded ${course.isPublished ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                                {course.isPublished ? "Published" : "Draft"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {course.enrolledStudents?.length ?? 0}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleDelete(course._id)}
                                                className="text-red-500 hover:text-red-700 text-sm"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;