import { isDev } from '@lib/env';

type LogArgs = readonly unknown[];

function fmt(scope: string, level: string): string {
  return `%c[SPYNEX]%c ${scope} %c${level}`;
}

const styles = {
  brand: 'color:#00E68A;font-weight:600;letter-spacing:0.18em',
  scope: 'color:#9AA4B2;font-weight:500',
  info: 'color:#86FFCD',
  warn: 'color:#FFD166',
  error: 'color:#FF6B6B',
} as const;

export const logger = {
  info(scope: string, ...args: LogArgs): void {
    if (!isDev) return;
    // eslint-disable-next-line no-console
    console.log(fmt(scope, 'INFO'), styles.brand, styles.scope, styles.info, ...args);
  },
  warn(scope: string, ...args: LogArgs): void {
    console.warn(fmt(scope, 'WARN'), styles.brand, styles.scope, styles.warn, ...args);
  },
  error(scope: string, ...args: LogArgs): void {
    console.error(fmt(scope, 'ERROR'), styles.brand, styles.scope, styles.error, ...args);
  },
};
