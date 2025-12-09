from uap import UAPEvent
class AutogenAdapter:
    def __init__(self, agent):
        self.agent = agent
        self._callback = None

    def on_event(self, cb):
        self._callback = cb

    async def send(self, event):
        resp = UAPEvent(
            type="agent",
            name="response",
            payload={"content": "AutogenAdapter placeholder"}
        )
        if self._callback:
            await self._callback(resp)
