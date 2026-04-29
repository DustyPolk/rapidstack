import { authkitProxy } from "@workos-inc/authkit-nextjs";

export default authkitProxy({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/login", "/callback"],
  },
});

// Match all routes except Next.js static assets and the favicon.
// Tailwind v4 + a true catch-all matcher would otherwise intercept CSS.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
