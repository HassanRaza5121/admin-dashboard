import { useLocation, useNavigate } from "react-router";

// NEW IN DAY 6: useNavigate gives a function that changes the URL from code.
// location.key is "default" when this page was the FIRST page the visitor opened. Going "back"
// would then leave your site, so we go to a safe fallback page instead.
export function useGoBack(fallback: string): () => void {
  const navigate = useNavigate();
  const location = useLocation();
  return () => {
    if (location.key !== "default") navigate(-1); // -1 means one step back in history
    else navigate(fallback); // a normal path
  };
}