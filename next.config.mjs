const publishing = process.env.STATIC_SITE === "1";
export default {
  devIndicators: false,
  experimental: { cpus: 2 },
  ...(publishing && {
    output: "export",
    distDir: ".pages-build",
    trailingSlash: true,
  }),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};
