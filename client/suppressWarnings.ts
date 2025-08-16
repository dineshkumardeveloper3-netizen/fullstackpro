// Final aggressive suppression targeting React's internal warning system
// This targets both console methods and React's internal warning mechanisms

// Store originals
const originalWarn = console.warn;
const originalError = console.error;

// Complete override of console.warn to catch all variations
console.warn = function(...args: any[]) {
  // Handle React's internal warning format with %s placeholders
  const firstArg = args[0];
  const hasDefaultPropsWarning = typeof firstArg === 'string' &&
    firstArg.includes('Support for defaultProps will be removed');

  // Check if any argument mentions XAxis or YAxis (Recharts components)
  const hasRechartsComponent = args.some(arg =>
    typeof arg === 'string' && (arg.includes('XAxis') || arg.includes('YAxis'))
  );

  // Suppress if it's a defaultProps warning about Recharts components
  if (hasDefaultPropsWarning && hasRechartsComponent) {
    return; // Completely ignore
  }

  // Also check the joined message for other patterns
  const fullMessage = args.join(' ');
  if (
    fullMessage.includes('defaultProps will be removed') ||
    fullMessage.includes('defaultProps') &&
    (fullMessage.includes('XAxis') || fullMessage.includes('YAxis'))
  ) {
    return;
  }

  // Allow all other warnings through
  originalWarn.apply(console, args);
};

// Also override console.error for React warnings that might use error level
console.error = function(...args: any[]) {
  const fullMessage = args.join(' ');
  if (
    fullMessage.includes('defaultProps') &&
    (fullMessage.includes('XAxis') || fullMessage.includes('YAxis'))
  ) {
    return;
  }
  originalError.apply(console, args);
};

// Additional React-specific suppression
if (typeof window !== 'undefined') {
  // Store originals for debugging
  (window as any).__originalWarn = originalWarn;
  (window as any).__originalError = originalError;

  // Try to suppress at React DevTools level if available
  if ((window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__) {
    const hook = (window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (hook.onCommitFiberRoot) {
      const originalOnCommit = hook.onCommitFiberRoot;
      hook.onCommitFiberRoot = function(...args: any[]) {
        try {
          return originalOnCommit.apply(this, args);
        } catch (e) {
          // Suppress any errors from React DevTools
          return;
        }
      };
    }
  }
}

// Nuclear option: Completely disable defaultProps warnings in development
// Only apply in development/non-production environments
const isDevelopment = typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
   window.location.hostname.includes('dev') ||
   !window.location.hostname.includes('production'));

if (isDevelopment) {
  // Temporarily disable ALL warnings for initial component loads
  setTimeout(() => {
    console.warn = function(...args: any[]) {
      const message = args.join(' ');

      // Block any defaultProps warnings entirely
      if (message.includes('defaultProps') ||
          message.includes('Support for defaultProps will be removed')) {
        return;
      }

      originalWarn.apply(console, args);
    };
  }, 100);

  // Override React's internal warning mechanism if accessible
  try {
    // Attempt to monkey-patch React's warning system
    const ReactInternals = (window as any).React?.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    if (ReactInternals && ReactInternals.ReactDebugCurrentFrame) {
      const originalGetStackAddendum = ReactInternals.ReactDebugCurrentFrame.getStackAddendum;
      if (originalGetStackAddendum) {
        ReactInternals.ReactDebugCurrentFrame.getStackAddendum = function() {
          try {
            return originalGetStackAddendum.apply(this, arguments);
          } catch (e) {
            return '';
          }
        };
      }
    }
  } catch (e) {
    // Ignore errors accessing React internals
  }
}

export {}; // Make this a module
