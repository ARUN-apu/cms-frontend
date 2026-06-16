import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const getMyEnrollments = async () => {
    const response = await API.get("/enrollments/my-enrollments");
    return response.data;
};

export const enrollCourse = async (courseId: string) => {
    const response = await API.post(`/enrollments/${courseId}/enroll`);
    return response.data;
};

export const updateProgress = async (courseId: string, progress: number) => {
    const response = await API.put(`/enrollments/${courseId}/progress`, { progress });
    return response.data;
};

export const unenrollCourse = async (courseId: string) => {
    const response = await API.delete(`/enrollments/${courseId}/unenroll`);
    return response.data;
};