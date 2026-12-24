import type { RootState } from '../store';
import type { SerializedError } from '@reduxjs/toolkit';
import type { TOrder } from '@utils-types';

export const selectUserOrders = (state: RootState): TOrder[] => state.userOrders.orders;

export const selectUserOrdersLoading = (state: RootState): boolean =>
  state.userOrders.isLoading;

export const selectUserOrdersError = (state: RootState): SerializedError | null =>
  state.userOrders.error;
