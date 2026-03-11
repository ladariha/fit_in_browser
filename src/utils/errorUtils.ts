export const getErrorMessageFromApiResponse = async (errorResponse: Response): Promise<string> => {
  try {
    const errorJson = await errorResponse.json();
    return errorJson?.message;
  } catch {
    return errorResponse.statusText || "";
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isResponse = (err: any): boolean => {
  return typeof err.json === "function" && typeof err.clone === "function" && typeof err.status === "number";
};
