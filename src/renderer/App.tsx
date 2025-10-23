import "./assets/index.css";
import React, { useEffect } from 'react';
import RouterApp from "./route";

const App : React.FC = () => {

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.add('dark');
    }, []);

    return(
        <React.Fragment>
            <RouterApp/>
        </React.Fragment>
    )
};

export default App