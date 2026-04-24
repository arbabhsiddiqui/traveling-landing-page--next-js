type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand mt-2">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
            {description ? <p className="mt-4 text-slate-600 leading-7">{description}</p> : null}
        </div>
    );
}
