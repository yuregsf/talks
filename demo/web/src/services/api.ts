const API_BASE_URL = "http://localhost:3000"

export interface Cat {
  id: number
  name: string
  age: number
  image: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: {
    id: number
    email: string
  }
}

export const api = {
  // Auth endpoints
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      throw new Error("Credenciais inválidas")
    }

    return response.json()
  },

  // Cats endpoints
  getCats: async (): Promise<Cat[]> => {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_BASE_URL}/cats`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error("Erro ao carregar os gatos")
    }

    return response.json()
  },

  createCat: async (cat: Omit<Cat, "id">): Promise<Cat> => {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_BASE_URL}/cats`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(cat),
    })

    if (!response.ok) {
      throw new Error("Erro ao adicionar gato")
    }

    return response.json()
  },

  deleteCat: async (id: number): Promise<void> => {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_BASE_URL}/cats/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error("Erro ao remover gato")
    }
  },

  // Newsletter endpoint
  subscribeNewsletter: async (email: string): Promise<{ message: string }> => {
    const response = await fetch(`${API_BASE_URL}/newsletter/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    })

    if (!response.ok) {
      throw new Error("Erro ao se inscrever na newsletter")
    }

    return response.json()
  },
}