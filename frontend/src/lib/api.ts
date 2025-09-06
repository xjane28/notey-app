export const API_BASE = import.meta.env.VITE_BACKEND_URL;

export const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const url = `${API_BASE}${endpoint}`;
  const config: RequestInit = {
    headers: {
      ...options.headers,
    },
    credentials: 'include', // Include cookies in all requests
    ...options,
  };

  // Set Content-Type header for requests with body
  if (options.body && typeof options.body === 'string') {
    config.headers = {
      'Content-Type': 'application/json',
      ...config.headers,
    };
  }

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ error: 'Došlo je do greške' }));
    throw new Error(error.error || 'Zahtjev nije uspio');
  }

  return response.json();
};
