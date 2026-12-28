import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useLocation, useParams } from 'react-router-dom';

import { selectFeedOrders } from '@services/selectors/feedSelectors';
import { selectIngredients } from '@services/selectors/ingredientsSelectors';
import { selectCurrentOrder } from '@services/selectors/orderSelectors';
import { selectUserOrders } from '@services/selectors/userOrdersSelectors';
import { clearCurrentOrder, fetchOrderByNumber } from '@services/slices/orderSlice';
import { useDispatch, useSelector } from '@services/store';

import type { TIngredient } from '@utils-types';

type TOrderLocationState = {
  background?: unknown;
};

export const OrderInfo = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { number } = useParams();
  const location = useLocation();
  const isModalView = Boolean(
    (location.state as TOrderLocationState | null)?.background
  );
  const currentOrder = useSelector(selectCurrentOrder);
  const feedOrders = useSelector(selectFeedOrders);
  const userOrders = useSelector(selectUserOrders);
  const ingredients = useSelector(selectIngredients);
  const orderNumber = Number(number);
  const orderFromStore = useMemo(() => {
    if (!number) return undefined;

    return (
      feedOrders.find((order) => order.number === orderNumber) ??
      userOrders.find((order) => order.number === orderNumber)
    );
  }, [feedOrders, userOrders, number, orderNumber]);
  const orderData = orderFromStore ?? currentOrder;

  useEffect(() => {
    if (!number || orderFromStore) return;

    void dispatch(fetchOrderByNumber(orderNumber));

    return (): void => {
      dispatch(clearCurrentOrder());
    };
  }, [dispatch, number, orderFromStore, orderNumber]);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients]);

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} showNumber={!isModalView} />;
};
