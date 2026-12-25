const ordersKey = (email) => `bunny_orders_${email.trim().toLowerCase()}`

export function readOrders(email) {
  if (!email) return []
  try {
    const orders = JSON.parse(localStorage.getItem(ordersKey(email)))
    return Array.isArray(orders) ? orders : []
  } catch {
    return []
  }
}

export function saveOrder(email, order) {
  if (!email) return
  const summary = {
    id: order.orderId,
    date: new Date().toISOString(),
    total: order.total,
    status: 'Оформлен',
  }
  localStorage.setItem(ordersKey(email), JSON.stringify([summary, ...readOrders(email)]))
}

export function moveOrders(oldEmail, newEmail) {
  if (ordersKey(oldEmail) === ordersKey(newEmail)) return
  const orders = readOrders(oldEmail)
  if (orders.length) {
    localStorage.setItem(ordersKey(newEmail), JSON.stringify(orders))
    localStorage.removeItem(ordersKey(oldEmail))
  }
}
