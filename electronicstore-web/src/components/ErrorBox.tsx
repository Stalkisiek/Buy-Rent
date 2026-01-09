export function ErrorBox({ message }: { message: string }) {
  return (
    <div
      style={{
        background: '#fee2e2',
        color: '#7f1d1d',
        border: '1px solid #fecaca',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
        marginBottom: 12,
      }}
    >
      {message}
    </div>
  )
}
