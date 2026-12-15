React Component Lifecycle

Every React component goes through different stages during its lifetime. These stages are called the Component Lifecycle.

A component has three main lifecycle phases:

1. Mounting
2. Updating
3. Unmounting

1. Mounting Phase

Definition: Mounting is the phase in which a component is created and inserted into the DOM for the first time.

During this phase:

* React creates the component.
* React executes the component function.
* JSX is converted into DOM elements.
* The component appears on the screen.
* useEffect() runs after the browser updates the screen.

Example:

import { useEffect } from 'react';
const App = () => {
    useEffect(() => {
        console.log("Component Mounted");
    }, []);
    return (
        <div>
            <h1>Hello React</h1>
        </div>
    );
};
export default App;

Explanation:

* useEffect() with an empty dependency array ([]) runs after the initial mount.
* It is generally used for tasks that need to happen when a component first appears.

Examples:

* Fetching initial data from an API.
* Setting up event listeners.
* Starting a timer.







2. Updating Phase

Definition: Updating is the phase in which a component re-renders because its state or props change.

A component can update when:

* Its state changes using useState().
* Its props change.
* Its parent component re-renders.

Example:

import { useState, useEffect } from 'react';
const App = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Component Updated");
    }, [count]);
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
};
export default App;

Explanation:

* Initially, count is 0.
* When the button is clicked, count increases.
* React re-renders the component.
* Since count has changed, the effect runs again.

Important: useEffect() with [count] runs after the initial mount as well as whenever count changes.







3. Unmounting Phase

Definition: Unmounting is the phase in which a component is removed from the DOM.

For example, when a component is conditionally rendered and the condition becomes false, React removes that component.

We use the cleanup function of useEffect() to perform tasks when a component is unmounted.

Example:

import { useEffect } from 'react';
const Child = () => {
    useEffect(() => {
        console.log("Component Mounted");
        return () => {
            console.log("Component Unmounted");
        };
    }, []);
    return (
        <h1>Hello Child Component</h1>
    );
};
export default Child;

Explanation:

* The component mounts and displays a message.
* When the component is removed from the screen, the cleanup function executes.
* The cleanup function is used to prevent unnecessary background activities and memory leaks.

Examples:

* Clearing timers.
* Removing event listeners.
* Unsubscribing from subscriptions.
* Aborting ongoing requests when appropriate.

Understanding useEffect() in Component Lifecycle

useEffect() is a React Hook that allows us to perform side effects in functional components.

Its execution depends on the dependency array.

Case 1: No Dependency Array

useEffect(() => {
    console.log("Effect Executed");
});

* Runs after every render.
* Executes after the initial render and every subsequent re-render.

Case 2: Empty Dependency Array

useEffect(() => {
    console.log("Effect Executed");
}, []);

* Runs after the initial mount.
* Does not re-run because of subsequent re-renders.

Case 3: Dependency Array with Variables

useEffect(() => {
    console.log("Count Changed");
}, [count]);

* Runs after the initial mount.
* Runs again whenever count changes.

Case 4: Cleanup Function

useEffect(() => {
    console.log("Effect Started");
    return () => {
        console.log("Cleanup Executed");
    };
}, [count]);

The cleanup function:

* Runs before the effect executes again when its dependencies change.
* Runs when the component unmounts.

Practical Example: All Three Phases

import { useState, useEffect } from 'react';
const Child = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Component Mounted / Effect Executed");
        return () => {
            console.log("Cleanup Executed");
        };
    }, [count]);
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
};
export default Child;

What happens here?

1. Mounting: Component appears and the effect executes.
2. Updating: When count changes, React first executes the previous cleanup function and then runs the effect again.
3. Unmounting: When the component is removed, the cleanup function executes one last time.

Quick Revision

Phase	Meaning	When does it happen?
Mounting	Component is created and displayed	Initial render
Updating	Component re-renders	State or props change
Unmounting	Component is removed	Component is removed from the DOM

Important Points to Remember

* Mounting → Component appears for the first time.
* Updating → Component re-renders.
* Unmounting → Component is removed.
* useEffect() is used to handle side effects.
* The cleanup function handles cleanup operations.
* useEffect() is not called during the render itself; it runs after the commit.

Note about React StrictMode:

When using <StrictMode> in development, React may run an additional setup and cleanup cycle for Effects to help identify bugs. This is development-only behavior and does not happen in production.