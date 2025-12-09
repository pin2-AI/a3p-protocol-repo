# packages/tools/py/search_tool/tool.py

from uap import UAPEvent

class SearchTool:
    async def run(self, event: UAPEvent):
        query = event.payload.get("query", "")
        return {
            "query": query,
            "results": [
                f"Search result A for '{query}'",
                f"Search result B for '{query}'",
                f"Search result C for '{query}'"
            ]
        }
