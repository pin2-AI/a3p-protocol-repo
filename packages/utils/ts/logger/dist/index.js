// packages/utils/logger/src/index.ts
export class UAPLogger {
    constructor(prefix = "UAP") {
        this.prefix = prefix;
    }
    format(level, msg) {
        const time = new Date().toISOString();
        return `[${time}] [${this.prefix}] [${level.toUpperCase()}] ${msg}`;
    }
    debug(msg) {
        console.debug(this.format("debug", msg));
    }
    info(msg) {
        console.info(this.format("info", msg));
    }
    warn(msg) {
        console.warn(this.format("warn", msg));
    }
    error(msg) {
        console.error(this.format("error", msg));
    }
}
// default shared instance
export const logger = new UAPLogger("UAP");
