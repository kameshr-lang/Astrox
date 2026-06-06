import { createAsyncThunk } from '@reduxjs/toolkit';
import { Storage } from '../../../core/storage/storage';
import { AuthRepositoryImpl } from '../data/repository/AuthRepositoryImpl';
import { LoginCredentials } from '../domain/repository/AuthRepository';
import { LoginUseCase } from '../domain/usecases/LoginUseCase';

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const repository = new AuthRepositoryImpl();
      const useCase = new LoginUseCase(repository);
      const result = await useCase.execute(credentials);
      Storage.setAccessToken(result.token);
      return result;
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Login failed. Please try again.';
      return rejectWithValue(message);
    }
  },
);
