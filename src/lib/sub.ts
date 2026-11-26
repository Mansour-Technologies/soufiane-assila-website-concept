/** Turn authored notation like u_C, x_max, W_AB into proper subscripts (trusted static content only). */
export function sub(s: string): string {
  return s.replace(/([A-Za-zτλ])_([A-Za-z0-9]+)/g, '$1<sub>$2</sub>');
}
