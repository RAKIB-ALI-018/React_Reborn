# useRef() Notes

## useRef kya hai?

`useRef` ek React hook hai jo ek **box (object)** banata hai, jisme aap koi bhi value rakh sakte ho. Is box ki value **change hone pe component re-render nahi hota**, aur ye box **re-render ke beech mein bhi same rehta hai**.

```jsx
const myRef = useRef(initialValue);
// myRef = { current: initialValue }
```

Hamesha value `myRef.current` ke andar hoti hai.

---

## useRef ke 2 main use

### 1. DOM element ko pakadna (sabse common)

Input, button, div jaisi cheez ko seedha access karna.

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />

// kahin bhi:
inputRef.current.value   // input ka text
inputRef.current.focus() // input pe cursor le aao
```

React khud `inputRef.current = <input element>` set kar deta hai.

### 2. Aisi value store karna jo re-render na kare

Jaise timer ID, purani value, click count (jo screen pe dikhana nahi hai).

```jsx
const countRef = useRef(0);
countRef.current = countRef.current + 1; // screen update nahi hogi
```

---

## useState vs useRef

| | useState | useRef |
|---|---|---|
| Value badalne pe re-render | Haan | Nahi |
| Value kahan milti hai | Seedha (`count`) | `.current` mein |
| Kab use karein | Jo screen pe dikhana hai | Jo screen pe nahi dikhana, ya DOM access |
| Re-render pe value | Bachi rehti hai | Bachi rehti hai |

**Yaad rakhne ka tarika:** screen pe dikhana hai to `useState`, bas piche chupke value rakhni hai to `useRef`.

---

## Form mein useRef (uncontrolled input)

Isme input ki value state mein nahi rakhte, submit pe ref se padhte hain.

```jsx
import React, { useRef } from 'react';

const App = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
    console.log(emailRef.current.value);
    e.target.reset(); // form saaf
  };

  return (
    <form onSubmit={submitHandler}>
      <input ref={nameRef} type="text" placeholder="Name" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <button type="submit">Submit</button>
    </form>
  );
};
```

**Steps:**
1. `useRef(null)` se ref banao
2. Input mein `ref={nameRef}` lagao
3. Submit pe `nameRef.current.value` se value padho

---

## Controlled vs Uncontrolled

- **Controlled:** `value` + `onChange` + `useState`. React har keystroke track karta hai.
- **Uncontrolled:** `useRef`. Browser khud value sambhalta hai, hum sirf submit pe padhte hain.

---

## Callback ref (advanced)

`ref` mein function bhi de sakte ho:

```jsx
const refs = useRef({});

<input ref={(el) => (refs.current.name = el)} />

// padhna:
refs.current.name.value
```

Yahan `el` event nahi, **input ka DOM element** hai. React khud function call karke element bhejta hai. Ek hi `useRef({})` mein kai inputs rakh sakte ho, har ek alag key ke saath.

---

## Dhyan rakhne wali baatein

1. Value hamesha **`.current`** mein hoti hai.
2. DOM element ke liye `useRef(null)` se shuru karo. Callback ref mein object chahiye to `useRef({})`.
3. `.current` badalne se **screen update nahi hoti**. Agar screen update chahiye to `useState` use karo.
4. Page pehli baar render hone se pehle `ref.current` `null` hota hai, to use render ke baad (event handler ya `useEffect` mein) hi padho.
5. `ref.current.value` input ka text hota hai. Sirf `ref.current` poora DOM element hota hai.

---

## Ek line mein summary

> `useRef` ek aisa box hai jiski `.current` value re-render pe bhi bachi rehti hai, aur badalne pe screen refresh nahi hoti. Zyadatar input ya kisi DOM element ko pakadne ke kaam aata hai.