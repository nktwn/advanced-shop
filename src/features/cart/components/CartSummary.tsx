interface CartSummaryProps {
  subtotal: number
  discount: number
}

export function CartSummary({ subtotal, discount }: CartSummaryProps) {
  const total = subtotal - discount

  return (
    <aside className="summary">
      <h3>Summary</h3>
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Discount: -${discount.toFixed(2)}</p>
      <strong>Total: ${total.toFixed(2)}</strong>
    </aside>
  )
}
