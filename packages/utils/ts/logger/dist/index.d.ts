export type LogLevel = "debug" | "info" | "warn" | "error";
export declare class UAPLogger {
    private prefix;
    constructor(prefix?: string);
    private format;
    debug(msg: string): void;
    info(msg: string): void;
    warn(msg: string): void;
    error(msg: string): void;
}
export declare const logger: UAPLogger;
