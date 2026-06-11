import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { OrderList } from './components/OrderList';
import { OrderDetail } from './components/OrderDetail';
import { getUpcomingOrders, getOrderDetail } from './services/api';

function App() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const {
    data: orders = [],
    isLoading: loading,
    error
  } = useQuery({
    queryKey: ['upcomingOrders'],
    queryFn: getUpcomingOrders
  });

  const {
    data: enrichedOrder,
    isFetching: isDetailLoading,
    isSuccess: isDetailSuccess,
    isError: isDetailError
  } = useQuery({
    queryKey: ['orderDetail', selectedOrderId],
    queryFn: () => getOrderDetail(selectedOrderId!),
    enabled: !!selectedOrderId
  });

  useEffect(() => {
    if (selectedOrderId && !isDetailLoading) {
      if (isDetailSuccess && enrichedOrder) {
        setView('detail');
      } else if (isDetailError) {
        setSelectedOrderId(null);
      }
    }
  }, [isDetailLoading, isDetailSuccess, isDetailError, enrichedOrder, selectedOrderId]);

  const selectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
  };

  const showOrderList = () => {
    setView('list');
    setSelectedOrderId(null);
  };

  const currentOrder = enrichedOrder;

  const errorMessage = error instanceof Error ? error.message : error ? String(error) : null;

  return (
    <>
      {view === 'list' ? (
        <OrderList
          orders={orders}
          onSelectOrder={selectOrder}
          loading={loading}
          error={errorMessage}
          loadingOrderId={isDetailLoading ? selectedOrderId : null}
        />
      ) : (
        currentOrder && (
          <OrderDetail order={currentOrder} onBack={showOrderList} />
        )
      )}
    </>
  );
}

export default App;
