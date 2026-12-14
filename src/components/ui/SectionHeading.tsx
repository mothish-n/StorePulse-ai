import { m } from 'framer-motion';

interface Props {
  id: string;
  title: string;
  children: string;
}

export function SectionHeading({ id, title, children }: Props) {
  return (
    <m.div
      className="grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h2 id={id} className="display max-w-[18ch] text-[clamp(2rem,4.6vw,3.4rem)]">
        {title}
      </h2>
      <p className="max-w-[46ch] text-lg leading-relaxed text-ink-soft lg:pb-1">{children}</p>
    </m.div>
  );
}
