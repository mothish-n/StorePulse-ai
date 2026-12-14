const base =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-[0.95rem] font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0';

const variants = {
  sun: 'bg-sun text-ink hover:shadow-[0_10px_24px_-10px_rgb(255_194_51/0.9)]',
  blue: 'bg-blue text-white hover:bg-blue-deep',
  ink: 'bg-ink text-white hover:bg-blue-deep',
  outline: 'border border-line bg-white text-ink hover:border-ink',
  onBlue: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonStyles = (variant: ButtonVariant = 'blue', className = '') =>
  `${base} ${variants[variant]} ${className}`;
