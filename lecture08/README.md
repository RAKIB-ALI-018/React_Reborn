Today we will be learning about ROUTING.



//---------Routing in React-----------//


Definition: Routing in React is the process of navigating between different pages or components of a React application without reloading the entire webpage.

Purpose:
- Allows navigation between different pages.
- Provides a Single Page Application (SPA) experience.
- Displays different components based on the URL.
- Avoids full-page reloads.
Example:
URL	Component
/ -->	Home
/about -->	About
/contact -->	Contact
/profile -->	Profile
Library Used: react-router-dom

Installation:
npm install react-router-dom


In simple words: Routing determines which component should be displayed based on the current URL.





//-----------Browser Routing in React-------------//


Definition: Browser Routing is a type of routing in React that uses the browser's URL (address bar) to navigate between different components or pages without reloading the entire webpage.

How it works:
1. It uses the browser's History API to manage URLs.
2. When the user navigates to a different route, the URL changes.
3. React Router detects the URL change.
4. The corresponding component is rendered without refreshing the page.
Example:
- / → Home Component
- /about → About Component
- /contact → Contact Component
Main Component Used: BrowserRouter from react-router-dom.

Syntax:
import { BrowserRouter } from 'react-router-dom';

<BrowserRouter>
  <App />
</BrowserRouter>


Advantages:
- Clean and readable URLs.
- No full-page reload during navigation.
- Supports browser back and forward buttons.
- Provides a smooth SPA experience.
In simple words: Browser Routing uses the browser's URL to decide which component to display, while keeping the application on a single page.




//-------Hash Routing in React---------//


Definition: Hash Routing is a type of routing in React that uses the hash (#) portion of the URL to navigate between different components or pages without reloading the entire webpage.
How it works:
1. It uses the # symbol in the URL to identify different routes.
2. When the user navigates to another route, the URL changes after the # symbol.
3. React Router detects the hash change.
4. The corresponding component is rendered without reloading the page.
Example:
Page	URL
Home	localhost:5173/#/
About	localhost:5173/#/about
Contact	localhost:5173/#/contact
Main Component Used
HashRouter from react-router-dom.

Syntax:
import { HashRouter } from 'react-router-dom';

<HashRouter>
  <App />
</HashRouter>


Advantages
- Does not require server-side route configuration.
- Works well when hosting has limited server configuration.
- Supports browser Back and Forward navigation.
- Navigation happens without full-page reloads.
In simple words:
Hash Routing uses the # symbol in the URL to identify which component should be displayed.


//---------Routes in React-----------//


Definition: A Route in React is used to define the relationship between a specific URL path and the component that should be displayed when that URL is accessed.
Example
Suppose we have three components:
- Home
- About
- Contact
We define routes to connect URLs with these components:
Path	Component
/	Home
/about	About
/contact	Contact
Main Components Used
React Router provides the following components:
1. BrowserRouter: Wraps the application and enables browser-based routing.
2. Routes: Acts as a container for all route definitions.
3. Route: Defines which component should render for a particular URL.
4. Link: Used to navigate between different routes without reloading the page.


Syntax
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
Difference between Routes and Route
- Routes: Container that holds multiple Route definitions.
- Route: Defines a particular URL path and its corresponding component.
Remember:
- BrowserRouter → Enables routing.
- Routes → Holds all routes.
- Route → Connects URL with component.
- Link → Navigates between routes.






//--------Link in React Router-------//


Definition: Link is a component provided by react-router-dom that allows users to navigate from one route to another without reloading the entire webpage.

Syntax: import { Link } from 'react-router-dom';

<Link to="/about">About</Link>


How it works:
1. The user clicks the Link.
2. The URL changes to the specified path.
3. React Router matches the URL with the corresponding Route.
4. The matching component is displayed without a full-page reload.

Example
<nav>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
</nav>


Important Points
- Link is used for navigation between routes.
- It uses the to prop to specify the destination URL.
- It prevents full-page reloads.
- It is similar to the HTML <a> tag, but designed for client-side navigation in React Router.
Remember: Link creates navigation, whereas Route defines what component should be displayed at the destination URL.




//--------Nested Routing in React---------//


Definition: Nested Routing is a routing technique in React where one route is placed inside another route. It allows us to display child components within a parent component.


Why do we use Nested Routing?
- To create a hierarchical page structure.
- To display multiple related pages inside a common layout.
- To avoid repeating common components like Navbar, Sidebar, etc.
- To organize routes more efficiently.


Example
Suppose we have an application with the following structure:

- Dashboard (Parent Route)
- Profile (Child Route)
- Settings (Child Route)
- Orders (Child Route)
When the user visits /dashboard/profile, the Dashboard layout remains visible, and the Profile component is displayed inside it.

Syntax
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
    <Route path="orders" element={<Orders />} />
  </Route>
</Routes>


Important: Outlet
Outlet is a component provided by React Router that specifies where the child route component should be rendered inside the parent component.

Example:
import { Outlet } from 'react-router-dom';

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  );
}


