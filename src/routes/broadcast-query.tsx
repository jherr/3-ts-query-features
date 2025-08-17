import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/broadcast-query")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data: text } = useQuery({
    queryKey: ["text"],
  });

  const queryClient = useQueryClient();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    queryClient.setQueryData(["text"], e.target.value);
  };

  return (
    <div className="bg-black min-h-screen">
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg p-10 flex flex-col items-center gap-6">
          <input
            type="text"
            value={(text as string) || ""}
            onChange={handleChange}
            className="border border-gray-500 bg-black/60 text-white text-2xl rounded-lg px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 transition"
            placeholder="Type something..."
          />
          <p className="text-3xl font-semibold text-white drop-shadow">
            {(text as string) || ""}
          </p>
        </div>
      </div>
    </div>
  );
}
