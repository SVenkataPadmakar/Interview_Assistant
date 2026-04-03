// API client for PlaceAI backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

let authToken: string | null = localStorage.getItem('authToken');

export const setAuthToken = (token: string) => {
  authToken = token;
  localStorage.setItem('authToken', token);
};

export const getAuthToken = () => authToken;

export const clearAuthToken = () => {
  authToken = null;
  localStorage.removeItem('authToken');
};

const headers = (includeAuth = true) => ({
  'Content-Type': 'application/json',
  ...(includeAuth && authToken && { Authorization: `Bearer ${authToken}` }),
});

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API Error');
  }
  return response.json();
};

// Auth APIs
export const authAPI = {
  register: (email: string, password: string, firstName: string, lastName: string) =>
    fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: headers(false),
      body: JSON.stringify({ email, password, firstName, lastName }),
    }).then(handleResponse),

  login: (email: string, password: string) =>
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: headers(false),
      body: JSON.stringify({ email, password }),
    }).then(handleResponse),

  getMe: () =>
    fetch(`${API_BASE_URL}/auth/me`, { headers: headers(true) }).then(handleResponse),
};

// Resume APIs
export const resumeAPI = {
  create: (resumeData: any) =>
    fetch(`${API_BASE_URL}/resume`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(resumeData),
    }).then(handleResponse),

  getAll: () =>
    fetch(`${API_BASE_URL}/resume`, { headers: headers() }).then(handleResponse),

  getById: (resumeId: string) =>
    fetch(`${API_BASE_URL}/resume/${resumeId}`, { headers: headers() }).then(handleResponse),

  update: (resumeId: string, data: any) =>
    fetch(`${API_BASE_URL}/resume/${resumeId}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(data),
    }).then(handleResponse),

  delete: (resumeId: string) =>
    fetch(`${API_BASE_URL}/resume/${resumeId}`, {
      method: 'DELETE',
      headers: headers(),
    }).then(handleResponse),
};

// Interview APIs
export const interviewAPI = {
  create: (interviewData: any) =>
    fetch(`${API_BASE_URL}/interview`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(interviewData),
    }).then(handleResponse),

  getAll: () =>
    fetch(`${API_BASE_URL}/interview`, { headers: headers() }).then(handleResponse),

  getById: (interviewId: string) =>
    fetch(`${API_BASE_URL}/interview/${interviewId}`, { headers: headers() }).then(handleResponse),
};

// Feedback APIs
export const feedbackAPI = {
  create: (feedbackData: any) =>
    fetch(`${API_BASE_URL}/feedback`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(feedbackData),
    }).then(handleResponse),

  getAll: () =>
    fetch(`${API_BASE_URL}/feedback`, { headers: headers() }).then(handleResponse),
};

// Progress APIs
export const progressAPI = {
  get: () =>
    fetch(`${API_BASE_URL}/progress`, { headers: headers() }).then(handleResponse),

  update: (progressData: any) =>
    fetch(`${API_BASE_URL}/progress`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(progressData),
    }).then(handleResponse),
};

// Analysis APIs
export const analysisAPI = {
  create: (analysisData: any) =>
    fetch(`${API_BASE_URL}/analysis`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(analysisData),
    }).then(handleResponse),

  get: () =>
    fetch(`${API_BASE_URL}/analysis`, { headers: headers() }).then(handleResponse),
};

// Canva APIs
export const canvaAPI = {
  getTemplates: () =>
    fetch(`${API_BASE_URL}/canva/templates`, { headers: headers() }).then(handleResponse),

  getTemplateDetails: (templateId: string) =>
    fetch(`${API_BASE_URL}/canva/templates/${templateId}`, { headers: headers() }).then(handleResponse),

  searchTemplates: (query: string) =>
    fetch(`${API_BASE_URL}/canva/search?q=${encodeURIComponent(query)}`, { headers: headers() }).then(handleResponse),

  createDesign: (templateId: string) =>
    fetch(`${API_BASE_URL}/canva/designs/create`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ templateId }),
    }).then(handleResponse),

  getDesignDetails: (designId: string) =>
    fetch(`${API_BASE_URL}/canva/designs/${designId}`, { headers: headers() }).then(handleResponse),

  exportDesign: (designId: string, format: string = 'pdf') =>
    fetch(`${API_BASE_URL}/canva/designs/${designId}/export`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ format }),
    }).then(handleResponse),
};