Here:
- Dashboard is the parent component.
- Profile, Settings and Orders are child components.
- Outlet displays the matching child component.


//URL Structure
URL	Component Displayed
/dashboard----->	Dashboard
/dashboard/profile----->	Dashboard + Profile
/dashboard/settings----->	Dashboard + Settings
/dashboard/orders----->	Dashboard + Orders

//Important Points
1. Nested routes are defined inside a parent Route.
2. Child routes inherit the parent URL path.
3. Outlet is used to render child components.
4. Child route paths are generally written without a leading / to make them relative to the parent.





# Dynamic Routing in React

## 1. Definition

Dynamic Routing means creating routes in which a part of the URL changes dynamically depending on the data we want to display.

**Example:**
- `/product/101` → Displays product with ID 101.
- `/product/102` → Displays product with ID 102.
- `/product/103` → Displays product with ID 103.

Instead of creating separate routes for every product, we create **one dynamic route** that handles all products.

---

## 2. Creating a Dynamic Route

In React Router, we use `:` (colon) to define a dynamic URL parameter.

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**Explanation:**
- `/product/` → Fixed part of the URL.
- `:id` → Dynamic part of the URL.
- `Product` → Component that will be rendered.

---

## 3. Accessing Dynamic Parameters

We use the `useParams()` hook provided by React Router to access dynamic values from the URL.

```jsx
import { useParams } from "react-router-dom";

function Product() {
  const { id } = useParams();

  return <h1>Product ID: {id}</h1>;
}

export default Product;
```

**Output:**

| URL | Output |
|---|---|
| `/product/101` | Product ID: 101 |
| `/product/102` | Product ID: 102 |
| `/product/103` | Product ID: 103 |

The value of `id` changes according to the URL.

---

## 4. Real-Life Example

Consider Instagram, where different users have different profile URLs:

- `/profile/rakib`
- `/profile/rahul`
- `/profile/aman`

Instead of creating separate components for every user, we can create one dynamic route.

```jsx
<Route path="/profile/:username" element={<Profile />} />
```

To access the username:

```jsx
const { username } = useParams();
```

Now, the same `Profile` component can display different users' profiles based on the URL parameter.

---

## 5. Static Routing vs Dynamic Routing

| Static Routing | Dynamic Routing |
|---|---|
| Uses a fixed URL. | Uses URL parameters that can change. |
| Example: `/about` | Example: `/profile/:username` |
| Displays a fixed page. | Can display different content based on URL parameters. |

---

## 6. Important Points

1. Dynamic routes use `:` to define URL parameters.
2. `useParams()` is used to access dynamic values.
3. URL parameters are returned as strings.
4. A single component can handle multiple URLs.
5. Commonly used for product pages, user profiles and blog posts.

### Remember

**Dynamic Routing = One Route + Changing URL Parameters + Dynamic Content.**
