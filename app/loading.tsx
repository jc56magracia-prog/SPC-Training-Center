import PageLoader from "@/components/PageLoader"

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50"
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
    >
      <PageLoader />
    </div>
  )
}
