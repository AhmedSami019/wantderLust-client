"use client"

import { ToastContainer } from "react-toastify";

const ToastProvider = ({children}) => {
    return (
        <div>
            {children}
            <ToastContainer position="top-center" autoClose={3000}></ToastContainer>
        </div>
    );
};

export default ToastProvider;