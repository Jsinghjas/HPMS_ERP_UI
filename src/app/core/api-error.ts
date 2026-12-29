export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'error' in error) {
    const body = error.error;
    if (typeof body === 'string' && body.trim()) {
      return body;
    }

    if (typeof body === 'object' && body !== null) {
      if ('message' in body && typeof body.message === 'string' && body.message.trim()) {
        return body.message;
      }
      if ('title' in body && typeof body.title === 'string' && body.title.trim()) {
        return body.title;
      }
    }
  }

  return fallback;
}
