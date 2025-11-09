// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.useFakeTimers();

describe('throttledGetDataFromApi', () => {
  let mockGet: jest.Mock;

  beforeEach(() => {
    mockGet = jest.fn().mockResolvedValue({ data: { ok: true } });

    (axios.create as jest.Mock) = jest.fn(() => ({
      get: mockGet,
    }));
  });

  test('should create instance with provided base url', async () => {
    throttledGetDataFromApi('/posts');
    jest.runAllTimers();

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    throttledGetDataFromApi('/users');

    jest.runAllTimers();

    expect(mockGet).toHaveBeenCalledWith('/users');
  });

  test('should return response data', async () => {
    const promise = throttledGetDataFromApi('/todos');

    jest.runAllTimers();

    const data = await promise;
    expect(data).toEqual({ ok: true });
  });
});
