import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base">
        <div className="h-10 w-10 rounded-full ring-brand p-[2px] animate-pulse">
          <img src="/logo.jpg" alt="" className="h-full w-full rounded-full object-cover border-2 border-base" />
        </div>
      </div>
    );
  }

  if (!session) return <Navigate to="/login" replace />;

  return children;
}
