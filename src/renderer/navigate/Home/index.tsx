import React, { useState } from "react";
import logo from '../../assets/icon.ico'

const NavigateHome : React.FC = () => {

    const [count, setCount] = useState(0);

    return(
        <div className="flex justify-center items-center flex-col h-[85svh] space-y-3">
            <img src={logo} width={200}/>
            <h1 className="text-3xl font-title break-words whitespace-normal w-[26rem] text-center font-semibold dark:text-white">KIT TEMPLATE REACT ELECTRON FORGE</h1>
            <div onClick={() => setCount((prev) => prev + 1)} className="cursor-pointer hover:outline transition-all duration-200 hover:outline-blue-400 flex items-center min-w-[8rem] justify-center space-x-2 border rounded-lg px-4 py-3 bg-gray-400 text-white font-semibold border-slate-500 dark:bg-gray-900 dark:border-slate-700">
                <span>{count}</span>
                <span>Count</span>
            </div>
        </div>
    )
};  

export default NavigateHome