import type { RootState } from '../store';
import type { SerializedError } from '@reduxjs/toolkit';
import type { TOrder } from '@utils-types';

export const selectOrderRequest = (state: RootState): boolean =>
  state.order.orderRequest;

export const selectOrderModalData = (state: RootState): TOrder | null =>
  state.order.orderModalData;

export const selectCurrentOrder = (state: RootState): TOrder | null =>
  state.order.currentOrder;

export const selectOrderError = (state: RootState): SerializedError | null =>
  state.order.error;
