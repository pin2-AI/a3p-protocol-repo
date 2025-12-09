export async function searchTool(event) {
    const q = event.payload?.query || "";
    return {
        query: q,
        results: [
            `Result A for "${q}"`,
            `Result B for "${q}"`,
            `Result C for "${q}"`
        ]
    };
}
