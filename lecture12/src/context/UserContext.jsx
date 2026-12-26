import React, { createContext } from 'react';

export const UserDataContext = createContext(); // step 1

const UserContext = ({ children }) => {
    const user = 'Thor';
    return (
        <UserDataContext.Provider value={user}> {/* step 2 */}
            {children}
        </UserDataContext.Provider>
    );
}

export default UserContext;