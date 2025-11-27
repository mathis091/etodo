import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

function ProtectedRoute({ page }) {
    if (!isAuthenticated()) {
        return <Navigate to="/login" />
    }

    return page;
}

export default ProtectedRoute