const BASE_URL = 'https://dummyjson.com'

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

export async function fetchProducts({ limit = 100 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`)
  const data = await handleResponse(res)
  return data.products
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  return handleResponse(res)
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`)
  const data = await handleResponse(res)
  // Data is already an array of strings like ["beauty", "fragrances", ...]
  return data
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`)
  const data = await handleResponse(res)
  return data.products
}