import axios from "axios";

// Base URL for your Flask backend
const API_BASE_URL = "https://scam-sleuth-server.onrender.com"; // Replace with your Flask server's IP or localhost

// PTR API request
export const ptrLookup = async (input, isIp) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/ptr`, {
      input: input,
      isIp: isIp,
    });
    return response.data;
  } catch (error) {
    console.error("Error during PTR lookup:", error);
    throw error;
  }
};

// Smishing API request
export const smishingAnalyse = async (message) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/smishing_analyse`, {
      message: message,
    });
    return response.data;
  } catch (error) {
    console.error("Error analyzing smishing message:", error);
    throw error;
  }
};

// Phishing Email Analysis API request
export const phishingAnalyze = async (emailContent) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/phishing_analyze`, {
      emailContent: emailContent,
    });
    return response.data;
  } catch (error) {
    console.error("Error connecting to backend:", error);
    throw error.response?.data || { message: "An error occurred" };
  }
};

// SOA API request
export const querySoa = async (domain) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/query-soa`, {
      domain: domain,
    });
    return response.data;
  } catch (error) {
    console.error("Error querying SOA records:", error);
    throw error;
  }
};

// CAA API request
export const queryCaa = async (domain) => {
  console.log("Domain sent to backend:", domain); // Debug log
  try {
    const response = await axios.post(`${API_BASE_URL}/api/query-caa`, {
      domain: domain.trim(),
    });
    console.log("Backend Response:", response.data); // Debug log
    return response.data;
  } catch (error) {
    console.error("Error querying CAA records:", error);
    throw error;
  }
};

// URL Encode API request
export const encodeUrl = async (url, safeChars) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/encode`, {
      url: url,
      safe_chars: safeChars,
    });
    return response.data;
  } catch (error) {
    console.error("Error encoding URL:", error);
    throw error;
  }
};

// URL Decode API request
export const decodeUrl = async (url) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/decode`, {
      url: url,
    });
    return response.data;
  } catch (error) {
    console.error("Error decoding URL:", error);
    throw error;
  }
};

// Email ID body check up request

export default {
  ptrLookup,
  smishingAnalyse,
  phishingAnalyze,
  querySoa,
  queryCaa,
  encodeUrl,
  decodeUrl,
};
