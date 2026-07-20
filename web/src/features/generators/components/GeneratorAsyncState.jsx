import GeneratorEmptyState from "./GeneratorEmptyState";
import GeneratorErrorState from "./GeneratorErrorState";
import GeneratorLoadingOverlay from "./GeneratorLoadingOverlay";

export default function GeneratorAsyncState({
  isLoading,
  isEmpty = false,
  isError = false,
  loadingText,
  errorMessage,
  children,
}) {
  return (
    <>
      {isLoading ? <GeneratorLoadingOverlay message={loadingText} /> : null}
      {isError ? <GeneratorErrorState message={errorMessage} /> : null}
      {!isError && isEmpty ? <GeneratorEmptyState /> : null}
      {!isError && !isEmpty ? children : null}
    </>
  );
}
