# packages/utils/py/uap_utils/logger.py

from datetime import datetime

class UAPLogger:
    def __init__(self, prefix: str = "UAP"):
        self.prefix = prefix

    def _log(self, level: str, msg: str):
        time = datetime.utcnow().isoformat()
        print(f"[{time}] [{self.prefix}] [{level.upper()}] {msg}")

    def debug(self, msg: str):
        self._log("debug", msg)

    def info(self, msg: str):
        self._log("info", msg)

    def warn(self, msg: str):
        self._log("warn", msg)

    def error(self, msg: str):
        self._log("error", msg)


logger = UAPLogger()
