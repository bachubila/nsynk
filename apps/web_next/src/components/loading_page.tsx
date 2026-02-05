import { Spinner } from "./ui/spinner";

export const LoadingPage = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <Spinner />
    </div>
  );
};
