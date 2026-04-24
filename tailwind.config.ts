import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: {
                    DEFAULT: "#0f4c81",
                    light: "#1f6aa1",
                    soft: "#d5e9ff",
                },
            },
            boxShadow: {
                soft: "0 28px 80px rgba(15, 76, 129, 0.12)",
            },
        },
    },
    plugins: [],
};

export default config;
