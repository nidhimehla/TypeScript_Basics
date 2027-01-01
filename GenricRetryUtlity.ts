export async function retry<T>(fn: () => Promise<T>, attempts: number): Promise<T> {
  for (let i = 0; i < attempts; i++) {
    try {
      const result = await fn();
      return result;  // Success, return result immediately
    } catch (error) {
      if (i === attempts - 1) {
        throw error;  // Last attempt failed, throw error
      }
      // Optionally, wait or log here before retrying
      console.log(`Attempt ${i + 1} failed, retrying...`);
    }
  }
  // Should never reach here because loop either returns or throws
  throw new Error("Unexpected error in retry logic");
}
