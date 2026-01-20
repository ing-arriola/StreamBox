import { login, verifySession } from '../../services/api/authService';
import apiClient, { ApiError } from '../../services/api/apiClient';
import { AUTH_CONFIG } from '../../utils/constants';

// Mock the API client
jest.mock('../../services/api/apiClient', () => {
  const mockApiClient = {
    post: jest.fn(),
    get: jest.fn(),
  };
  
  return {
    __esModule: true,
    default: mockApiClient,
    ApiError: class ApiError extends Error {
      constructor(message, status, data) {
        super(message);
        this.status = status;
        this.data = data;
      }
      isUnauthorized() {
        return this.status === 401;
      }
    },
  };
});

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('successfully logs in with default subject', async () => {
      const normalizedSubject = AUTH_CONFIG.DEFAULT_SUBJECT.replace(/\s+/g, '');
      const mockResponse = {
        sub: normalizedSubject,
        token: 'mock-jwt-token',
        type: 'Bearer',
      };

      apiClient.post.mockResolvedValueOnce(mockResponse);

      const result = await login();

      expect(apiClient.post).toHaveBeenCalledWith('/v1/mobile/auth', {
        sub: normalizedSubject,
      });
      expect(result).toEqual(mockResponse);
    });

    it('successfully logs in with custom subject', async () => {
      const customSubject = 'CustomTestUser';
      const mockResponse = {
        sub: customSubject,
        token: 'mock-jwt-token',
        type: 'Bearer',
      };

      apiClient.post.mockResolvedValueOnce(mockResponse);

      const result = await login(customSubject);

      expect(apiClient.post).toHaveBeenCalledWith('/v1/mobile/auth', {
        sub: customSubject,
      });
      expect(result).toEqual(mockResponse);
    });

    it('throws error when token is missing in response', async () => {
      const mockResponse = {
        sub: AUTH_CONFIG.DEFAULT_SUBJECT,
        type: 'Bearer',
        // Missing token
      };

      apiClient.post.mockResolvedValueOnce(mockResponse);

      await expect(login()).rejects.toThrow(
        'Invalid response from authentication server'
      );
    });

    it('throws error when type is missing in response', async () => {
      const mockResponse = {
        sub: AUTH_CONFIG.DEFAULT_SUBJECT,
        token: 'mock-jwt-token',
        // Missing type
      };

      apiClient.post.mockResolvedValueOnce(mockResponse);

      await expect(login()).rejects.toThrow(
        'Invalid response from authentication server'
      );
    });

    it('propagates API errors', async () => {
      const mockError = new Error('Network error');
      apiClient.post.mockRejectedValueOnce(mockError);

      await expect(login()).rejects.toThrow('Network error');
    });

    it('handles server error responses', async () => {
      const apiError = new ApiError('Server Error', 500, null);
      apiClient.post.mockRejectedValueOnce(apiError);

      await expect(login()).rejects.toThrow('Server Error');
    });
  });

  describe('verifySession', () => {
    const mockToken = 'mock-jwt-token';
    const mockTokenType = 'Bearer';

    it('returns true for valid session', async () => {
      apiClient.get.mockResolvedValueOnce([{ title: 'Test Carousel' }]);

      const result = await verifySession(mockToken, mockTokenType);

      expect(result).toBe(true);
      expect(apiClient.get).toHaveBeenCalledWith('/v1/mobile/data', {
        headers: {
          authorization: `${mockTokenType} ${mockToken}`,
        },
      });
    });

    it('returns false for unauthorized response', async () => {
      const unauthorizedError = new ApiError('Unauthorized', 401, null);
      apiClient.get.mockRejectedValueOnce(unauthorizedError);

      const result = await verifySession(mockToken, mockTokenType);

      expect(result).toBe(false);
    });

    it('throws error for other API errors', async () => {
      const serverError = new ApiError('Server Error', 500, null);
      apiClient.get.mockRejectedValueOnce(serverError);

      await expect(verifySession(mockToken, mockTokenType)).rejects.toThrow(
        'Server Error'
      );
    });

    it('passes correct authorization header format', async () => {
      apiClient.get.mockResolvedValueOnce([]);

      await verifySession(mockToken, mockTokenType);

      expect(apiClient.get).toHaveBeenCalledWith(
        '/v1/mobile/data',
        expect.objectContaining({
          headers: {
            authorization: 'Bearer mock-jwt-token',
          },
        })
      );
    });
  });
});
