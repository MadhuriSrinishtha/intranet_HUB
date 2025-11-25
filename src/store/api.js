import { useAuthStore } from "./authStore";

export const API_BASE_URL = "http://localhost:9292/api/"; 

const getAuthToken = () => {
  const token = localStorage.getItem("authToken");
  return token ? `Bearer ${token}` : null;
};

const handleResponse = async (response, success, error) => {
  if (response.ok) {
    const data = await response.json();
    if (success) success(data);
    return data;
  } else if (response.status === 401) {
    useAuthStore.getState().logout();
    const err = "Unauthorized";
    if (error) error(err);
    throw new Error(err);
  } else {
    const err = await response.json();
    if (error) error(err);
    throw err;
  }
};

const buildQueryString = (params) => {
  if (!params) return "";
  const query = Object.entries(params)
    .filter(([_, v]) => v != null)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
  return query ? `?${query}` : "";
};

const hasFiles = (obj) => {
  if (obj instanceof FormData) return true;
  if (obj instanceof File || obj instanceof Blob) return true;
  if (typeof obj === "object" && obj !== null) {
    return Object.values(obj).some((v) =>
      v instanceof File || v instanceof Blob ? true : typeof v === "object" && hasFiles(v)
    );
  }
  return false;
};

const objectToFormData = (obj, formData = new FormData(), parentKey = "") => {
  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    const formKey = parentKey ? `${parentKey}[${key}]` : key;

    if (value instanceof File || value instanceof Blob) {
      formData.append(formKey, value);
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => objectToFormData({ [i]: item }, formData, formKey));
    } else if (typeof value === "object" && value !== null) {
      objectToFormData(value, formData, formKey);
    } else if (value !== undefined && value !== null) {
      formData.append(formKey, value);
    }
  });
  return formData;
};

const apiFetch = async (
  url,
  { method = "GET", body = null, auth = true, success = null, error = null, forceFormData = false } = {}
) => {
  const headers = {};
  if (auth) {
    const token = getAuthToken();
    if (!token) throw new Error("Unauthorized");
    headers["Authorization"] = token;
  }

  let processedBody = body;
  if (body) {
    if (body instanceof FormData) {
      processedBody = body;
    } else if (forceFormData || hasFiles(body)) {
      processedBody = objectToFormData(body);
    } else {
      headers["Content-Type"] = "application/json";
      processedBody = JSON.stringify(body);
    }
  }

  const response = await fetch(`${API_BASE_URL}${url}`, { method, headers, body: processedBody });
  return handleResponse(response, success, error);
};

export const api = {
  get: (url, { params = null, ...opts } = {}) => apiFetch(`${url}${buildQueryString(params)}`, { ...opts, method: "GET" }),
  post: (url, body, opts = {}) => apiFetch(url, { ...opts, method: "POST", body }),
  put: (url, body, opts = {}) => apiFetch(url, { ...opts, method: "PUT", body }),
  patch: (url, body, opts = {}) => apiFetch(url, { ...opts, method: "PATCH", body }),
  delete: (url, opts = {}) => apiFetch(url, { ...opts, method: "DELETE" }),
  postFormData: (url, body, opts = {}) => apiFetch(url, { ...opts, method: "POST", body, forceFormData: true }),
  putFormData: (url, body, opts = {}) => apiFetch(url, { ...opts, method: "PUT", body, forceFormData: true }),
};
