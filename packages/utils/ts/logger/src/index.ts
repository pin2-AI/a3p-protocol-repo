// packages/utils/logger/src/index.ts

export type LogLevel = "debug" | "info" | "warn" | "error";

export class UAPLogger {
  constructor(private prefix: string = "UAP") {}

  private format(level: LogLevel, msg: string) {
    const time = new Date().toISOString();
    return `[${time}] [${this.prefix}] [${level.toUpperCase()}] ${msg}`;
  }

  debug(msg: string) {
    console.debug(this.format("debug", msg));
  }

  info(msg: string) {
    console.info(this.format("info", msg));
  }

  warn(msg: string) {
    console.warn(this.format("warn", msg));
  }

  error(msg: string) {
    console.error(this.format("error", msg));
  }
}

// default shared instance
export const logger = new UAPLogger("UAP");
