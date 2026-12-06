# Open design and documentation decisions

## Frontend stack

Vue 3 and React remain candidates. Select the frontend framework and associated component libraries before web portal development begins. Document the framework choice in an Architectural Decision Record and obtain approval before selecting it. Choose frontend testing libraries appropriate to the selected framework. Use an appropriate state management library where shared application state justifies it and an appropriate UI component library where required.

Evaluate Vue 3 and React based on:

- Maintainability.
- TypeScript integration.
- Component ecosystem.
- Reactive data handling.
- WebSocket integration.
- Testing support.
- Accessibility.
- Long-term support.
- Suitability for industrial management interfaces.

Do not select a frontend framework without documenting the decision and obtaining approval.

## Platform mechanisms

The [platform-specific mechanisms](platform-support.md#platform-specific-mechanisms) are implementation options. Select mechanisms when the relevant functionality is required. The stack permits either node-pty or an equivalent cross-platform terminal library.

## Incomplete cross-platform testing instruction

The original root instructions end with the fragment `Maintain a cross-platform`. Its intended completion is unresolved. The complete [cross-platform testing requirements](platform-support.md#cross-platform-testing) and [TypeScript CI requirements](typescript-development.md#continuous-integration) still apply.
