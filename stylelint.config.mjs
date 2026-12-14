// CSS half of the systomic dry run. Oxlint cannot lint .css files.
// Every rule warns so `pnpm lint:systomic` stays report-only.
const config = {
  extends: ["systomic/configs/stylelint.mjs"],
  rules: {
    "systomic/focus-visible": [true, { severity: "warning" }],
    "systomic/origin-aware-scale": [true, { severity: "warning" }],
  },
};

export default config;
