// Uncomment the code below and write your tests

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

import { getBankAccount, InsufficientFundsError, SynchronizationFailedError, TransferFailedError } from '.';
import { random } from 'lodash';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(50);
    expect(() => account.withdraw(100)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const accountA = getBankAccount(50);
    const accountB = getBankAccount(0);
    expect(() => accountA.transfer(100, accountB)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(10, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);
    account.deposit(50);
    expect(account.getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(100);
    account.withdraw(40);
    expect(account.getBalance()).toBe(60);
  });

  test('should transfer money', () => {
    const accountA = getBankAccount(100);
    const accountB = getBankAccount(0);

    accountA.transfer(30, accountB);

    expect(accountA.getBalance()).toBe(70);
    expect(accountB.getBalance()).toBe(30);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    (random as jest.Mock).mockReturnValueOnce(50).mockReturnValueOnce(1);

    const account = getBankAccount(100);

    const result = await account.fetchBalance();
    expect(result).toBe(50);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    (random as jest.Mock).mockReturnValueOnce(80).mockReturnValueOnce(1);

    const account = getBankAccount(0);

    await account.synchronizeBalance();

    expect(account.getBalance()).toBe(80);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    (random as jest.Mock).mockReturnValueOnce(10);
    (random as jest.Mock).mockReturnValueOnce(0);

    const account = getBankAccount(100);

    await expect(account.synchronizeBalance()).rejects.toThrow(SynchronizationFailedError);
  });
});
