import { StrictMode } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import OrderPage from '@/pages/order';

export default function App() {
  return (
    <StrictMode>
      <Provider store={store}>
        <OrderPage />
      </Provider>
    </StrictMode>
  );
}
