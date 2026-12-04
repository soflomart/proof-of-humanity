/** Minimal terminal styling — no dependencies, respects NO_COLOR. */
const on = !process.env.NO_COLOR && process.stdout.isTTY;
const wrap = (code: number, close: number) => (s: string) => (on ? `\u001b[${code}m${s}\u001b[${close}m` : s);

export const bold = wrap(1, 22);
export const dim = wrap(2, 22);
export const inverse = wrap(7, 27);

export const BANNER = String.raw`
 ██╗    ██╗███████╗██████╗ ██╗  ██╗
 ██║    ██║██╔════╝██╔══██╗██║  ██║
 ██║ █╗ ██║█████╗  ██████╔╝███████║
 ██║███╗██║██╔══╝  ██╔══██╗╚════██║
 ╚███╔███╔╝███████╗██████╔╝     ██║
  ╚══╝╚══╝ ╚══════╝╚═════╝      ╚═╝  proof of humanity`;

export function ok(msg: string): void {
  console.log(`  ${inverse(' OK ')} ${msg}`);
}
export function fail(msg: string): void {
  console.log(`  ${inverse(' NO ')} ${msg}`);
}
export function info(msg: string): void {
  console.log(`  ${dim('··')} ${msg}`);
}

export function bar(value: number, width = 24): string {
  const n = Math.round(Math.max(0, Math.min(1, value)) * width);
  return '█'.repeat(n) + dim('░'.repeat(width - n));
}
