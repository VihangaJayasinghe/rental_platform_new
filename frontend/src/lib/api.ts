const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

interface FetchOptions extends Omit<RequestInit, 'body'> {
  body?: Record<string, unknown> | FormData;
}

/**
 * Wrapper around native fetch for communicating with the Express backend.
 * - Automatically includes credentials (JWT cookie) on every request.
 * - Handles JSON stringification for object bodies.
 * - Throws on non-ok responses with the server's error message.
 */
export async function api<T = unknown>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<{ success: boolean; data: T; error: string | null }> {
  const { body, headers, ...rest } = options;

  const isFormData = body instanceof FormData;

  const config: RequestInit = {
    credentials: 'include',
    headers: {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    ...rest,
  };

  if (body) {
    config.body = isFormData ? body : JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  
  // Check if response is JSON
  const contentType = response.headers.get("content-type");
  let result;
  
  if (contentType && contentType.includes("application/json")) {
    result = await response.json();
  } else {
    // If not JSON, get text for debugging or generic error
    const text = await response.text();
    throw new Error(`Server returned non-JSON response (${response.status}): ${text.substring(0, 100)}...`);
  }

  if (!response.ok) {
    throw new Error(result.error || `Request failed with status ${response.status}`);
  }

  return result;
}

