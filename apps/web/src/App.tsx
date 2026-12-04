import { useQuery } from "@tanstack/react-query";
import { fetchHealth } from "./api";

export function App() {
  const health = useQuery({ queryKey: ["health"], queryFn: fetchHealth });
  return (
    <main>
      <h1>omp-live-map</h1>
      <p>API: {health.isPending ? "확인 중" : health.isError ? "연결 실패" : health.data.status}</p>
    </main>
  );
}
