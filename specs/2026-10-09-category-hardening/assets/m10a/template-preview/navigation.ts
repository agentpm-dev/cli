export const notFound = () => {
  throw new Error("Not found");
};
export const usePathname = () => location.pathname;
export const useSearchParams = () => new URLSearchParams(location.search);
export const useSelectedLayoutSegment = () =>
  location.pathname.split("/").at(-1) || "overview";
export const useRouter = () => ({
  push: (href) => location.assign(href),
  refresh: () => location.reload(),
});
