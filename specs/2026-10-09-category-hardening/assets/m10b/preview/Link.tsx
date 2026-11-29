import React from "react";
export default function Link({
  children,
  prefetch,
  replace,
  scroll,
  shallow,
  locale,
  ...props
}) {
  return <a {...props}>{children}</a>;
}
