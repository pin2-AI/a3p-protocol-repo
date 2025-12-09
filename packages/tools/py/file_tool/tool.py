# packages/tools/py/file_tool/tool.py

from uap import UAPEvent

class FileTool:
    async def read(self, event: UAPEvent):
        path = event.payload.get("path")
        if not path:
            return {"error": "path missing"}

        try:
            with open(path, "r", encoding="utf8") as f:
                return {"content": f.read()}
        except Exception as e:
            return {"error": str(e)}

    async def write(self, event: UAPEvent):
        path = event.payload.get("path")
        data = event.payload.get("data")

        if not path or data is None:
            return {"error": "Invalid payload"}

        try:
            with open(path, "w", encoding="utf8") as f:
                f.write(data)
            return {"success": True}
        except Exception as e:
            return {"error": str(e)}
