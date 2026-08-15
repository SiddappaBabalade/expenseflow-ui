import api from "../api/axiosConfig.js";

export const getReportSummary    = () =>
    api.get("/reports/summary").then(r => r.data);

export const getReportByCategory = () =>
    api.get("/reports/by-category").then(r => r.data);

export const getReportByDept     = () =>
    api.get("/reports/by-department").then(r => r.data);

export const getReportByMonth    = () =>
    api.get("/reports/by-month").then(r => r.data);

export const getReportByStatus   = () =>
    api.get("/reports/by-status").then(r => r.data);

export const getReportByDateRange = (start, end) =>
    api.get(`/reports/date-range?start=${start}&end=${end}`)
       .then(r => r.data);