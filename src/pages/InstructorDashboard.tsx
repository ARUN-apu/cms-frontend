import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyCourses, deleteCourse, createCourse } from "../services/courseService";

interface Course {
    _id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    isPublished: boolean;
    enrolledStudents: string[];
}

function InstructorDashboard() {
    const { user, logout } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [formError, setFormError] = useState("");
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const data = await getMyCourses();
            setCourses(data.courses);
        } catch (err: any) {
            setError("Failed to load courses");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError("");

        if (title.trim().length < 3) return setFormError("Title must be at least 3 characters");
        if (description.trim().length < 10) return setFormError("Description must be at least 10 characters");
        if (category.trim().length < 2) return setFormError("Category is required");

        setFormLoading(true);
        try {
            await createCourse({ title, description, category, price: Number(price) });
            setTitle("");
            setDescription("");
            setCategory("");
            setPrice("");
            setShowForm(false);
            fetchCourses();
        } catch (err: any) {
            setFormError(err.response?.data?.message || "Failed to create course");
        } finally {
            setFormLoading(false);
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

            <div className="max-w-5xl mx-auto p-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        {showForm ? "Cancel" : "+ New Course"}
                    </button>
                </div>

                {/* Create Course Form */}
                {showForm && (
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h3 className="text-lg font-semibold mb-4">Create New Course</h3>
                        {formError && (
                            <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
                                {formError}
                            </div>
                        )}
                        <form onSubmit={handleCreateCourse}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Course title"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Course description"
                                    rows={3}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <input
                                    type="text"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. Web Development"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0 for free"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={formLoading}
                                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                            >
                                {formLoading ? "Creating..." : "Create Course"}
                            </button>
                        </form>
                    </div>
                )}

                {loading && <p className="text-gray-500">Loading courses...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && courses.length === 0 && (
                    <div className="bg-white rounded-lg p-8 text-center shadow">
                        <p className="text-gray-500 text-lg">You haven't created any courses yet.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courses.map((course) => (
                        <div key={course._id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
                                <span className={`text-xs px-2 py-1 rounded ${course.isPublished ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                    {course.isPublished ? "Published" : "Draft"}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-1">{course.category}</p>
                            <p className="text-sm text-gray-500 mb-3">₹{course.price}</p>
                            <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-500">
                                    {course.enrolledStudents?.length ?? 0} students
                                </span>
                                <button
                                    onClick={() => handleDelete(course._id)}
                                    className="text-red-500 hover:text-red-700 text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default InstructorDashboard;