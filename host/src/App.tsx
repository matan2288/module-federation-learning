import { lazy, Suspense } from "react";

const HelloWorld = lazy(() => import("remote/HelloWorld"));

export default function App() {
  return (
    <main>
      <h1>Host App</h1>
      <Suspense fallback={<p>Loading remote…</p>}>
        <HelloWorld />
      </Suspense>
    </main>
  );
}
