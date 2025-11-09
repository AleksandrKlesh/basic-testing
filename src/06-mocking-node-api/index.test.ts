// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

jest.mock('fs');
jest.mock('fs/promises');
jest.mock('path');

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const cb = jest.fn();
    doStuffByTimeout(cb, 1000);

    jest.advanceTimersByTime(1000);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  test('should call callback only after timeout', () => {
    const cb = jest.fn();
    doStuffByTimeout(cb, 1000);

    expect(cb).not.toHaveBeenCalled();

    jest.advanceTimersByTime(999);
    expect(cb).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(cb).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const cb = jest.fn();
    doStuffByInterval(cb, 500);

    jest.advanceTimersByTime(500);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const cb = jest.fn();
    doStuffByInterval(cb, 500);

    jest.advanceTimersByTime(500);
    expect(cb).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(500);
    expect(cb).toHaveBeenCalledTimes(2);

    jest.advanceTimersByTime(1000);
    expect(cb).toHaveBeenCalledTimes(4);
  });
});

describe('readFileAsynchronously', () => {
  const fakePath = '/fake/path/file.txt';

  beforeEach(() => {
    (existsSync as jest.Mock).mockReset();
    (readFile as jest.Mock).mockReset();
    (join as jest.Mock).mockReset();
  });

  test('should call join with pathToFile', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);
    (join as jest.Mock).mockReturnValue(fakePath);

    await readFileAsynchronously('file.txt');

    expect(join).toHaveBeenCalledWith(expect.any(String), 'file.txt');
  });

  test('should return null if file does not exist', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);
    (join as jest.Mock).mockReturnValue(fakePath);

    const result = await readFileAsynchronously('file.txt');
    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    (existsSync as jest.Mock).mockReturnValue(true);
    (join as jest.Mock).mockReturnValue(fakePath);
    (readFile as jest.Mock).mockResolvedValue(Buffer.from('hello world'));

    const result = await readFileAsynchronously('file.txt');
    expect(result).toBe('hello world');
  });
});
