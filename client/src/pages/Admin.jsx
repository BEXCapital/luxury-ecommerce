function Admin() {
  const orders = [
    { id: 'ORD-001', customer: 'John Doe', total: 446, status: 'Pending' },
    { id: 'ORD-002', customer: 'Jane Smith', total: 198, status: 'Shipped' },
    { id: 'ORD-003', customer: 'Bob Wilson', total: 624, status: 'Delivered' }
  ]

  return (
    <div className="page">
      <h1 className="page-title">Admin Dashboard</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>${order.total}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Admin
