import type { ReactNode } from 'react';

type TProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: ReactNode;
};

export const ProtectedRoute = ({
  onlyUnAuth: _onlyUnAuth = false,
  children,
}: TProtectedRouteProps): React.JSX.Element => <>{children}</>;
