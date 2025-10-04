import type { Route } from "./+types/index"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev | Welcome!" },
    { name: "description", content: "Custom website development" },
  ]
}

export default function Home() {
  console.log('Hello World')
  const now = new Date().toISOString()

  if (typeof window === "undefined") {
    console.log("Server Render At: ", now)
  } else {
    console.log("Client Hydration At:", now)
  }

  return <section>My App</section>
}

/*ERROR MESSAGES
warmup.html:1 Unchecked runtime.lastError: Could not establish connection. Receiving end does not exist.

hook.js:608 A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch `if (typeof window !== 'undefined')`.
- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch

  ...
    <RouterProvider2 router={{basename:"/", ...}} unstable_onError={undefined}>
      <RouterProvider flushSync={function} router={{basename:"/", ...}} unstable_onError={undefined}>
        <Router basename="/" location={{pathname:"/", ...}} navigationType="POP" navigator={{...}}>
          <DataRoutes routes={[...]} future={{...}} state={{...}} unstable_onError={undefined}>
            <RenderErrorBoundary location={{pathname:"/", ...}} revalidation="idle" component={<Layout>} ...>
              <RenderedRoute match={{params:{}, ...}} routeContext={{...}}>
                <Layout>
                  <html lang="en">
                    <head>
                    <body
-                     data-new-gr-c-s-check-loaded="14.1256.0"
-                     data-gr-ext-installed=""
                    >

﻿

*/
