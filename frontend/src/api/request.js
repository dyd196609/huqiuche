import axios from 'axios'

const request = axios.create({
  baseURL: 'http://127.0.0.1:5173',
  timeout: 10000,
})

// =========================
// 请求拦截
// =========================
request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// =========================
// 响应统一适配层（核心！！！）
// =========================
request.interceptors.response.use(
  (response) => {
    const res = response.data

    // 🔥统一结构处理
    return normalizeResponse(res)
  },
  (error) => {
    console.error('API ERROR:', error)

    return {
      code: -1,
      message: error.message,
      data: null,
    }
  }
)

// =========================
// 🚀统一数据协议核心函数
// =========================
function normalizeResponse(res) {
  // 情况1：标准结构
  if (res && typeof res === 'object' && 'code' in res) {
    return res
  }

  // 情况2：DRF分页结构
  if (res?.results) {
    return {
      code: 0,
      message: 'ok',
      data: res.results,
      raw: res,
    }
  }

  // 情况3：直接数组
  if (Array.isArray(res)) {
    return {
      code: 0,
      message: 'ok',
      data: res,
    }
  }

  // 情况4：普通对象
  return {
    code: 0,
    message: 'ok',
    data: res,
  }
}

export default request
