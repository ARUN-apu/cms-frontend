import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyEnrollments } from "../services/enrollmentService";

interface Course {
    _id: string;
    title: string;
    description: string;
    category: string;
    thumbnail: string;
    instructor: {
        name: string;
        email: string;
    };
}

interface Enrollment {
    _id: string;
    course: Course;
    progress: number;
    completed: boolean;
    enrolledAt: string;
}

function StudentDashboard() {
    const { user, logout } = useAuth();
    const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEnrollments = async () => {
            try {
                const data = await getMyEnrollments();
                setEnrollments(data.enrollments);
            } catch (err: any) {
                setError("Failed to load enrollments");
            } finally {
                setLoading(false);
            }
        };
        fetchEnrollments();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">CMS</h1>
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

            {/* Main Content */}
            <div className="max-w-5xl mx-auto p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    My Enrolled Courses
                </h2>

                {loading && (
                    <p className="text-gray-500">Loading enrollments...</p>
                )}

                {error && (
                    <p className="text-red-500">{error}</p>
                )}

                {!loading && enrollments.length === 0 && (
                    <div className="bg-white rounded-lg p-8 text-center shadow">
                        <p className="text-gray-500 text-lg">
                            You haven't enrolled in any courses yet.
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {enrollments.map((enrollment) => (
                        <div key={enrollment._id} className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                {enrollment.course.title}
                            </h3>
                            <p className="text-sm text-gray-500 mb-1">
                                {enrollment.course.category}
                            </p>
                            <p className="text-sm text-gray-500 mb-3">
                                Instructor: {enrollment.course.instructor?.name}
                            </p>

                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                                <div
                                    className="bg-blue-500 h-2 rounded-full transition-all"
                                    style={{ width: `${enrollment.progress}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500">
                                {enrollment.progress}% complete
                            </p>

                            {enrollment.completed && (
                                <span className="inline-block mt-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                                    ✓ Completed
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default StudentDashboard;