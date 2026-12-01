export async function login(request, credentials) {
    const response = await request.post('/api/v1/auth/login', {
      data: credentials,
    });
  
    if (!response.ok()) {
      throw new Error(`Ошибка входа через API: HTTP ${response.status()}`);
    }
  
    return response.json();
  }

  export async function applyAuthToLocalStorage(page, auth, baseURL) {
    const origin = new URL(baseURL).origin;
  
    await page.addInitScript(
      ({ origin, token, user }) => {
        if (window.location.origin !== origin) return;
  
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', JSON.stringify(user));
        localStorage.setItem(
          'auth-storage',
          JSON.stringify({ state: { token, user }, version: 0 }),
        );
      },
      { origin, token: auth.token, user: auth.user },
    );
  }