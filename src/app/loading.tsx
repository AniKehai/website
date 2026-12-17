export default function Loading() {
    return (
        <main
            aria-busy="true"
            className="mx-auto w-full max-w-6xl flex-1 px-6 py-12"
        >
            <span role="status" className="sr-only">
                Loading page…
            </span>
            <div className="h-9 w-2/3 rounded-base bg-surface-container" />
            <div className="mt-6 h-36 rounded-base bg-surface-container-low" />
        </main>
    );
}
