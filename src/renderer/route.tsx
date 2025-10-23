import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import LayoutMain from "./layout/layout.main";
import NavigateHome from "./navigate/Home";

const RouterApp : React.FC = () => {
    return(
        <HashRouter>
            <Routes>
                <Route path="/" element={<LayoutMain/>}>
                    <Route index element={<NavigateHome/>}/>
                </Route>
            </Routes>
        </HashRouter>
    )
};

export default RouterApp;