const API_URL = "https://backendawos.onrender.com/api";

export const api = {
    get: async (endpoint) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}${endpoint}`, {
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            // Leemos el error del backend (ej: "Token expirado")
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.msg || `Error HTTP: ${response.status}`);
        }
        return await response.json();
    },

    post: async (endpoint, body) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            // AQUÍ ESTÁ LA CLAVE: Esto te dirá por qué el servidor manda 400
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.msg || `Error HTTP: ${response.status}`);
        }
        return await response.json();
    }
};