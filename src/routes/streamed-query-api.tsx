import { createFileRoute } from "@tanstack/react-router";
import {
  experimental_streamedQuery as streamedQuery,
  useQuery,
} from "@tanstack/react-query";

export const Route = createFileRoute("/streamed-query-api")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["data"],
    queryFn: streamedQuery({
      queryFn: async function* () {
        const response = await fetch("/api/streamed-query");
        const reader = response.body?.getReader();
        if (!reader) return;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const text = value ? new TextDecoder().decode(value) : "";
          yield text;
        }
      },
    }),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;
  return (
    <div className="bg-black min-h-screen">
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg p-10 flex flex-col items-center gap-6 text-white">
          <h1 className="text-3xl font-semibold">Process Status - API</h1>
          <hr className="w-full border-white/20" />
          {data?.map((d) => (
            <div key={d} className="text-2xl font-semibold">
              {d}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
