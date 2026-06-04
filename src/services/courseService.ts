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

export const getAllCourses = async () => {
    const response = await API.get("/courses");
    return response.data;
};

export const getMyCourses = async () => {
    const response = await API.get("/courses/my-courses");
    return response.data;
};

export const createCourse = async (data: {
    title: string;
    description: string;
    category: string;
    price: number;
}) => {
    const response = await API.post("/courses", data);
    return response.data;
};

export const updateCourse = async (courseId: string, data: object) => {
    const response = await API.put(`/courses/${courseId}`, data);
    return response.data;
};

export const deleteCourse = async (courseId: string) => {
    const response = await API.delete(`/courses/${courseId}`);
    return response.data;
};