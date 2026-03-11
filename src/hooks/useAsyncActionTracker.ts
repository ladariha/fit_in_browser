import { getErrorMessageFromApiResponse, isResponse } from "../utils/errorUtils";
import { areElementsEqual } from "../utils/comparisons";
import { useCallback, useState } from "react";

export type AsyncAction<ParameterType, ReturnType = void> = ParameterType extends void
  ? () => Promise<ReturnType>
  : (params: ParameterType) => Promise<ReturnType>;

export type AsyncActionTrackerParams<ParameterType, ReturnType> = {
  action: AsyncAction<ParameterType, ReturnType>;
  initialState?: ReturnType;
  suppressLoadingIndicator?: boolean;
  initialLoadingState?: boolean;
  areDataEqual?: (newData?: ReturnType, previousData?: ReturnType) => boolean;
  delay?: number;
};

/**
 *
 * @param action
 * @param initialState
 * @param supressLoadingIndicator use for polling action where each polling should not trigger UI to show loading status but rather should kept previous data
 */
export const useAsyncActionTracker = <ReturnType, ParameterType = void>({
  action,
  initialState,
  suppressLoadingIndicator = false,
  initialLoadingState = false,
  delay = 0,
  areDataEqual = areElementsEqual,
}: AsyncActionTrackerParams<ParameterType, ReturnType>) => {
  const [isLoading, setIsLoading] = useState(initialLoadingState);
  const [error, setError] = useState<string>();
  const [data, setData] = useState<ReturnType | undefined>(initialState);

  const setStateToLoading = useCallback(() => {
    // in case previous action call ended with error, we want to show isLoading to provide feedback to user
    if (!suppressLoadingIndicator || error) {
      setIsLoading(true);
      setError(undefined);
      setData(undefined);
    }
  }, [error, suppressLoadingIndicator]);

  const setStateToSucceeded = useCallback(
    (result: ReturnType) => {
      setData((currentData) => {
        const areSame = areDataEqual(result, currentData);
        return areSame ? currentData : result;
      });
      setIsLoading(false);
      setError(undefined);
    },
    [areDataEqual]
  );

  const setStateToError = useCallback(async (err: Error | Response) => {
    setIsLoading(false);
    if (err instanceof Response || isResponse(err)) {
      setError(await getErrorMessageFromApiResponse(err as Response));
    } else {
      setError(err.message);
    }

    setData(undefined);
  }, []);

  const execute = useCallback(
    async (parameter: ParameterType): Promise<ReturnType | undefined> => {
      try {
        setStateToLoading();
        if (delay > 0) {
          await new Promise((r) => {
            window.setTimeout(r, delay);
          });
        }
        const preview = await action(parameter);
        setStateToSucceeded(preview);
        return preview;
      } catch (e) {
        await setStateToError(e);
      }

      return undefined;
    },
    [action, delay, setStateToError, setStateToLoading, setStateToSucceeded]
  );

  const executeWithoutLoadingState = useCallback(
    async (parameter: ParameterType): Promise<ReturnType | undefined> => {
      try {
        const preview = await action(parameter);
        setStateToSucceeded(preview);
        return preview;
      } catch (e) {
        await setStateToError(e);
      }

      return undefined;
    },
    [action, setStateToError, setStateToSucceeded]
  );

  const reset = useCallback(() => {
    setIsLoading(initialLoadingState);
    setError(undefined);
    setData(initialState);
  }, [initialLoadingState, initialState]);

  return { data, error, isLoading, execute, executeWithoutLoadingState, reset };
};
