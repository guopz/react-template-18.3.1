import axiosInstance from "./axiosConfig";

// 基础请求方法
export const get = ({ url, params, headers, config }: { url: string, params?: any, headers?: any, config?: any }) => {
  return axiosInstance.get(url, { params, headers, ...config });
};

export const post = ({ url, data, headers, config }: { url: string, data?: any, headers?: any, config?: any }) => {
  return axiosInstance.post(url, data, { headers, ...config });
};

export const put = ({ url, data, headers, config }: { url: string, data?: any, headers?: any, config?: any }) => {
  return axiosInstance.put(url, data, { headers, ...config });
};

export const del = ({ url, headers, config }: { url: string, headers?: any, config?: any }) => {
  return axiosInstance.delete(url, { headers, ...config });
};