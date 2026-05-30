import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  // Vendored / generated code: shadcn ui, shadcn hooks, and the shadcn CLI cache.
  {
    ignores: [
      "components/ui/**",
      "hooks/**",
      ".bun-cache-shadcn/**",
      ".next/**",
      "node_modules/**",
    ],
  },
  ...nextVitals,
];

export default eslintConfig;
