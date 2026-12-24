import type { RootState } from '../store';
import type { SerializedError } from '@reduxjs/toolkit';
import type { TUser } from '@utils-types';

export const selectUser = (state: RootState): TUser | null => state.user.user;

export const selectIsAuthChecked = (state: RootState): boolean =>
  state.user.isAuthChecked;

export const selectUserError = (state: RootState): SerializedError | null =>
  state.user.error;

export const selectIsAuthenticated = (state: RootState): boolean =>
  Boolean(state.user.user);
