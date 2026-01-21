import secureLocalStorage from 'react-secure-storage';

class AuthLocalService {
  setAccessToken(accessToken: string) {
    secureLocalStorage.setItem('accessToken', accessToken);
  }

  getAccessToken(): string | null {
    return secureLocalStorage.getItem('accessToken') as string | null;
  }

  removeAccessToken() {
    secureLocalStorage.removeItem('accessToken');
  }
}

export default AuthLocalService;
