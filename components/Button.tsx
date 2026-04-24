import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type BaseProps = {
    variant?: "primary" | "secondary";
    className?: string;
};

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
};

type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";
    const variantStyles =
        variant === "primary"
            ? "bg-brand text-white hover:bg-brand-light"
            : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300";
    const sharedStyles = `${baseStyles} ${variantStyles} ${className}`.trim();

    if (props.as === "a") {
        const { as, ...anchorProps } = props as ButtonAsLink;
        return <a className={sharedStyles} {...anchorProps} />;
    }

    return <button className={sharedStyles} {...(props as ButtonAsButton)} />;
}
