/**
 * Wraps an async Express route handler and forwards rejected promises to next().
 */
export default (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
