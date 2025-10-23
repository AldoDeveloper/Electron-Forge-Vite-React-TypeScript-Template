import React from "react";
import { Outlet } from "react-router-dom";

const LayoutMain: React.FC = () => {
    return(
        <div className="w-full overflow-x-hidden min-h-screen bg-gray-200 dark:bg-gray-950">
            <Outlet/>
        </div>
    )
};

export default LayoutMain;